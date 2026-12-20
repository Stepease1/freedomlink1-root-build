import { createHash, randomBytes } from "node:crypto";
import {
  createServer,
  type IncomingMessage,
  type Server,
  type ServerResponse,
} from "node:http";
import {
  ATTEMPT_TTL_MS,
  CALLBACK_PATH,
  ORCID_AUTHORIZE_ENDPOINT,
  ORCID_SCOPE,
  START_PATH,
  type ServiceConfig,
} from "./config";
import { writeCandidateEvidence, type EvidenceWriter } from "./evidence";
import { exchangeAuthorizationCode, type Fetcher, OrcidExchangeError } from "./orcid-client";
import {
  clearSessionCookie,
  createSessionId,
  readSessionId,
  serializeSessionCookie,
} from "./session-cookie";
import { hashSessionId, InMemoryStateStore, type StateStore } from "./state-store";

export interface SafeLogger {
  warn(event: string, reason: string): void;
}

export interface ServerDependencies {
  stateStore?: StateStore;
  fetcher?: Fetcher;
  evidenceWriter?: EvidenceWriter;
  logger?: SafeLogger;
  now?: () => number;
}

const defaultLogger: SafeLogger = {
  warn(event, reason) {
    console.warn(`${event}: ${reason}`);
  },
};

function setSecurityHeaders(response: ServerResponse): void {
  response.setHeader("Cache-Control", "no-store, private");
  response.setHeader("Pragma", "no-cache");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
}

function sendText(response: ServerResponse, status: number, message: string): void {
  setSecurityHeaders(response);
  response.statusCode = status;
  response.setHeader("Content-Type", "text/plain; charset=utf-8");
  response.end(message);
}

function sendHtml(response: ServerResponse, status: number, message: string): void {
  setSecurityHeaders(response);
  response.statusCode = status;
  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>ORCID authentication</title><p>${message}</p></html>`);
}

function queryValue(url: URL, name: string): string | undefined {
  const values = url.searchParams.getAll(name);
  if (values.length > 1) {
    return undefined;
  }
  return values[0];
}

function isDuplicated(url: URL, names: string[]): boolean {
  return names.some((name) => url.searchParams.getAll(name).length > 1);
}

function parseRequestUrl(request: IncomingMessage, config: ServiceConfig): URL | undefined {
  if (!request.url || request.url.length > 8192) {
    return undefined;
  }
  try {
    return new URL(request.url, config.redirectUri);
  } catch {
    return undefined;
  }
}

export function createOrcidAuthServer(
  config: ServiceConfig,
  dependencies: ServerDependencies = {},
): Server {
  const stateStore = dependencies.stateStore ?? new InMemoryStateStore();
  const fetcher = dependencies.fetcher ?? fetch;
  const evidenceWriter = dependencies.evidenceWriter ?? writeCandidateEvidence;
  const logger = dependencies.logger ?? defaultLogger;
  const now = dependencies.now ?? Date.now;

  const server = createServer((request, response) => {
    void handleRequest(request, response).catch(() => {
      logger.warn("orcid_request_failed", "internal_error");
      sendText(response, 500, "Authentication request failed. The identity record was not changed.");
    });
  });
  server.headersTimeout = 10_000;
  server.requestTimeout = 15_000;
  server.keepAliveTimeout = 5_000;
  server.maxHeadersCount = 50;

  async function handleRequest(request: IncomingMessage, response: ServerResponse): Promise<void> {
    const url = parseRequestUrl(request, config);
    if (!url) {
      sendText(response, 400, "Invalid request.");
      return;
    }

    if (url.pathname === START_PATH) {
      await handleStart(request, response);
      return;
    }
    if (url.pathname === CALLBACK_PATH) {
      await handleCallback(request, response, url);
      return;
    }
    sendText(response, 404, "Not found.");
  }

  async function handleStart(request: IncomingMessage, response: ServerResponse): Promise<void> {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendText(response, 405, "Method not allowed.");
      return;
    }

    const startedAt = now();
    const existingSession = readSessionId(request, config.sessionSecret, startedAt);
    const sessionId = existingSession ?? createSessionId();
    const state = randomBytes(32).toString("base64url");

    try {
      stateStore.create({
        stateDigest: createHash("sha256").update(state, "utf8").digest("hex"),
        sessionDigest: hashSessionId(sessionId),
        createdAt: startedAt,
        expiresAt: startedAt + ATTEMPT_TTL_MS,
        environment: config.environment,
        redirectUri: config.redirectUri,
      }, startedAt);
    } catch {
      logger.warn("orcid_attempt_rejected", "state_store_unavailable");
      sendText(response, 503, "Authentication is temporarily unavailable.");
      return;
    }

    if (!existingSession) {
      response.setHeader("Set-Cookie", serializeSessionCookie(sessionId, config.sessionSecret, startedAt));
    }

    const authorizationUrl = new URL(ORCID_AUTHORIZE_ENDPOINT);
    authorizationUrl.search = new URLSearchParams({
      response_type: "code",
      client_id: config.clientId,
      redirect_uri: config.redirectUri,
      scope: ORCID_SCOPE,
      state,
    }).toString();

    setSecurityHeaders(response);
    response.statusCode = 302;
    response.setHeader("Location", authorizationUrl.toString());
    response.end();
  }

  async function handleCallback(
    request: IncomingMessage,
    response: ServerResponse,
    url: URL,
  ): Promise<void> {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendText(response, 405, "Method not allowed.");
      return;
    }
    if (isDuplicated(url, ["state", "code", "error"])) {
      sendText(response, 400, "Authentication could not be completed. The identity record was not changed.");
      return;
    }

    const state = queryValue(url, "state");
    const sessionId = readSessionId(request, config.sessionSecret, now());
    if (!state || !/^[A-Za-z0-9_-]{43}$/.test(state) || !sessionId) {
      sendText(response, 400, "Authentication could not be completed. The identity record was not changed.");
      return;
    }

    const attempt = stateStore.consume(
      state,
      hashSessionId(sessionId),
      config.environment,
      config.redirectUri,
      now(),
    );
    if (!attempt) {
      sendText(response, 400, "Authentication could not be completed. The identity record was not changed.");
      return;
    }

    response.setHeader("Set-Cookie", clearSessionCookie());
    const providerError = queryValue(url, "error");
    const code = queryValue(url, "code");
    if (providerError || !code) {
      logger.warn("orcid_callback_rejected", providerError ? "user_denied_or_provider_error" : "missing_code");
      sendHtml(response, 400, "Authentication was not completed. The identity record remains pending.");
      return;
    }

    let orcidId: string;
    try {
      ({ orcidId } = await exchangeAuthorizationCode(config, code, fetcher));
    } catch (error) {
      const reason = error instanceof OrcidExchangeError ? error.code : "token_exchange_failed";
      logger.warn("orcid_token_exchange_failed", reason);
      sendHtml(response, 502, "Authentication could not be verified. The identity record remains pending.");
      return;
    }

    try {
      await evidenceWriter({
        config,
        orcidId,
        authenticatedAt: new Date(now()).toISOString(),
      });
    } catch {
      logger.warn("orcid_evidence_write_failed", "candidate_evidence_not_recorded");
      sendHtml(response, 500, "Authentication evidence could not be recorded. The identity record remains pending.");
      return;
    }

    sendHtml(
      response,
      200,
      "ORCID account control matched. Candidate evidence is pending authorized review; no identity or governance record was updated.",
    );
  }

  return server;
}
