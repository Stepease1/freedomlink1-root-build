# Canonical Inscription Decision Template

| Field | Value |
| --- | --- |
| Classification | Governance Decision Record Template |
| Status | Template — no inscription decision or event is recorded |
| Decision authority | To be established by a valid, applicable governing instrument |
| Template version | 1.0 |

> **Use and evidence notice:** Complete this record only from evidence of an actual decision made under a verified, applicable authority and procedure. A reported approval, a completed template, or a signed repository commit does not establish authority to inscribe. Preserve missing, conflicting, or unverified evidence as such.

## Purpose and Scope

This template records a decision whether to authorize canonical inscription of an exact constitutional artifact. It is intended to follow constitutional review, release review, Epoch seal execution, and a separately evidenced approval.

This decision record does not itself perform inscription, modify the Canonical Epoch Ledger, create authority, or establish that a later inscription occurred. Any authorized inscription must be executed and verified as a separate event in the designated canonical record.

## Decision Record Identity

| Field | Record |
| --- | --- |
| Decision record identifier | ______________________________________________ |
| Decision date (YYYY-MM-DD) | ______________________________________________ |
| Governance body or decision-maker | ______________________________________________ |
| Epoch context | ______________________________________________ |
| Decision record location or immutable reference | ______________________________________________ |

## Exact Inscription Subject

Identify the exact artifact proposed for inscription. Do not rely on a title alone.

| Field | Record |
| --- | --- |
| Artifact title and type | ______________________________________________ |
| Version or revision | ______________________________________________ |
| Immutable repository or archive reference | ______________________________________________ |
| Commit or source reference, if applicable | ______________________________________________ |
| Cryptographic hash and algorithm | ______________________________________________ |
| Exact text or artifact preserved at | ______________________________________________ |
| Proposed canonical destination or registry | ______________________________________________ |
| Proposed canonical status and effective scope | ______________________________________________ |

## Prerequisite Evidence

Provide stable references and verification results. A prerequisite is not satisfied merely because a related document exists.

| Prerequisite | Evidence reference | Verification result and scope |
| --- | --- | --- |
| Applicable decision authority and procedure | __________________________________ | __________________________________ |
| Constitutional review record and closed conditions | __________________________________ | __________________________________ |
| Release record and any required formal approval | __________________________________ | __________________________________ |
| Epoch seal record and signature verification | __________________________________ | __________________________________ |
| Constitutional approval and its attestation | __________________________________ | __________________________________ |
| Ratification evidence, if required | __________________________________ | __________________________________ |
| Required constitutional signatures | __________________________________ | __________________________________ |
| Other governing requirements | __________________________________ | __________________________________ |

### Authority Evidence

```text
Authority instrument, exact version, and relevant provision:
________________________________________________________________________

Authority holder and scope:
________________________________________________________________________

Evidence location, verification method, verifier, and date:
________________________________________________________________________

Conflicts, limitations, or unresolved matters:
________________________________________________________________________
```

### Approval and Ratification Evidence

```text
Approval record and attestation references:
________________________________________________________________________

Approval authority and verification result:
________________________________________________________________________

Ratification record and verification result, if applicable:
________________________________________________________________________

Evidence that all required conditions are satisfied:
________________________________________________________________________
```

If a prerequisite does not apply, cite the verified governing provision supporting that determination. Do not treat a reported or unverified approval as a verified prerequisite.

## Decision Process

### Decision Method

Select the method established by the verified governing procedure:

- [ ] Sole Authority Decision
- [ ] Governance Vote
- [ ] Constitutional Assembly Resolution
- [ ] Delegated Decision
- [ ] Other: ______________________________________________
- [ ] Unable to determine — decision deferred

Procedure reference and description:

```text
________________________________________________________________________
________________________________________________________________________
```

### Quorum and Vote

```text
Quorum required by the governing procedure?
[ ] Yes
[ ] No
[ ] Unable to determine

Procedure provision and evidence reference:
________________________________________________________________________

If required:
Eligible participants: _________________________
Participants present or represented: ___________
Votes for: __________ Against: __________ Abstaining: __________
Required threshold: ____________________________
Quorum and threshold result: ___________________
Supporting record reference: ___________________
```

### Decision Outcome

Select one outcome supported by the decision evidence:

- [ ] AUTHORIZE INSCRIPTION of the exact artifact identified above
- [ ] DENY INSCRIPTION
- [ ] DEFER — prerequisites or evidence remain unresolved
- [ ] NO DECISION RECORDED

Decision rationale, scope, conditions, and dissent:

```text
________________________________________________________________________
________________________________________________________________________
________________________________________________________________________
```

If inscription is authorized, state the authority, destination, and exact artifact covered. Do not interpret authorization as a completed inscription.

## Decision Signatures and Attestation

```text
Decision-maker or authorized representative:
________________________________________________________________________

Role and authority instrument:
________________________________________________________________________

Signature or attestation reference:
________________________________________________________________________

Date (YYYY-MM-DD):
________________________________________________________________________

Verification method, verifier, date, and result:
________________________________________________________________________
```

A signed Git commit authenticates that commit under the applicable key; it does not, by itself, establish decision authority, quorum, a constitutional signature, or an inscription decision.

## Decision Verification

Assess evidence against the applicable governing procedure and [EV-027 Constitutional Inscription Verification Criteria](../../compliance/EV-027_CONSTITUTIONAL_INSCRIPTION_VERIFICATION_CRITERIA.md). This section evaluates the decision to authorize or decline inscription; it does not certify that inscription has occurred.

| Finding | Result | Evidence reference and rationale |
| --- | --- | --- |
| Authority to decide and authorize inscription | [ ] Sufficient [ ] Insufficient [ ] Unresolved | __________________________________ |
| Exact artifact identity and integrity | [ ] Sufficient [ ] Insufficient [ ] Unresolved | __________________________________ |
| Required review, approval, and ratification prerequisites | [ ] Sufficient [ ] Insufficient [ ] Unresolved | __________________________________ |
| Decision process, quorum, and threshold, if applicable | [ ] Sufficient [ ] Insufficient [ ] Unresolved | __________________________________ |
| Decision record and required signatures | [ ] Sufficient [ ] Insufficient [ ] Unresolved | __________________________________ |

Overall decision-record verification:

- [ ] VERIFIED
- [ ] PARTIALLY VERIFIED
- [ ] NOT VERIFIED

Verifier, role, independence, date, and attestation reference:

```text
________________________________________________________________________
________________________________________________________________________
```

Notes, scope, and unresolved matters:

```text
________________________________________________________________________
________________________________________________________________________
```

Do not mark the decision **VERIFIED** if authority, a required prerequisite, the applicable decision process, or required attestation remains insufficient, pending, conflicting, or unverified.

## Separate Inscription Event Record

Leave this section uncompleted until an authorized inscription has actually been performed. An authorization decision is not evidence that the event occurred.

| Field | Inscription evidence — complete only after the event |
| --- | --- |
| Inscription result | NOT RECORDED |
| Responsible authority | PENDING |
| Event date (YYYY-MM-DD) | PENDING |
| Canonical destination and resulting reference | PENDING |
| Ledger or registry update reference | PENDING |
| Inscribed artifact hash and algorithm | PENDING |
| Independent verification method, verifier, and result | PENDING |

After an inscription event, create or complete the applicable inscription record and verify the canonical entry, artifact integrity, and lineage against the governing procedure and EV-027. Do not use this decision template as a substitute for that event evidence.

## Constitutional Notice

This template and any decision recorded using it do not:

- themselves perform canonical inscription or create a canonical ledger entry;
- create or independently establish governance authority;
- cure missing review, approval, ratification, or signature evidence;
- modify or supersede the Canonical Epoch Ledger; or
- establish that a later inscription was completed or verified.

Any canonical ledger action requires a separately verified authority, an authorized decision, execution under the applicable process, and evidence of the resulting ledger entry.
