# Constitutional Approval Attestation Template

| Field | Value |
| --- | --- |
| Classification | Governance Record Template |
| Status | Template — no approval or verification is attested |
| Authority | To be established by a valid, applicable governing instrument |
| Template version | 1.0 |

> **Use and evidence notice:** Complete this record only from evidence of an actual approval process. A reported approval, a completed form, or a signed Git commit does not by itself establish decision authority or verify a constitutional approval. Preserve missing, conflicting, or unverified evidence as such; do not infer a vote, quorum, signature, or authority.

## Purpose

Provide a structured evidence package for assessing whether a reported constitutional approval can be verified. Verification requires sufficient, traceable evidence for the applicable authority, decision, and signature requirements. Completing this template does not itself transform a reported approval into a verified one.

This record documents approval only. It does not perform canonical inscription, modify the Canonical Epoch Ledger, or create governance authority.

## Subject and Lineage

| Field | Record |
| --- | --- |
| Subject artifact and title | ______________________________________________ |
| Exact revision, version, or immutable reference | ______________________________________________ |
| Cryptographic hash and algorithm, if applicable | ______________________________________________ |
| Related Review Record | ______________________________________________ |
| Related Release Record | ______________________________________________ |
| Related Epoch Seal Record | ______________________________________________ |
| Reported approval record or claim | ______________________________________________ |
| Approval date, if evidenced (YYYY-MM-DD) | ______________________________________________ |

## Authority Evidence

### Approval Authority

Identify the body, officer, or other decision-maker responsible for the approval, and describe the authority claimed:

```text
________________________________________________________________________
________________________________________________________________________
```

### Authority Source

Identify the source granting this authority. Examples include a constitutional resolution, governance charter, delegated authority record, or canonical ledger reference.

```text
Reference and exact version:
________________________________________________________________________

Relevant section or provision:
________________________________________________________________________
```

### Authority Verification

```text
Evidence location:
________________________________________________________________________

Verification method, verifier, and date:
________________________________________________________________________

Verification status (select one):
[ ] Verified
[ ] Pending
[ ] Not Verified

Scope, limitations, or conflicts:
________________________________________________________________________
```

## Decision Evidence

### Decision Method

Select the method evidenced by the governing authority and actual process:

- [ ] Sole Authority Decision
- [ ] Governance Vote
- [ ] Constitutional Assembly Resolution
- [ ] Delegated Approval
- [ ] Other: ______________________________________________

Description and governing procedure reference:

```text
________________________________________________________________________
________________________________________________________________________
```

### Decision Record

```text
Evidence reference (for example signed resolution, minutes, recorded vote,
or governance record):
________________________________________________________________________

Evidence location:
________________________________________________________________________

Decision outcome and exact scope:
________________________________________________________________________

Decision date:
________________________________________________________________________

Conditions, dissent, appeal, or outstanding matters:
________________________________________________________________________
```

### Quorum Evidence

Determine applicability from the verified governing procedure. Do not treat an omitted quorum record as evidence that quorum was not required.

```text
Quorum required by governing procedure?
[ ] Yes
[ ] No
[ ] Unable to determine

Procedure reference and basis for this answer:
________________________________________________________________________

If Yes:
Total eligible participants: ____________________
Votes recorded: ________________________________
Approval threshold: ____________________________
Result and supporting evidence reference:
________________________________________________________________________

If No, cite the provision establishing that quorum is not required:
________________________________________________________________________
```

## Signature Evidence

```text
Signing authority and role:
________________________________________________________________________

Signature date (YYYY-MM-DD):
________________________________________________________________________

Exact artifact or decision covered by the signature:
________________________________________________________________________

Signature reference and evidence location:
________________________________________________________________________

Verification method, verifier, and date:
________________________________________________________________________

Verification result and limitations:
________________________________________________________________________
```

A repository commit signature authenticates that commit under the applicable cryptographic key. It is not, on its own, evidence of a constitutional signature, decision authority, vote, or approval.

## Supporting Evidence

List each artifact with a stable reference or location, the claim it supports, and its verification status. Attach or preserve evidence where required by the governing procedure.

| # | Artifact and reference/location | Claim supported | Verification status / limitations |
| --- | --- | --- | --- |
| 1 | __________________________________ | ______________________________ | ______________________________ |
| 2 | __________________________________ | ______________________________ | ______________________________ |
| 3 | __________________________________ | ______________________________ | ______________________________ |

## Findings

For each finding, cite evidence and explain any limitation. Select **Sufficient** only when evidence meets the verified governing procedure for the specific claim.

### Authority Evidence

- [ ] Sufficient
- [ ] Insufficient

Evidence references and rationale:

```text
________________________________________________________________________
________________________________________________________________________
```

### Decision Evidence

- [ ] Sufficient
- [ ] Insufficient

Evidence references and rationale:

```text
________________________________________________________________________
________________________________________________________________________
```

### Signature Evidence

- [ ] Sufficient
- [ ] Insufficient

Evidence references and rationale:

```text
________________________________________________________________________
________________________________________________________________________
```

## Verification Result

Select one result and support it with the findings above:

- [ ] VERIFIED
- [ ] PARTIALLY VERIFIED
- [ ] NOT VERIFIED

Notes, unresolved items, and scope:

```text
________________________________________________________________________
________________________________________________________________________
```

## Verifier Attestation

```text
Verifier name and role:
________________________________________________________________________

Independence or relationship to the decision and evidence:
________________________________________________________________________

Verification date (YYYY-MM-DD):
________________________________________________________________________

Attestation or signature reference:
________________________________________________________________________
```

Do not mark the result **VERIFIED** while authority, decision, or required signature evidence remains insufficient, pending, conflicting, or unverified. If a requirement does not apply, cite the verified governing provision supporting that determination.

## Constitutional Notice

Verification of authority, decision, or signature evidence does not:

- perform or authorize canonical inscription;
- create governance authority;
- supersede constitutional review or ratification requirements; or
- modify the Canonical Epoch Ledger.

Separate inscription procedures and their own verified authority and decision evidence remain required.
