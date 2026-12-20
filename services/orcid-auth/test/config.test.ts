import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import test from "node:test";
import { loadConfig } from "../src/config";

const validEnvironment = {
  ORCID_ENVIRONMENT: "sandbox",
  ORCID_CLIENT_ID: "APP-LOCAL-TEST",
  ORCID_CLIENT_SECRET: randomBytes(32).toString("hex"),
  ORCID_SESSION_SECRET: "test-session-secret-with-more-than-32-bytes",
  ORCID_REDIRECT_URI: "http://127.0.0.1:8787/auth/orcid/callback",
  ORCID_PORT: "8787",
  ORCID_EVIDENCE_DIR: "C:\\orcid-test-evidence",
};

test("loads local sandbox configuration with fixed callback path", () => {
  const config = loadConfig(validEnvironment);
  assert.equal(config.environment, "sandbox");
  assert.equal(config.expectedOrcidId, "0009-0003-3350-2250");
  assert.equal(config.redirectUri, validEnvironment.ORCID_REDIRECT_URI);
});

test("rejects production mode and non-loopback callbacks", () => {
  assert.throws(
    () => loadConfig({ ...validEnvironment, ORCID_ENVIRONMENT: "production" }),
    /local-only/,
  );
  assert.throws(
    () => loadConfig({
      ...validEnvironment,
      ORCID_REDIRECT_URI: "https://example.com/auth/orcid/callback",
    }),
    /local sandbox callback/,
  );
});

test("requires a strong session secret and an absolute evidence path", () => {
  assert.throws(
    () => loadConfig({ ...validEnvironment, ORCID_SESSION_SECRET: "short" }),
    /at least 32 bytes/,
  );
  assert.throws(
    () => loadConfig({ ...validEnvironment, ORCID_EVIDENCE_DIR: "relative-evidence" }),
    /absolute path/,
  );
});
