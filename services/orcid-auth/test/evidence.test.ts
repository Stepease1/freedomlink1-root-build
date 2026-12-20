import assert from "node:assert/strict";
import { randomBytes, createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { EXPECTED_ORCID_ID, type ServiceConfig } from "../src/config";
import { prepareEvidenceDirectory, writeCandidateEvidence } from "../src/evidence";

test("writes a unique, sanitized pending-review evidence record outside the repository", async () => {
  const evidenceDirectory = await mkdtemp(path.join(os.tmpdir(), "orcid-auth-evidence-"));
  const clientSecret = randomBytes(32).toString("hex");
  const accessToken = randomBytes(32).toString("hex");
  const config: ServiceConfig = {
    clientId: "APP-LOCAL-TEST",
    clientSecret,
    sessionSecret: randomBytes(32),
    redirectUri: "http://127.0.0.1:8787/auth/orcid/callback",
    evidenceDirectory,
    port: 8787,
    expectedOrcidId: EXPECTED_ORCID_ID,
    environment: "sandbox",
  };

  try {
    await assert.rejects(
      prepareEvidenceDirectory({
        ...config,
        evidenceDirectory: path.resolve(__dirname, "../../../.."),
      }),
      /outside the repository/,
    );
    const record = await writeCandidateEvidence({
      config,
      orcidId: EXPECTED_ORCID_ID,
      authenticatedAt: "2026-12-20T00:00:00.000Z",
    });
    const files = await readdir(evidenceDirectory);
    assert.equal(files.length, 1);
    const content = await readFile(path.join(evidenceDirectory, files[0]), "utf8");
    assert.equal(record.review_status, "PENDING");
    assert.equal(record.outcome, "ORCID_ACCOUNT_MATCHED_PENDING_REVIEW");
    assert.equal(record.sha256, createHash("sha256")
      .update(JSON.stringify({
        schema_version: record.schema_version,
        evidence_id: record.evidence_id,
        outcome: record.outcome,
        returned_orcid_id: record.returned_orcid_id,
        expected_orcid_id: record.expected_orcid_id,
        authenticated_at_utc: record.authenticated_at_utc,
        environment: record.environment,
        client_id: record.client_id,
        scope: record.scope,
        method: record.method,
        redirect_uri: record.redirect_uri,
        review_status: record.review_status,
        digest_scope: record.digest_scope,
      }))
      .digest("hex"));
    assert.ok(!content.includes(clientSecret));
    assert.ok(!content.includes(accessToken));
    assert.ok(!content.includes("access_token"));
    assert.match(record.digest_scope, /not a signature/);
  } finally {
    await rm(evidenceDirectory, { recursive: true, force: true });
  }
});
