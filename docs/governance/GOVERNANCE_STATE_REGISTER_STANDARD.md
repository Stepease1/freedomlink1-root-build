# Governance State Register Standard

| Field | Value |
| --- | --- |
| Classification | Governance Specification |
| Status | Active as a repository-maintenance standard |
| Authority | FreedomLink1 Governance Framework (as stated; this document does not independently establish authority) |
| Version | 1.0 |

> **Scope notice:** This standard governs how the repository's Governance State Register is maintained. It is not an authority instrument, decision record, approval, release, inscription, or Canonical Epoch Ledger amendment.

## 1. Purpose

The Governance State Register is the current, traceable repository snapshot of reported, pending, deferred, and verified governance states. It provides a single index to the supporting records while remaining subordinate to those records and to any valid governing instrument.

The register summarizes evidence; it does not create authority, make decisions, or upgrade a claim's verification status.

## 2. Status Definitions

Use the following states consistently:

| Status | Meaning | Example |
| --- | --- | --- |
| **REPORTED** | A source records or a person reports a claim, but the claim has not been independently verified within the stated scope. | Reported approval; reported authority |
| **PENDING** | An event or decision has not occurred, or evidence required to determine its status remains outstanding. | Pending formal approval; pending verification |
| **DEFERRED** | A scoped review is complete, but advancement is withheld until explicit evidence or conditions are satisfied. Deferral is not approval, denial, or authorization. | Deferred inscription; deferred approval |
| **VERIFIED** | The cited evidence has been evaluated against applicable criteria and supports the claim within the stated scope and limitations. | Verified payload signature; verified local build |

Status applies only to the specific claim and scope recorded. A source may establish that a report was made without verifying the content of that report. A signed commit verifies a commit signature only unless separate evidence establishes a broader claim.

## 3. Update Rules

Update the register only when a supporting record or scoped verification result exists. Every entry must include:

- the governance item and specific claim;
- the current status from Section 2;
- the supporting artifact reference and identifier;
- the evidence scope, relevant date, and limitations; and
- the next action or hold condition when the status is pending or deferred.

Supporting records may include review, release, seal, approval, attestation, or inscription-decision records. The register must link to the specific record rather than treating a title, template, or commit message as evidence of completion.

Preserve prior states in version history. Correct an entry by publishing an updated, traceable snapshot; do not silently erase a prior state or rewrite the supporting record. A changed source status does not update the register automatically; a steward must review and record the change.

## 4. Validation Rules

Every register entry must satisfy:

| Rule | Requirement |
| --- | --- |
| **V-1 — Supporting artifact exists** | The cited artifact is present in the repository or its external location is explicitly identified. |
| **V-2 — Artifact identifier is recorded** | Record the artifact's stable identifier, title, version, or other applicable reference. |
| **V-3 — Status matches supporting artifact** | The register's status and scope accurately reflect the source; distinguish reported claims from verified findings. |
| **V-4 — Supporting record remains published** | The reference resolves to a preserved record. A repository file's presence does not by itself establish public-site publication. |
| **V-5 — No contradictory governing record exists** | Check for conflicting records, later decisions, or incompatible scope. If a material conflict exists, disclose it and place advancement on hold; do not select the more favorable claim. |

Verification must state its method, date, reviewer, scope, and limitations where applicable. Verification of one category (for example, a cryptographic signature) must not be generalized to another (for example, constitutional authority).

## 5. Automatic Hold Conditions

Do not advance an entry to **VERIFIED**, or use it to authorize a downstream step, while any applicable condition remains unresolved:

- authority evidence is unresolved;
- decision evidence is unresolved;
- a required review is incomplete or its conditions remain open;
- a required seal or its specific payload signature is incomplete;
- required verification evidence is pending; or
- a contradictory governing record exists.

Record a hold with a unique identifier, affected claim, supporting reference, missing evidence, and release criteria. A hold may be cleared only by a new evidence review recorded in the register; receipt of a document alone is not verification.

## 6. Stewardship

The register steward maintains references, checks status against source records, records changes and limitations, and escalates conflicts. Stewardship is administrative and does not confer authority to approve, release, ratify, sign, inscribe, or amend the Canonical Epoch Ledger.

The responsible steward and any delegation must be named by an applicable, verified governance procedure. If no steward is evidenced, record that limitation; repository maintenance must not be represented as a constitutional act.

## 7. Review Cycle

Review the register:

- upon a governance state change;
- before a release approval;
- before an inscription review;
- following a constitutional review; and
- at least quarterly.

Record the review date, reviewer, records checked, changes made, and unresolved matters. A review that finds no change should still record that the check occurred.

## 8. Constitutional Notice

The register summarizes the state of repository evidence. It does not:

- create or independently establish governance authority;
- approve releases, constitutional decisions, or inscriptions;
- resolve a conflict by replacing a governing record;
- alter the Canonical Epoch Ledger; or
- substitute for separate governance procedures and evidence.
