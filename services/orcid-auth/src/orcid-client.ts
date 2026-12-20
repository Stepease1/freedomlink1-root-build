import {
  ORCID_SCOPE,
  ORCID_TOKEN_ENDPOINT,
  type ServiceConfig,
} from "./config";

export type Fetcher = typeof fetch;

export class OrcidExchangeError extends Error {
  constructor(readonly code: string) {
    super(code);
    this.name = "OrcidExchangeError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function exchangeAuthorizationCode(
  config: ServiceConfig,
  code: string,
  fetcher: Fetcher = fetch,
): Promise<{ orcidId: string }> {
  if (code.length === 0 || code.length > 4096) {
    throw new OrcidExchangeError("invalid_authorization_code");
  }

  const body = new URLSearchParams({
    client_id: config.clientId,
    client_secret: config.clientSecret,
    grant_type: "authorization_code",
    code,
    redirect_uri: config.redirectUri,
  });

  let response: Response;
  try {
    response = await fetcher(ORCID_TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new OrcidExchangeError("token_exchange_unavailable");
  }

  if (!response.ok) {
    throw new OrcidExchangeError("token_exchange_rejected");
  }
  const contentType = response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    throw new OrcidExchangeError("invalid_token_response_type");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new OrcidExchangeError("malformed_token_response");
  }
  if (!isRecord(payload)) {
    throw new OrcidExchangeError("malformed_token_response");
  }

  const orcidId = payload.orcid;
  const accessToken = payload.access_token;
  const tokenType = payload.token_type;
  const scope = payload.scope;
  if (
    typeof accessToken !== "string"
    || accessToken.length === 0
    || typeof tokenType !== "string"
    || tokenType.toLowerCase() !== "bearer"
    || scope !== ORCID_SCOPE
    || typeof orcidId !== "string"
    || !/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(orcidId)
  ) {
    throw new OrcidExchangeError("invalid_token_response");
  }
  if (orcidId !== config.expectedOrcidId) {
    throw new OrcidExchangeError("orcid_identifier_mismatch");
  }

  return { orcidId };
}
