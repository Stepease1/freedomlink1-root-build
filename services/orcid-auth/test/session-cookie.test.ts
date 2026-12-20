import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import test from "node:test";
import {
  createSessionId,
  serializeSessionCookie,
  verifySessionCookie,
} from "../src/session-cookie";

test("accepts an authentic session cookie only within its signed lifetime", () => {
  const secret = randomBytes(32);
  const sessionId = createSessionId();
  const issuedAt = 1_000_000;
  const cookie = serializeSessionCookie(sessionId, secret, issuedAt)
    .split(";")[0]
    .slice("orcid_session=".length);

  assert.equal(verifySessionCookie(cookie, secret, issuedAt + 1), sessionId);
  assert.equal(verifySessionCookie(cookie, secret, issuedAt + 10 * 60 * 1000 + 1), undefined);
  assert.equal(verifySessionCookie(cookie, randomBytes(32), issuedAt + 1), undefined);
});
