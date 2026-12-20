import assert from "node:assert/strict";
import test from "node:test";
import { ATTEMPT_TTL_MS, type ServiceConfig } from "../src/config";
import { InMemoryStateStore, hashSessionId } from "../src/state-store";
import { createHash } from "node:crypto";

const config = {
  environment: "sandbox",
  redirectUri: "http://127.0.0.1:8787/auth/orcid/callback",
} as Pick<ServiceConfig, "environment" | "redirectUri">;

function createAttempt(state: string, sessionId: string, now: number) {
  return {
    stateDigest: createHash("sha256").update(state).digest("hex"),
    sessionDigest: hashSessionId(sessionId),
    createdAt: now,
    expiresAt: now + ATTEMPT_TTL_MS,
    environment: config.environment,
    redirectUri: config.redirectUri,
  };
}

test("consumes a valid state exactly once", () => {
  const store = new InMemoryStateStore();
  const now = 1_000;
  const attempt = createAttempt("random-state", "session-a", now);
  store.create(attempt, now);

  assert.deepEqual(
    store.consume("random-state", hashSessionId("session-a"), "sandbox", config.redirectUri, now + 1),
    attempt,
  );
  assert.equal(
    store.consume("random-state", hashSessionId("session-a"), "sandbox", config.redirectUri, now + 2),
    undefined,
  );
});

test("does not consume state for another session and rejects expired state", () => {
  const store = new InMemoryStateStore();
  const now = 1_000;
  store.create(createAttempt("session-bound-state", "session-a", now), now);

  assert.equal(
    store.consume("session-bound-state", hashSessionId("session-b"), "sandbox", config.redirectUri, now + 1),
    undefined,
  );
  assert.ok(
    store.consume("session-bound-state", hashSessionId("session-a"), "sandbox", config.redirectUri, now + ATTEMPT_TTL_MS)
      === undefined,
  );
});
