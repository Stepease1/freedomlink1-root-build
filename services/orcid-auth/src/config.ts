import path from "node:path";

export const EXPECTED_ORCID_ID = "0009-0003-3350-2250";
export const ORCID_SCOPE = "/authenticate";
export const CALLBACK_PATH = "/auth/orcid/callback";
export const START_PATH = "/auth/orcid/start";
export const ORCID_AUTHORIZE_ENDPOINT = "https://sandbox.orcid.org/oauth/authorize";
export const ORCID_TOKEN_ENDPOINT = "https://sandbox.orcid.org/oauth/token";
export const ATTEMPT_TTL_MS = 10 * 60 * 1000;

export interface ServiceConfig {
  clientId: string;
  clientSecret: string;
  sessionSecret: Buffer;
  redirectUri: string;
  evidenceDirectory: string;
  port: number;
  expectedOrcidId: string;
  environment: "sandbox";
}

function requiredValue(environment: NodeJS.ProcessEnv, name: string): string {
  const value = environment[name]?.trim();
  if (!value) {
    throw new Error(`${name} must be configured outside source control.`);
  }
  return value;
}

function parsePort(value: string | undefined): number {
  if (value === undefined || !/^\d+$/.test(value)) {
    throw new Error("ORCID_PORT must be an integer from 1 to 65535.");
  }

  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("ORCID_PORT must be an integer from 1 to 65535.");
  }
  return port;
}

export function loadConfig(environment: NodeJS.ProcessEnv = process.env): ServiceConfig {
  const requestedEnvironment = environment.ORCID_ENVIRONMENT ?? "sandbox";
  if (requestedEnvironment !== "sandbox") {
    throw new Error("This service build is local-only and accepts sandbox configuration only.");
  }

  const clientId = requiredValue(environment, "ORCID_CLIENT_ID");
  const clientSecret = requiredValue(environment, "ORCID_CLIENT_SECRET");
  const sessionSecret = Buffer.from(requiredValue(environment, "ORCID_SESSION_SECRET"), "utf8");
  if (sessionSecret.length < 32) {
    throw new Error("ORCID_SESSION_SECRET must contain at least 32 bytes.");
  }

  const redirectUri = new URL(requiredValue(environment, "ORCID_REDIRECT_URI"));
  const port = parsePort(environment.ORCID_PORT ?? "8787");
  if (
    redirectUri.protocol !== "http:"
    || redirectUri.hostname !== "127.0.0.1"
    || redirectUri.port !== String(port)
    || redirectUri.pathname !== CALLBACK_PATH
    || redirectUri.username
    || redirectUri.password
    || redirectUri.search
    || redirectUri.hash
  ) {
    throw new Error("ORCID_REDIRECT_URI must be the local sandbox callback on 127.0.0.1.");
  }

  const evidenceDirectory = requiredValue(environment, "ORCID_EVIDENCE_DIR");
  if (!path.isAbsolute(evidenceDirectory)) {
    throw new Error("ORCID_EVIDENCE_DIR must be an absolute path outside the repository.");
  }

  return {
    clientId,
    clientSecret,
    sessionSecret,
    redirectUri: redirectUri.toString(),
    evidenceDirectory: path.resolve(evidenceDirectory),
    port,
    expectedOrcidId: EXPECTED_ORCID_ID,
    environment: "sandbox",
  };
}
