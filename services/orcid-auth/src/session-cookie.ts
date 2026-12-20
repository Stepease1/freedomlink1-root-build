import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { IncomingMessage } from "node:http";
import { ATTEMPT_TTL_MS } from "./config";

export const SESSION_COOKIE_NAME = "orcid_session";

function sign(sessionId: string, issuedAt: number, secret: Buffer): Buffer {
  return createHmac("sha256", secret).update(`${sessionId}.${issuedAt}`, "utf8").digest();
}

export function createSessionId(): string {
  return randomBytes(32).toString("base64url");
}

export function serializeSessionCookie(
  sessionId: string,
  secret: Buffer,
  issuedAt = Date.now(),
): string {
  const signature = sign(sessionId, issuedAt, secret).toString("base64url");
  return `${SESSION_COOKIE_NAME}=${sessionId}.${issuedAt}.${signature}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function verifySessionCookie(
  value: string,
  secret: Buffer,
  now = Date.now(),
): string | undefined {
  const [sessionId, issuedAtText, signatureText, ...extra] = value.split(".");
  if (!sessionId || !issuedAtText || !signatureText || extra.length > 0) {
    return undefined;
  }

  const issuedAt = Number(issuedAtText);
  if (!Number.isSafeInteger(issuedAt) || issuedAt > now || now - issuedAt > ATTEMPT_TTL_MS) {
    return undefined;
  }

  const suppliedSignature = Buffer.from(signatureText, "base64url");
  const expectedSignature = sign(sessionId, issuedAt, secret);
  if (
    suppliedSignature.length !== expectedSignature.length
    || !timingSafeEqual(suppliedSignature, expectedSignature)
  ) {
    return undefined;
  }
  return sessionId;
}

export function readSessionId(
  request: IncomingMessage,
  secret: Buffer,
  now = Date.now(),
): string | undefined {
  const cookieHeader = request.headers.cookie;
  if (!cookieHeader || cookieHeader.length > 4096) {
    return undefined;
  }

  const cookie = cookieHeader.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE_NAME}=`));
  if (!cookie) {
    return undefined;
  }
  const value = cookie.slice(SESSION_COOKIE_NAME.length + 1);
  return verifySessionCookie(value, secret, now);
}
