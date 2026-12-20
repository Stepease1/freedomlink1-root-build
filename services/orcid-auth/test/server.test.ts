import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { AddressInfo } from "node:net";
import test from "node:test";
import {
  EXPECTED_ORCID_ID,
  ORCID_SCOPE,
  type ServiceConfig,
} from "../src/config";
import type { CandidateEvidence, EvidenceWriter } from "../src/evidence";
import type { Fetcher } from "../src/orcid-client";
import { createOrcidAuthServer } from "../src/server";

function makeConfig(): ServiceConfig {
  return {
    clientId: "APP-LOCAL-TEST",
    clientSecret: randomBytes(32).toString("hex"),
    sessionSecret: randomBytes(32),
    redirectUri: "http://127.0.0.1:8787/auth/orcid/callback",
    evidenceDirectory: "C:\\orcid-test-evidence",
    port: 8787,
    expectedOrcidId: EXPECTED_ORCID_ID,
    environment: "sandbox",
  };
}

function matchingResponse(orcid = EXPECTED_ORCID_ID): Response {
  return new Response(JSON.stringify({
    access_token: randomBytes(32).toString("hex"),
    refresh_token: randomBytes(32).toString("hex"),
    token_type: "bearer",
    scope: ORCID_SCOPE,
    orcid,
  }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

async function createTestApp(options: {
  fetcher?: Fetcher;
  evidenceWriter?: EvidenceWriter;
} = {}) {
  const config = makeConfig();
  const evidence: CandidateEvidence[] = [];
  const warnings: string[] = [];
  const evidenceWriter: EvidenceWriter = options.evidenceWriter ?? (async (input) => {
    const record: CandidateEvidence = {
      schema_version: 1,
      evidence_id: randomBytes(16).toString("hex"),
      outcome: "ORCID_ACCOUNT_MATCHED_PENDING_REVIEW",
      returned_orcid_id: input.orcidId,
      expected_orcid_id: input.config.expectedOrcidId,
      authenticated_at_utc: input.authenticatedAt,
      environment: input.config.environment,
      client_id: input.config.clientId,
      scope: ORCID_SCOPE,
      method: "ORCID OAuth authorization-code flow",
      redirect_uri: input.config.redirectUri,
      review_status: "PENDING",
      digest_scope: "Content-integrity comparison only; not a signature, approval, or authority claim",
      sha256: "test-digest",
    };
    evidence.push(record);
    return record;
  });
  const server = createOrcidAuthServer(config, {
    fetcher: options.fetcher,
    evidenceWriter,
    logger: { warn: (event, reason) => warnings.push(`${event}:${reason}`) },
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address() as AddressInfo;
  config.redirectUri = `http://127.0.0.1:${address.port}/auth/orcid/callback`;
  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    config,
    evidence,
    server,
    warnings,
    close: () => new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    }),
  };
}

async function startFlow(baseUrl: string) {
  const response = await fetch(`${baseUrl}/auth/orcid/start`, { redirect: "manual" });
  const location = response.headers.get("location");
  const cookie = response.headers.get("set-cookie")?.split(";")[0];
  assert.equal(response.status, 302);
  assert.ok(location);
  assert.ok(cookie);
  return {
    authorizationUrl: new URL(location),
    cookie,
  };
}

function callbackUrl(baseUrl: string, state: string, code = "one-time-code"): string {
  const callback = new URL("/auth/orcid/callback", baseUrl);
  callback.searchParams.set("state", state);
  callback.searchParams.set("code", code);
  return callback.toString();
}

test("starts an exact-scope sandbox flow and records only pending-review evidence", async () => {
  const tokens = [randomBytes(32).toString("hex"), randomBytes(32).toString("hex")];
  let tokenRequestBody = "";
  const fetcher: Fetcher = async (_input, init) => {
    tokenRequestBody = String(init?.body);
    return new Response(JSON.stringify({
      access_token: tokens[0],
      refresh_token: tokens[1],
      token_type: "bearer",
      scope: ORCID_SCOPE,
      orcid: EXPECTED_ORCID_ID,
    }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  const app = await createTestApp({ fetcher });
  try {
    const flow = await startFlow(app.baseUrl);
    assert.equal(flow.authorizationUrl.origin, "https://sandbox.orcid.org");
    assert.equal(flow.authorizationUrl.searchParams.get("scope"), ORCID_SCOPE);
    assert.equal(flow.authorizationUrl.searchParams.get("response_type"), "code");
    assert.equal(flow.authorizationUrl.searchParams.get("redirect_uri"), app.config.redirectUri);
    assert.equal(flow.authorizationUrl.searchParams.get("state")?.length, 43);
    assert.match(flow.cookie, /^orcid_session=[A-Za-z0-9_-]+\.\d+\.[A-Za-z0-9_-]+$/);

    const callback = await fetch(
      callbackUrl(app.baseUrl, flow.authorizationUrl.searchParams.get("state") as string),
      { headers: { Cookie: flow.cookie } },
    );
    const responseText = await callback.text();
    assert.equal(callback.status, 200);
    assert.match(responseText, /pending authorized review/);
    assert.equal(app.evidence.length, 1);
    assert.equal(app.evidence[0].outcome, "ORCID_ACCOUNT_MATCHED_PENDING_REVIEW");
    assert.equal(app.evidence[0].review_status, "PENDING");
    assert.ok(!JSON.stringify(app.evidence).includes(tokens[0]));
    assert.ok(!JSON.stringify(app.evidence).includes(tokens[1]));
    assert.ok(!JSON.stringify(app.evidence).includes(app.config.clientSecret));
    assert.ok(tokenRequestBody.includes(encodeURIComponent(app.config.clientSecret)));
    assert.equal(callback.headers.get("cache-control"), "no-store, private");
    assert.equal(callback.headers.get("referrer-policy"), "no-referrer");
  } finally {
    await app.close();
  }
});

test("rejects a mismatched account without writing evidence", async () => {
  const app = await createTestApp({
    fetcher: async () => matchingResponse("0000-0002-1825-0097"),
  });
  try {
    const flow = await startFlow(app.baseUrl);
    const response = await fetch(
      callbackUrl(app.baseUrl, flow.authorizationUrl.searchParams.get("state") as string),
      { headers: { Cookie: flow.cookie } },
    );
    assert.equal(response.status, 502);
    assert.equal(app.evidence.length, 0);
    assert.match(await response.text(), /remains pending/);
    assert.ok(!app.warnings.join(" ").includes("0000-0002-1825-0097"));
  } finally {
    await app.close();
  }
});

test("redacts authorization codes and credentials from exchange failures", async () => {
  const authorizationCode = "sensitive-one-time-code";
  let tokenRequestBody = "";
  const app = await createTestApp({
    fetcher: async (_input, init) => {
      tokenRequestBody = String(init?.body);
      throw new Error(`upstream failure: ${tokenRequestBody}`);
    },
  });
  try {
    const flow = await startFlow(app.baseUrl);
    const callback = await fetch(
      callbackUrl(
        app.baseUrl,
        flow.authorizationUrl.searchParams.get("state") as string,
        authorizationCode,
      ),
      { headers: { Cookie: flow.cookie } },
    );
    const responseText = await callback.text();
    assert.equal(callback.status, 502);
    assert.match(tokenRequestBody, /sensitive-one-time-code/);
    assert.ok(!responseText.includes(authorizationCode));
    assert.ok(!responseText.includes(app.config.clientSecret));
    assert.ok(!app.warnings.join(" ").includes(authorizationCode));
    assert.ok(!app.warnings.join(" ").includes(app.config.clientSecret));
    assert.equal(app.evidence.length, 0);
  } finally {
    await app.close();
  }
});

test("rejects denied, invalid, duplicate, and replayed callbacks without token exchange", async () => {
  let tokenExchanges = 0;
  const app = await createTestApp({
    fetcher: async () => {
      tokenExchanges += 1;
      return matchingResponse();
    },
  });
  try {
    const flow = await startFlow(app.baseUrl);
    const state = flow.authorizationUrl.searchParams.get("state") as string;
    const invalid = await fetch(callbackUrl(app.baseUrl, "invalid-state"), {
      headers: { Cookie: flow.cookie },
    });
    assert.equal(invalid.status, 400);

    const duplicate = await fetch(
      `${app.baseUrl}/auth/orcid/callback?state=${encodeURIComponent(state)}&state=${encodeURIComponent(state)}&code=one-time-code`,
      { headers: { Cookie: flow.cookie } },
    );
    assert.equal(duplicate.status, 400);

    const deniedUrl = new URL("/auth/orcid/callback", app.baseUrl);
    deniedUrl.searchParams.set("state", state);
    deniedUrl.searchParams.set("error", "access_denied");
    const denied = await fetch(deniedUrl, { headers: { Cookie: flow.cookie } });
    assert.equal(denied.status, 400);

    const replay = await fetch(callbackUrl(app.baseUrl, state), {
      headers: { Cookie: flow.cookie },
    });
    assert.equal(replay.status, 400);
    assert.equal(tokenExchanges, 0);
    assert.equal(app.evidence.length, 0);
  } finally {
    await app.close();
  }
});

test("does not consume valid state when another session submits it", async () => {
  let tokenExchanges = 0;
  const app = await createTestApp({
    fetcher: async () => {
      tokenExchanges += 1;
      return matchingResponse();
    },
  });
  try {
    const originalFlow = await startFlow(app.baseUrl);
    const otherFlow = await startFlow(app.baseUrl);
    const state = originalFlow.authorizationUrl.searchParams.get("state") as string;

    const wrongSession = await fetch(callbackUrl(app.baseUrl, state), {
      headers: { Cookie: otherFlow.cookie },
    });
    assert.equal(wrongSession.status, 400);

    const validSession = await fetch(callbackUrl(app.baseUrl, state), {
      headers: { Cookie: originalFlow.cookie },
    });
    assert.equal(validSession.status, 200);
    assert.equal(tokenExchanges, 1);
  } finally {
    await app.close();
  }
});

test("atomically rejects concurrent replay callbacks", async () => {
  let markExchangeStarted!: () => void;
  let releaseExchange!: () => void;
  const exchangeStarted = new Promise<void>((resolve) => {
    markExchangeStarted = resolve;
  });
  const exchangeGate = new Promise<void>((resolve) => {
    releaseExchange = resolve;
  });
  const app = await createTestApp({
    fetcher: async () => {
      markExchangeStarted();
      await exchangeGate;
      return matchingResponse();
    },
  });
  try {
    const flow = await startFlow(app.baseUrl);
    const state = flow.authorizationUrl.searchParams.get("state") as string;
    const url = callbackUrl(app.baseUrl, state);
    const firstCallback = fetch(url, { headers: { Cookie: flow.cookie } });
    await exchangeStarted;

    const secondCallback = await fetch(url, { headers: { Cookie: flow.cookie } });
    assert.equal(secondCallback.status, 400);
    releaseExchange();
    assert.equal((await firstCallback).status, 200);
    assert.equal(app.evidence.length, 1);
  } finally {
    releaseExchange();
    await app.close();
  }
});
