# FL1C Governance Activation Readiness Checklist

| Field | Value |
| --- | --- |
| Scope | Readiness evidence for production activation of the FL1C Governance Router |
| Status | **BLOCKED — production and constitutional prerequisites remain unverified** |
| FL1C_ACTIVATION_STATUS | **BLOCKED** |
| Snapshot date | 2026-12-19 |
| Deployment evidence baseline | Production addresses and transaction evidence remain unverified; see Section 2 |
| Related technical review | [Governance Router Hardening Review](reviews/governance_router_hardening_review.md) |

> **Authority notice:** This checklist defines evidence gates; it does not deploy contracts, authorize a Safe or authority change, approve a merge, establish constitutional authority, or change any governance status. A completed checklist is not itself an authorization decision.

## 1. Status criteria

Assign one status to each evidence item and cite its supporting record. Status applies only to the item and evidence scope stated.

| Status | Use when |
| --- | --- |
| **PASS** | Required evidence is present, its authenticity and scope have been checked, and the criterion is satisfied within the recorded method and limitations. |
| **FAIL** | Reliable evidence demonstrates that the criterion is not met or that a required control is contradicted. Record the evidence and stop the affected activation path. Missing evidence alone is not a FAIL. |
| **PENDING** | Evidence, review, or a decision has not been supplied or completed; the criterion cannot yet be determined. |
| **BLOCKED** | A prerequisite is missing, so the dependent verification cannot proceed (for example, no confirmed network, contract address, or transaction hash for an explorer check). Identify the prerequisite and the action needed to unblock it. |

Do not convert **PENDING** or **BLOCKED** to **PASS** based on repository presence, a reported claim, local tests, a signed Git commit, or document publication. Record reviewer, date, method, exact artifact/version, evidence references, and limitations for every completed check.

## 2. Current readiness snapshot

This snapshot reflects repository evidence and the requester-provided network/status information as of 2026-12-19. It is not a governance decision.

| Readiness area | Current status | Evidence and limitation |
| --- | --- | --- |
| Local contract test suite | **PASS — local scope only** | 22 Hardhat tests passed, including local Safe 1.4.1 integration and the maximum-batch test. This does not verify a production deployment. |
| Documentation validation | **PASS — local scope only** | `python -m mkdocs build --strict` and `git diff --check` passed for the repository changes reviewed. |
| Production network | **PENDING** | BNB Smart Chain mainnet / chain ID 56 was supplied as a candidate; production-network confirmation remains pending. |
| Router, EpochAuthority, and Safe deployments | **BLOCKED** | No production addresses or deployment transaction hashes were located. Explorer verification requires these identifiers and a confirmed network. |
| Production Safe owners, threshold, and router control | **BLOCKED** | The local test Safe is 2-of-3; no production Safe address or state is available. |
| Cross-contract configuration and privileged owners | **BLOCKED** | No deployed addresses are available to verify router, FL1C, EpochAuthority, LineageRegistry, and RootstoneRegistry wiring or owner roles. |
| Future authority-transfer destination policy | **BLOCKED** | The contract accepts any nonzero pending authority; no approved production Safe or authorized transfer procedure is evidenced. |
| Target-network batch gas validation | **BLOCKED** | Local Hardhat measurement is 2,733,974 gas against a local 60,000,000 gas limit. Target-network parameters and deployment context are not established. |
| Charter recovery authority | **PENDING** | Repository sources make authority/recovery claims, but adoption, continuing effectiveness, applicability, and succession evidence are unresolved. |
| Authorized governance decision | **PENDING** | No decision record or verified decision-maker/process authorizing production activation was found. |
| Overall production activation | **BLOCKED — DO NOT ACTIVATE** | Technical deployment evidence and constitutional authorization are separate gates; neither has been fully satisfied. |

The repository-scoped review found no production deployment record or addresses. The local-only configuration and Safe-test limitations are summarized above and in the linked [Governance Router Hardening Review](reviews/governance_router_hardening_review.md).

## 3. Technical readiness checklist

Technical readiness does not establish constitutional authorization. Verify each criterion against the intended production network and exact deployed artifacts.

| ID | Criterion and required evidence | Current status |
| --- | --- | --- |
| T-01 | **Confirm target network.** Record network name, chain ID, confirmation source, and intended production environment. Reconcile the current candidate (BNB Smart Chain, chain ID 56) with the deployment owner’s confirmation. | **PENDING** — production network not confirmed |
| T-02 | **Establish deployment identity.** Preserve deployment transactions and addresses for `GovernanceRouter`, `EpochAuthority`, FL1C, `LineageRegistry`, and relevant dependencies; record deployer, timestamps/block numbers, constructor arguments, and source/build version. | **BLOCKED** — addresses and transaction hashes not provided or found |
| T-03 | **Verify deployed contracts.** Use the confirmed network’s explorer to verify chain/address, deployed bytecode, verified source, compiler/settings, constructor arguments, and transaction receipts against the reviewed source and intended configuration. | **BLOCKED** — requires T-01 and T-02 |
| T-04 | **Verify Safe identity and threshold.** Confirm the production Safe address and chain; read and preserve its owner list and threshold from chain state; compare both with the approved deployment configuration and independently check the evidence source. | **BLOCKED** — no production Safe address |
| T-05 | **Verify router authority binding.** Read `GovernanceRouter.governanceAuthority()` and establish that it equals the intended production Safe. Preserve the on-chain read method, block/reference, and reviewer. | **BLOCKED** — requires verified router and Safe addresses |
| T-06 | **Verify authority-transfer destination controls.** Confirm the current authority is the intended Safe and that the approved operating procedure requires every pending replacement authority to be independently verified as the intended Safe before acceptance. The contract only requires a nonzero pending address and does not enforce Safe type; a local test accepts an EOA as the pending authority. | **BLOCKED** — no production Safe or authorized transfer procedure |
| T-07 | **Verify epoch authority ownership.** Read `EpochAuthority.owner()` separately and establish its intended governance control. Do not infer this owner from the router’s authority setting. | **BLOCKED** — requires verified EpochAuthority and governance addresses |
| T-08 | **Verify cross-contract wiring and privileged owners.** Read and compare `GovernanceRouter.fl1c()`, `epochManager()`, and `lineageRegistry()`; FL1C's `governanceRouter()`, `epochAuthority()`, `rootstoneRegistry()`, and `lineageRegistry()`; `EpochAuthority.lineageRegistry()`; and `LineageRegistry.epochAuthority()`. Verify `LineageRegistry.owner()` and `RootstoneRegistry.owner()` against the approved deployment/operations design, including who can set Rootstone attestations. | **BLOCKED** — deployed addresses and approved owner map unavailable |
| T-09 | **Assess maximum batch on target network.** Measure a 100-item `batchSetPermissions` call using the intended deployed code/configuration. It passes only if measured gas plus the documented safety margin is within the applicable transaction and block gas constraints; record the source of the limits and the rationale for the margin. Do not invent a universal threshold. | **BLOCKED** — target network and deployment context not established; local result is not portable |
| T-10 | **Confirm local code validation.** Retain the scoped Hardhat test result and contract source revision; distinguish simulated Safe behavior from chain state. | **PASS — local only**; 22 tests passed on 2026-12-19 |
| T-11 | **Confirm documentation validation.** Retain strict MkDocs and whitespace-check results; do not treat documentation validation as deployment evidence. | **PASS — local only**; strict build and `git diff --check` passed on 2026-12-19 |

Technical readiness may be marked **PASS** only when T-01 through T-11 pass for the same source revision and intended network, with T-01 through T-09 verified against the exact deployed contracts and authorized configuration. A **FAIL** on a deployed control blocks technical readiness until resolved and re-reviewed.

## 4. Constitutional authorization checklist

Constitutional authorization is a separate gate. A technical review, passing test, Safe configuration, deployed contract, or signed Git commit cannot substitute for an authorized decision.

| ID | Criterion and required evidence | Current status |
| --- | --- | --- |
| C-01 | **Verify the governing instrument.** Preserve the exact instrument/version and immutable reference; verify source authenticity, adoption record, effective date, amendments, continuing effectiveness, scope, precedence, and applicability to Governance Router activation. | **PENDING** — Charter claims are not independently verified; see EV-031-001 and EV-031 |
| C-02 | **Verify emergency recovery authority and executable path.** Identify the competent authority and applicable provision; verify adoption/effectiveness, identity/appointment/delegation, succession rules, quorum/vote threshold, triggering conditions, recovery powers, limitations, and required signatures/attestations. Confirm the procedure actually covers loss or replacement of both contract owners and is technically executable under the contracts. The reviewed router has no emergency recovery function; its ordinary transfer requires the current authority, and `EpochAuthority` ownership is owner-gated. | **PENDING** — repository recovery and continuity texts do not establish an effective, applicable authority or executable recovery path |
| C-03 | **Verify the decision-maker and process.** Establish the authorized body/person, notice and eligibility requirements, quorum, voting/consent method, approval threshold, conflict/recusal handling, and recordkeeping process from verified authority evidence. | **PENDING** — no verified process or decision-maker found |
| C-04 | **Obtain the activation decision.** Preserve a signed decision record with stable ID, outcome, decision date, exact chain and contract addresses, artifact/source revision or hash, scope, conditions, authority instrument, procedure evidence, signatures, and verification result. | **PENDING** — no authorized governance decision recorded |
| C-05 | **Independently verify and record disposition.** Verify decision signatures and authority evidence; document reviewer, method, date, scope, conflicts, and limitations. Update the appropriate governance register only through its established process and only to the status the evidence supports. | **PENDING** — independent authority/decision verification remains outstanding |

Constitutional authorization may be marked **PASS** only when C-01 through C-05 are verified and the authorized decision explicitly covers the exact proposed activation. A reported approval or an unexecuted template remains **PENDING**. If the instrument or decision is contradicted by reliable evidence, record **FAIL** and do not activate.

## 5. Activation gate

Production activation is **BLOCKED** unless both independent tracks are complete:

1. **Technical readiness: PASS** for the confirmed network, exact contract deployment, Safe ownership/threshold, authority bindings, and target-network gas evidence.
2. **Constitutional authorization: PASS** for the applicable adopted authority, emergency recovery procedure, and signed activation decision.

If any prerequisite is **PENDING** or **BLOCKED**, do not deploy, activate, merge, or execute a Safe transaction. If an item is **FAIL**, stop and document corrective action and re-review. This checklist does not itself authorize any of those actions.

## 6. Evidence record for future updates

For each status change, record:

- checklist ID and prior/new status;
- exact evidence item, immutable version/hash, and source location;
- network, chain ID, contract/Safe addresses, and block/transaction reference where applicable;
- verification method, reviewer, date, result, and limitations;
- related review/decision record and any unresolved conflict;
- next action and accountable owner, if one is formally designated.

Do not overwrite earlier evidence or infer completion from receipt of a document. Preserve adverse, conflicting, and incomplete evidence with the same traceability as favorable evidence.

## Related records

- [Governance Router Hardening Review](reviews/governance_router_hardening_review.md)
- [Governance State Register](GOVERNANCE_STATE_REGISTER.md)
- [EV-031 Authority Candidate Review 001](../compliance/EV-031_AUTHORITY_CANDIDATE_REVIEW_001.md)
- [EV-031 Authority Source Verification Package](../compliance/EV-031_AUTHORITY_SOURCE_VERIFICATION_PACKAGE.md)
- [EV-035 Approval Authority Evidence Docket](../compliance/EV-035_APPROVAL_AUTHORITY_EVIDENCE_DOCKET.md)
- `governance/charter.md`
- `governance/recovery_plan.md`
- `governance/amendment-protocol.md`
