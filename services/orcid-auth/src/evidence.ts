import { createHash, randomUUID } from "node:crypto";
import { mkdir, open, realpath, rm } from "node:fs/promises";
import path from "node:path";
import type { ServiceConfig } from "./config";

export interface CandidateEvidence {
  schema_version: 1;
  evidence_id: string;
  outcome: "ORCID_ACCOUNT_MATCHED_PENDING_REVIEW";
  returned_orcid_id: string;
  expected_orcid_id: string;
  authenticated_at_utc: string;
  environment: ServiceConfig["environment"];
  client_id: string;
  scope: "/authenticate";
  method: "ORCID OAuth authorization-code flow";
  redirect_uri: string;
  review_status: "PENDING";
  digest_scope: "Content-integrity comparison only; not a signature, approval, or authority claim";
  sha256: string;
}

export type EvidenceWriter = (input: {
  config: ServiceConfig;
  orcidId: string;
  authenticatedAt: string;
}) => Promise<CandidateEvidence>;

const REPOSITORY_ROOT = path.resolve(__dirname, "../../../../");

function isWithin(parent: string, candidate: string): boolean {
  const relative = path.relative(parent, candidate);
  return relative === ""
    || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}

export async function prepareEvidenceDirectory(config: ServiceConfig): Promise<string> {
  const repositoryRoot = await realpath(REPOSITORY_ROOT);
  const configuredDirectory = path.resolve(config.evidenceDirectory);
  if (isWithin(repositoryRoot, configuredDirectory)) {
    throw new Error("Evidence directory must resolve outside the repository.");
  }
  await mkdir(configuredDirectory, { recursive: true, mode: 0o700 });
  const evidenceDirectory = await realpath(configuredDirectory);
  if (isWithin(repositoryRoot, evidenceDirectory)) {
    throw new Error("Evidence directory must resolve outside the repository.");
  }
  return evidenceDirectory;
}

export const writeCandidateEvidence: EvidenceWriter = async ({ config, orcidId, authenticatedAt }) => {
  const evidenceDirectory = await prepareEvidenceDirectory(config);
  const evidenceId = randomUUID();
  const recordWithoutDigest = {
    schema_version: 1 as const,
    evidence_id: evidenceId,
    outcome: "ORCID_ACCOUNT_MATCHED_PENDING_REVIEW" as const,
    returned_orcid_id: orcidId,
    expected_orcid_id: config.expectedOrcidId,
    authenticated_at_utc: authenticatedAt,
    environment: config.environment,
    client_id: config.clientId,
    scope: "/authenticate" as const,
    method: "ORCID OAuth authorization-code flow" as const,
    redirect_uri: config.redirectUri,
    review_status: "PENDING" as const,
    digest_scope: "Content-integrity comparison only; not a signature, approval, or authority claim" as const,
  };
  const canonicalRecord = JSON.stringify(recordWithoutDigest);
  const record: CandidateEvidence = {
    ...recordWithoutDigest,
    sha256: createHash("sha256").update(canonicalRecord, "utf8").digest("hex"),
  };
  const filePath = path.join(evidenceDirectory, `orcid-account-control-${evidenceId}.json`);
  const handle = await open(filePath, "wx", 0o600);
  try {
    await handle.writeFile(`${JSON.stringify(record, null, 2)}\n`, "utf8");
    await handle.sync();
  } catch (error) {
    await handle.close();
    await rm(filePath, { force: true });
    throw error;
  }
  await handle.close();
  return record;
};
