# FreedomLink1 Commit Signing Policy

## Policy Status

| Field | Value |
| --- | --- |
| Classification | Governance Policy |
| Status | Active repository policy |
| Authority | FreedomLink1 Governance Framework |
| Effective date | 2026-12-05 |

## Signing Requirement

Governance, constitutional, release, compliance, ledger, epoch, lineage, and security-sensitive commits shall be signed with an authorized signing identity.

Signatures should be recorded with a commit-signature verification status and the relevant key fingerprint whenever practical.

## Historical Preservation

Historical commits predating this signing policy remain part of the institutional record. They shall be preserved without rewriting, re-signing, rebasing, or changing their commit identifiers solely to impose the current signing policy.

Rewriting history could break:

- Commit SHAs.
- References and tags.
- Ledger and epoch lineage.
- Published evidence.
- Existing audits.
- Constitutional or review records.

## Governance Signature Evidence

Repository-wide signature verification is recorded in:

- [Governance Signature Audit](governance_signature_audit.txt)
- [Full Signature Audit](governance_full_signature_audit.txt)

The audit reports preserve a point-in-time verification snapshot. They do not rewrite history or make unsigned historical commits signed.

## Verification Scope

Signature verification covers the reachable refs available to the local repository at audit time. Results are interpreted as follows:

| Code | Meaning |
| --- | --- |
| `G` | Cryptographically good signature |
| `U` | Good signature with adequate local trust |
| `N` | No signature |
| `B` | Bad signature |
| `X` | Expired signature |
| `Y` | Expired key |
| `R` | Revoked key |
| `E` | Unable to verify signature |

Governance and constitutional value comes from verified sensitive commits, while mixed status in ordinary historical development remains a documented limitation.

## Periodic Review

Review this policy and regenerate the signature audits:

- Quarterly.
- Before release approval.
- After signing-key changes.
- After major governance changes.
- Following suspected key compromise or signature failure.

## Constitutional Notice

This policy establishes a repository signing expectation. It does not independently confer governance authority, amend the Canonical Epoch Ledger, or grant constitutional approval.
