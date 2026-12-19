# Governance Router Hardening Review

| Field | Value |
| --- | --- |
| Review target commit | `c368d1a4c359b02235a9bc069aefe895cc7e708f` |
| Branch | `governance-router-hardening` |
| Review date | 2026-12-19 |
| Reviewer | Repository-scoped AI-assisted review; independent human reviewer not assigned |
| Review scope | Router, epoch authority, lineage authorization, FL1C mint/burn gates, deployment configuration, tests, and related governance records |
| Review status | Technical control review; not a constitutional or production approval |

> **Scope notice:** This is a repository-scoped review of the specified controls. It does not establish an approved authority instrument, production deployment state, audit assurance, or authorization to merge or inscribe. The reviewed router, epoch authority, and lineage registry source files are unchanged between the target commit and review checkout `a161b3c`. The original 21-test result is from that checkout; the supplemental benchmark and 22-test result are from the current working tree after adding the benchmark test.

## Summary

The code has explicit permission gates for FL1C issuance and revocation, owner gates and epoch-state checks for epoch advancement, a hard limit on batch permission updates, and authorization checks on lineage writes. Safe integration tests exercise a 2-of-3 Safe configuration.

Several controls are conditional on deployment configuration rather than enforced as contract invariants. The router accepts any nonzero governance authority, and the epoch authority has a separate owner that must be migrated to an approved Safe if multisig control is required. The reviewed contracts do not implement an emergency authority-recovery path, and the repository evidence does not establish a verified charter-based recovery authority or procedure.

**Recommendation:** Suitable for PR evaluation and further governance review, with the conditions in this record kept visible. This report is not an unconditional merge recommendation or security sign-off.

## Control review

| Requested control | Result | Repository evidence and limitation |
| --- | --- | --- |
| Batch operations cannot exceed a safe size | **BOUNDED; LOCAL BENCHMARK RECORDED** | `GovernanceRouter` rejects empty batches and lengths above `MAX_BATCH_SYNC = 100`, validates parallel-array lengths, and rejects zero accounts. A new local Hardhat benchmark successfully wrote 100 fresh accounts with all permission flags true: **2,733,974 gas used**, against the local block limit of **60,000,000** (about **4.56%**). This is not a target-network benchmark or proof of a universally safe ceiling. |
| Epoch advancement remains governance-gated | **CONDITIONALLY GATED** | `EpochAuthority.advanceEpoch` is `onlyOwner`, requires the current epoch to be sealed, validates nonzero next-state values, and performs lineage/client updates as part of advancement. Safe integration tests migrate the owner to a 2-of-3 Safe and verify Safe execution. The local deployment script initializes `EpochAuthority` with the deployer EOA; the router does not automatically control or migrate that separate owner. |
| Issuance remains governance-gated | **GATED; SAFE PATH TESTED** | `FL1C.mintCredential` requires `canMint(msg.sender)`, an active epoch, and Rootstone verification. Router permission updates require the configured `governanceAuthority`; deployed-Safe tests exercise issuance through a 2-of-3 Safe. Actual multisig enforcement therefore depends on configuring and verifying the router authority. |
| Revocation remains governance-gated | **GATED; SAFE PATH TESTED** | `FL1C.burnCredential` requires `canBurn(msg.sender)` and an active epoch. The tests exercise Safe-mediated revocation. Burn does not require current Rootstone verification, allowing revocation after verification is lost; this behavior is covered by the FL1C test suite. |
| Authority changes require multisig approval path | **CONDITIONAL ON CONFIGURATION** | Router authority proposals and cancellations require the current `governanceAuthority`; acceptance is limited to the pending address. Deployed-Safe tests verify 2-of-3 Safe approval for a transfer between two Safes. The contract only requires nonzero authority addresses: it does not enforce that the initial or proposed authority is a Safe or has a threshold. A test also accepts an EOA as a pending authority. The approved Safe and its owner/threshold configuration must be independently established. |
| Lineage synchronization cannot be executed by arbitrary users | **GATED; OWNER CONFIGURATION MATTERS** | `LineageRegistry.bindLineage` and `anchorMerkleRoot` are restricted to `EpochAuthority`; `FL1C.bindEpoch` checks the caller is `epochAuthority`, the active epoch, and the matching registered node. Epoch advancement and epoch-client registration are owner-only, and client registration is capped at 32. These checks block arbitrary callers, but the effective governance strength depends on securing the separate `EpochAuthority.owner`. |
| Emergency authority recovery follows charter rules | **NOT VERIFIED; NO CONTRACT RECOVERY PATH FOUND** | `GovernanceRouter` provides ordinary two-step transfer and cancellation, not recovery when the current authority is unavailable. `EpochAuthority` exposes only owner-authorized one-step `transferOwnership`; it has no separate lost-owner recovery method. The repository's recovery plan is high-level and does not specify decision authority, quorum, or approvals. The older Charter/amendment protocol contain emergency claims, but EV-025/EV-031/EV-035 do not establish their authenticity, effectiveness, or applicability. Conformance to binding charter rules therefore cannot be confirmed from this review. |

## Findings and follow-up

1. **Batch ceiling evidence:** The contract enforces a 100-item cap. The local Hardhat measurement is recorded above and in `GovernanceRouter.spec.ts`; establish the relevant target network's block and transaction gas constraints before treating the cap as operationally safe there.
2. **Safe deployment is a prerequisite, not a router invariant:** Before claiming multisig governance, verify the deployed router's `governanceAuthority()` equals the approved Safe and verify its owners and threshold. Separately verify `EpochAuthority.owner()` and any other subsystem owners; the router constructor does not make them Safe-controlled.
3. **Authority destination is unrestricted by code:** A current authority can propose any nonzero pending address. Ensure the governance decision and deployment procedure require the intended multisig destination; if that must be enforced by the contract, it requires a separately reviewed design change.
4. **Emergency recovery remains unresolved:** No emergency-recovery method exists in the reviewed router/epoch contracts. Establish a verified, applicable recovery authority and procedure before claiming the emergency-recovery control is satisfied. Do not treat the repository's unverified Charter or high-level recovery plan as proof of that authority.
5. **No production verification:** The deployment script is restricted to local Hardhat/localhost networks. This review found no production deployment or ownership-migration evidence.

No exploit reproduction or production-chain assessment was performed. Findings are limited to source, tests, and governance documents examined in this repository.

## Test results

| Test | Result | Scope |
| --- | --- | --- |
| `npm.cmd test` in `freedomlink1-root` | **PASS — 22 tests** | Full suite after adding the maximum-batch benchmark; the prior review checkout `a161b3c` had 21 tests. Includes FL1C, router, Safe-like, and deployed Safe 1.4.1 integration tests. Local test results only; not production behavior. |
| Maximum batch benchmark | **PASS — 2,733,974 gas used for 100 items** | Supplemental Hardhat test on the current local working tree; local block gas limit 60,000,000. Does not establish target-network safety. |
| Router batch-limit test | **PASS — tested 101-item rejection** | The supplemental benchmark also executes a batch at the 100-item cap. |
| Safe integration tests | **PASS — 2-of-3 local Safe configuration** | Exercises router authority, credential issue/revoke, epoch advancement, client synchronization, and Safe-to-Safe transfer. Does not verify institutional Safe owners or production deployment. |

## Institutional status

The following status distinctions were supplied in the request and are recorded here as reported, not as an independently authorized governance decision:

- **Technical review:** Completed within the documented scope.
- **Governance review:** Completed with outstanding conditions.
- **Constitutional authorization:** Not established.
- **Production readiness:** Not approved.

No evidence of an authorized governance decision resolving the outstanding conditions was supplied. The merge decision therefore remains pending.

## Merge decision

**Decision:** **For PR evaluation; merge decision pending authorized review.**

This review supports proceeding to PR evaluation, but it does not verify all seven controls without qualification. Before merge, the PR reviewer should decide whether the batch ceiling evidence, Safe ownership configuration requirements, unrestricted pending-authority type, and unresolved emergency-recovery path satisfy the PR's acceptance criteria. No contract implementation changes are included; a test-only benchmark was added to quantify local gas use.

This record does not approve the contract, establish constitutional authority, authorize production deployment, or modify the Governance State Register or Canonical Epoch Ledger.

## References

- `freedomlink1-root/contracts/governance/GovernanceRouter.sol`
- `freedomlink1-root/contracts/governance/EpochAuthority.sol`
- `freedomlink1-root/contracts/governance/LineageRegistry.sol`
- `freedomlink1-root/contracts/FL1C.sol`
- `freedomlink1-root/test/GovernanceRouter.spec.ts`
- `freedomlink1-root/test/GovernanceRouterSafe.spec.ts`
- `freedomlink1-root/test/GovernanceRouterSafeWallet.spec.ts`
- `freedomlink1-root/scripts/deploy/deploy_FL1C.ts`
- [Governance Router Specification](../../specifications/governance_router_specification.md)
- [Governance Router Hardening Change Record](../../changelog/governance_router_hardening.md)
- [EV-035 Approval Authority Evidence Docket](../../compliance/EV-035_APPROVAL_AUTHORITY_EVIDENCE_DOCKET.md)
- `governance/recovery_plan.md` (high-level; authority and procedure details not established)
- `governance/amendment-protocol.md` (emergency claims remain subject to authority verification)
