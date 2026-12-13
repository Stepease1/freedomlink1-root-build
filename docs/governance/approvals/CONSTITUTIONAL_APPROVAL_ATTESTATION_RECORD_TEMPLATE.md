# Constitutional Approval Attestation Record Template

| Field | Value |
| --- | --- |
| Record identifier | CAA-YYYY-NNN |
| Classification | Governance Record Template |
| Record status | Template — no decision or verification is attested |
| Authority | To be established from the evidence for each instantiated record |
| Template version | 1.0 |

> **Use notice:** Create a separate, uniquely numbered CAA record for each approval claim (for example, CAA-2026-001). Record only evidence actually provided and reviewed. Do not infer authority, ratification, quorum, a vote, signatures, or an approval outcome. A completed form or signed Git commit does not by itself verify a constitutional approval.

## Purpose and Scope

This template records an attestation review of a specific reported constitutional approval. It is designed to preserve evidence and findings without predetermining whether the underlying decision is approved, verified, or eligible for inscription.

The template uses the exact eight verification category names from [EV-027 Constitutional Inscription Verification Criteria](../../compliance/EV-027_CONSTITUTIONAL_INSCRIPTION_VERIFICATION_CRITERIA.md). Those categories concern a completed inscription claim. For an approval attestation made before inscription, I-6 and I-7 are post-execution checks and must not be used to imply that an inscription event or canonical entry exists.

An approval attestation does not itself perform or authorize canonical inscription, modify the Canonical Epoch Ledger, or create governance authority.

## Record Identity and Subject

| Field | Record |
| --- | --- |
| CAA record identifier (CAA-YYYY-NNN) | ______________________________________________ |
| Record date (YYYY-MM-DD) | ______________________________________________ |
| Subject artifact and title | ______________________________________________ |
| Exact version, revision, or immutable reference | ______________________________________________ |
| Cryptographic hash and algorithm | ______________________________________________ |
| Reported approval record or claim | ______________________________________________ |
| Related review record | ______________________________________________ |
| Related release record | ______________________________________________ |
| Related epoch seal record, if relevant | ______________________________________________ |
| Related inscription decision record, if any | ______________________________________________ |

## Review Scope and Method

```text
Evidence repositories, sources, or systems reviewed:
________________________________________________________________________

Review period or as-of date:
________________________________________________________________________

Verification methods and tools:
________________________________________________________________________

Out-of-scope sources or limitations:
________________________________________________________________________
```

## Reported Decision

Record the decision as evidenced; do not convert a report into a verified decision.

```text
Decision-making body or person, as reported:
________________________________________________________________________

Decision method:
________________________________________________________________________

Decision outcome (select what the source record states):
[ ] Approved
[ ] Approved with conditions
[ ] Rejected
[ ] Deferred
[ ] No decision recorded
[ ] Other: ____________________________________________________________

Decision date:
________________________________________________________________________

Exact scope, conditions, and rationale:
________________________________________________________________________
________________________________________________________________________

Decision evidence reference and location:
________________________________________________________________________
```

## EV-027 Verification Categories

For each category, record the evidence reference, finding, and limits. Use **Verified**, **Partially verified**, **Not verified**, **Not provided**, or **Not yet applicable** only with an explanation. “Not yet applicable” is appropriate only for a future event that has not been claimed; it is not equivalent to verified.

### I-1 — Authority Verification

```text
Authority instrument and exact version:
________________________________________________________________________

Authority holder, scope, effective status, and constitutional applicability:
________________________________________________________________________

Evidence reference, location, verification method, and verifier:
________________________________________________________________________

Finding and limitations:
[ ] Verified  [ ] Partially verified  [ ] Not verified  [ ] Not provided
________________________________________________________________________
```

### I-2 — Ratification Verification

```text
Is ratification required? [ ] Yes  [ ] No  [ ] Unable to determine
Verified governing provision supporting the determination:
________________________________________________________________________

Ratification authority, decision, evidence package, and verification:
________________________________________________________________________

Evidence reference and location:
________________________________________________________________________

Finding and limitations:
[ ] Verified  [ ] Partially verified  [ ] Not verified  [ ] Not provided
________________________________________________________________________
```

If ratification is required, **Verified** requires evidence of the ratification authority, decision, completed evidence package, and verification. If it is not required, cite the verified governing provision establishing that fact.

### I-3 — Artifact Integrity Verification

```text
Document title and version:
________________________________________________________________________

Immutable reference and commit:
________________________________________________________________________

Content hash and algorithm:
________________________________________________________________________

Final text preservation location:
________________________________________________________________________

Evidence reference, verification method, and result:
________________________________________________________________________

Finding and limitations:
[ ] Verified  [ ] Partially verified  [ ] Not verified  [ ] Not provided
________________________________________________________________________
```

### I-4 — Decision Verification

```text
Decision record and authority reference:
________________________________________________________________________

Decision date, outcome, scope, conditions, and limitations:
________________________________________________________________________

Decision method and applicable procedure:
________________________________________________________________________

Notice, eligibility, quorum, voting method, threshold, and result,
where required by the verified procedure:
________________________________________________________________________

Evidence reference and location:
________________________________________________________________________

Finding and limitations:
[ ] Verified  [ ] Partially verified  [ ] Not verified  [ ] Not provided
________________________________________________________________________
```

### I-5 — Signature Verification

```text
Signer identity and authority role:
________________________________________________________________________

Signature date and exact artifact/decision signed:
________________________________________________________________________

Signature reference and evidence location:
________________________________________________________________________

Verification method, verifier, date, and result:
________________________________________________________________________

Finding and limitations:
[ ] Verified  [ ] Partially verified  [ ] Not verified  [ ] Not provided
________________________________________________________________________
```

A signed Git commit verifies a commit signature only. It does not by itself establish a constitutional signature, signer authority, vote, or approval.

### I-6 — Inscription Event Verification

This is a post-execution category. If no completed inscription is claimed in this review, select **Not yet applicable — no event claimed** and do not infer an event.

```text
Inscription record, date, responsible authority, destination,
and resulting reference identifier:
________________________________________________________________________

Evidence reference and verification:
________________________________________________________________________

Finding:
[ ] Verified
[ ] Partially verified
[ ] Not verified
[ ] Not provided
[ ] Not yet applicable — no event claimed
```

### I-7 — Canonical Record Verification

This is a post-execution category. If no completed inscription is claimed in this review, select **Not yet applicable — no entry claimed** and do not imply canonical status.

```text
Designated canonical record:
________________________________________________________________________

Inscription entry, record integrity, and lineage evidence:
________________________________________________________________________

Evidence reference and verification:
________________________________________________________________________

Finding:
[ ] Verified
[ ] Partially verified
[ ] Not verified
[ ] Not provided
[ ] Not yet applicable — no entry claimed
```

### I-8 — Independent Verification

EV-027 uses this category to assess whether a completed inscription claim can be independently reviewed. If this CAA record does not assess a completed inscription claim, do not treat this category as a prerequisite to the approval-attestation outcome; record it as not yet applicable. Any independent review of the approval evidence itself should be described in the verifier attestation and must not be presented as verification of inscription.

```text
Independent verifier and relationship to the decision/evidence:
________________________________________________________________________

Reproducible references, review artifacts, verification records,
and audit trail:
________________________________________________________________________

Verification scope, method, and date:
________________________________________________________________________

Finding and limitations:
[ ] Verified  [ ] Partially verified  [ ] Not verified  [ ] Not provided
[ ] Not yet applicable — no completed inscription claim assessed
________________________________________________________________________
```

## Evidence Register

| # | Artifact/reference and location | Claim supported | Verification status and limitations |
| --- | --- | --- | --- |
| 1 | __________________________________ | ______________________________ | ______________________________ |
| 2 | __________________________________ | ______________________________ | ______________________________ |
| 3 | __________________________________ | ______________________________ | ______________________________ |
| 4 | __________________________________ | ______________________________ | ______________________________ |

## Outcome Decision Rubric

Select one **approval-attestation verification outcome**. This outcome concerns only whether the reported approval is supported by evidence; it is not an inscription outcome.

| Outcome | Apply when |
| --- | --- |
| **VERIFIED** | I-1, I-3, I-4, and I-5 are verified; I-2 is verified when ratification is required, or a verified governing provision establishes it is not required; the verifier supports the attestation within the stated scope; and no material conflict or unresolved condition remains. The attested decision outcome must match the source evidence. If no completed inscription claim is assessed, I-8 is recorded as not yet applicable. |
| **PARTIALLY VERIFIED** | Relevant evidence supports some material elements, but one or more required elements remain pending, partial, or unresolved and no decisive contradiction invalidates the claim. Do not describe the approval as verified. |
| **NOT VERIFIED** | Evidence is absent, insufficient, materially conflicting, or fails to support a required authority, artifact, decision, ratification, or signature element. |
| **NO DECISION RECORDED** | The reviewed evidence contains no actual approval decision. A reported claim, review result, proposed resolution, or completed template alone is not a decision record. |

I-6, I-7, and I-8 are not prerequisites for verifying an approval that precedes inscription. If no inscription is claimed, record these categories as **Not yet applicable** and explicitly state that inscription remains unverified. If a completed inscription is claimed, assess I-1 through I-8 under EV-027; all eight categories must be **Verified** for a **VERIFIED INSCRIPTION** outcome.

### Attestation Outcome

```text
Approval-attestation verification outcome:
[ ] VERIFIED
[ ] PARTIALLY VERIFIED
[ ] NOT VERIFIED
[ ] NO DECISION RECORDED

Rationale and evidence references:
________________________________________________________________________
________________________________________________________________________

Unresolved findings, conditions, or dissent:
________________________________________________________________________
________________________________________________________________________

Inscription status within this review:
[ ] No inscription claim assessed
[ ] No inscription record found within reviewed scope
[ ] Inscription claim assessed separately under EV-027

Canonical inscription is not established by this attestation:
[ ] Acknowledged
```

## Verifier Attestation

```text
Verifier name and role:
________________________________________________________________________

Authority or independence reference:
________________________________________________________________________

Verification date (YYYY-MM-DD):
________________________________________________________________________

Signature/attestation reference and method:
________________________________________________________________________

Scope and limitations:
________________________________________________________________________
```

## Constitutional Notice

This record:

- documents the evidence and verification outcome for one reported approval;
- does not create governance authority or alter the decision outcome;
- does not itself ratify, activate, or inscribe a constitutional artifact;
- does not modify or supersede the Canonical Epoch Ledger; and
- does not establish canonical status.

Any inscription requires a separate authorized decision, an executed inscription event, and verification of all applicable EV-027 categories.
