import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import test from "node:test";
import { ORCID_SCOPE, type ServiceConfig } from "../src/config";
import { exchangeAuthorizationCode, type Fetcher } from "../src/orcid-client";

function serviceConfig(): ServiceConfig {
  return {
    clientId: "APP-LOCAL-TEST",
    clientSecret: randomBytes(32).toString("hex"),
    sessionSecret: randomBytes(32),
    redirectUri: "http://127.0.0.1:8787/auth/orcid/callback",
    evidenceDirectory: "C:\\orcid-test-evidence",
    port: 8787,
    expectedOrcidId: "0009-0003-3350-2250",
    environment: "sandbox",
  };
}

test("exchanges code at the fixed sandbox endpoint with the registered callback", async () => {
  const config = serviceConfig();
  let requestUrl = "";
  let requestBody = "";
  const accessToken = randomBytes(32).toString("hex");
  const fetcher: Fetcher = async (input, init) => {
    requestUrl = String(input);
    requestBody = String(init?.body);
    return new Response(JSON.stringify({
      access_token: accessToken,
      token_type: "bearer",
      scope: ORCID_SCOPE,
      orcid: config.expectedOrcidId,
    }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };

  const result = await exchangeAuthorizationCode(config, "one-time-code", fetcher);
  assert.equal(result.orcidId, config.expectedOrcidId);
  assert.equal(requestUrl, "https://sandbox.orcid.org/oauth/token");
  assert.match(requestBody, /grant_type=authorization_code/);
  assert.match(requestBody, /redirect_uri=http%3A%2F%2F127.0.0.1%3A8787%2Fauth%2Forcid%2Fcallback/);
  assert.ok(requestBody.includes(encodeURIComponent(config.clientSecret)));
  assert.ok(!JSON.stringify(result).includes(accessToken));
});

test("rejects identifier mismatch and excessive response scope", async () => {
  const config = serviceConfig();
  const fetcher: Fetcher = async () => new Response(JSON.stringify({
    access_token: randomBytes(32).toString("hex"),
    token_type: "bearer",
    scope: ORCID_SCOPE,
    orcid: "0000-0002-1825-0097",
  }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

  await assert.rejects(
    exchangeAuthorizationCode(config, "one-time-code", fetcher),
    /orcid_identifier_mismatch/,
  );

  const excessiveScopeFetcher: Fetcher = async () => new Response(JSON.stringify({
    access_token: randomBytes(32).toString("hex"),
    token_type: "bearer",
    scope: "/authenticate /read-limited",
    orcid: config.expectedOrcidId,
  }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
  await assert.rejects(
    exchangeAuthorizationCode(config, "one-time-code", excessiveScopeFetcher),
    /invalid_token_response/,
  );
});

test("rejects provider errors and malformed token responses", async () => {
  const config = serviceConfig();
  const rejectedFetcher: Fetcher = async () => new Response("provider error", {
    status: 503,
    headers: { "content-type": "application/json" },
  });
  await assert.rejects(
    exchangeAuthorizationCode(config, "one-time-code", rejectedFetcher),
    /token_exchange_rejected/,
  );

  const wrongContentTypeFetcher: Fetcher = async () => new Response("{}", {
    status: 200,
    headers: { "content-type": "text/plain" },
  });
  await assert.rejects(
    exchangeAuthorizationCode(config, "one-time-code", wrongContentTypeFetcher),
    /invalid_token_response_type/,
  );

  const malformedJsonFetcher: Fetcher = async () => new Response("{", {
    status: 200,
    headers: { "content-type": "application/json" },
  });
  await assert.rejects(
    exchangeAuthorizationCode(config, "one-time-code", malformedJsonFetcher),
    /malformed_token_response/,
  );
});
