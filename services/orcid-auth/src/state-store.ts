import { createHash } from "node:crypto";
import { ATTEMPT_TTL_MS, type ServiceConfig } from "./config";

export interface OAuthAttempt {
  stateDigest: string;
  sessionDigest: string;
  createdAt: number;
  expiresAt: number;
  environment: ServiceConfig["environment"];
  redirectUri: string;
}

export interface StateStore {
  create(attempt: OAuthAttempt, now?: number): void;
  consume(
    state: string,
    sessionDigest: string,
    environment: ServiceConfig["environment"],
    redirectUri: string,
    now?: number,
  ): OAuthAttempt | undefined;
}

function digest(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export class InMemoryStateStore implements StateStore {
  private readonly attempts = new Map<string, OAuthAttempt>();

  create(attempt: OAuthAttempt, now = Date.now()): void {
    for (const [key, existing] of this.attempts) {
      if (existing.expiresAt <= now) {
        this.attempts.delete(key);
      }
    }

    if (this.attempts.size >= 1000) {
      throw new Error("Too many pending local OAuth attempts.");
    }
    if (attempt.expiresAt <= now || attempt.expiresAt - attempt.createdAt > ATTEMPT_TTL_MS) {
      throw new Error("Invalid OAuth attempt lifetime.");
    }
    if (this.attempts.has(attempt.stateDigest)) {
      throw new Error("Duplicate OAuth state.");
    }
    this.attempts.set(attempt.stateDigest, attempt);
  }

  consume(
    state: string,
    sessionDigest: string,
    environment: ServiceConfig["environment"],
    redirectUri: string,
    now = Date.now(),
  ): OAuthAttempt | undefined {
    const stateDigest = digest(state);
    const attempt = this.attempts.get(stateDigest);
    if (!attempt) {
      return undefined;
    }
    if (attempt.expiresAt <= now) {
      this.attempts.delete(stateDigest);
      return undefined;
    }
    if (
      attempt.sessionDigest !== sessionDigest
      || attempt.environment !== environment
      || attempt.redirectUri !== redirectUri
    ) {
      return undefined;
    }

    this.attempts.delete(stateDigest);
    return attempt;
  }
}

export function hashSessionId(sessionId: string): string {
  return digest(sessionId);
}
