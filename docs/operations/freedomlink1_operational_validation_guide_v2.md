# Operational Validation Guide

| Document field | Value |
| --- | --- |
| Classification | Operational Governance Artifact |
| Maintainer | Joshua W. Blaz |
| Institution | FreedomLink1 |
| Authority | FreedomLink1 Governance Framework |
| Version | 2.0 |
| Root Build | FreedomLink1 Root Build v1.2 |
| Motto | VERITAS • SECURITAS • AEQUITAS — Truth • Security • Equity |

This guide describes repository, documentation, governance, contract, deployment, and compliance validation procedures. A documented procedure or successful build does not by itself establish governance authorization, deployed behavior, operational compliance, or independent assurance.

## Verified State

The following statements are supported by repository records or validation runs performed on 2026-11-30. They describe only the checked-in repository and this local validation; they are not claims of production deployment or independent audit.

| Area | Repository-recorded status |
| --- | --- |
| Governance status | Constitutional Assembly Candidate |
| Current epoch | Epoch 7 — Active in the canonical ledger |
| Epoch authority | Canonical Epoch Ledger (`lineage/epoch-ledger.md`) |
| Epoch 7 advancement-seal JSON | Pending; it records `key_fingerprint: PENDING`, `signature_status: unsigned`, and `seal_status: pending`. The separate `SEAL-E7-001` text payload was signed and locally verified on 2026-12-08; it does not alter these JSON fields. |
| Documentation platform | MkDocs Material |
| MkDocs navigation | Operational Validation Guide is included in the Operations navigation |
| Governance Router repository state | Hardened; implementation, specification, and hardening record are present |
| Governance Router compilation | Hardhat compilation command completed successfully |
| Governance Router tests | 21 tests passed, including router hardening, Safe-like authority, Safe-wallet, and FL1C credential tests |
| Authority transfer | Two-step transfer behavior is covered by the passing Governance Router tests |
| Compliance artifacts | Listed policy and plan documents are present and version controlled; each retains its own stated approval status |
| Publication workflow | GitHub Pages deployment workflow is configured; live publication was not verified |

The human-readable and machine-readable epoch records are `lineage/epoch-ledger.md` and `lineage/epoch_ledger.json`. Check both when validating epoch status. The ledger records Epoch 7 as active while its seal payload remains unsigned.

## Validation To Be Performed

These are not established by the repository checks above and require separate evidence:

- Real Safe wallet deployment and integration, including threshold validation.
- Governance ownership migration rehearsal.
- Production deployment, router address match, authority assignment, and constructor/dependency validation.
- Live GitHub Pages availability.
- Compliance policy approvals, operating-control evidence, external audit, and SOC 2 certification.
- Signed-history and remote-branch synchronization checks for a release.

## Validation Checklist

### Governance Validation

- [x] Confirm the human-readable and machine-readable Canonical Epoch Ledger records agree.
- [ ] Confirm the Epoch 7 activation and lineage references resolve to the recorded artifacts.
- [x] Build governance documentation successfully.
- [x] Confirm constitutional review records and their evidence limitations are accessible.
- [ ] Check Codex lineage references against the current lineage records.
- [ ] Check the Governance Router documentation against the implementation and test suite.
- [ ] Check Rootstone-I references for consistency with its current documented scope.

Do not treat a recorded epoch or signed Git commit as proof that the seal payload is signed or that runtime behavior has been verified.

### Documentation Validation

Run from the repository root:

```shell
python -m mkdocs build --strict
```

Verify:

- The build completes without warnings or errors.
- Navigation entries resolve.
- Governance, Compliance, and Specifications sections render.
- Constitutional review records render and retain their evidence qualifications.
- Compliance pages render and their approval status is accurately represented.

### Repository Validation

Run:

```shell
git status
git log --show-signature -5
```

Before release, verify:

- The worktree contains only expected changes.
- The intended branch is synchronized with its remote.
- Commit signatures verify where signatures are required.
- A signature's cryptographic validity is not presented as independent confirmation of signer identity.

### Governance Router Validation

The Hardhat project is in `freedomlink1-root`. Run its test suite from that directory:

```shell
cd freedomlink1-root
npm test
```

Review the focused suites when investigating failures:

- `test/GovernanceRouter.spec.ts`
- `test/GovernanceRouterSafe.spec.ts`
- `test/GovernanceRouterSafeWallet.spec.ts`
- `test/FL1C.spec.ts`

Verify that tests cover the expected router behavior, Safe-compatible authority handling, credential issuance and revocation, epoch advancement, two-step authority transfer, batch synchronization limits, and emitted governance events. Passing tests do not establish that a router is deployed or assigned to a live authority.

### Deployment Validation

Use the deployment procedure for the intended network and an authorized environment. Do not treat a local test deployment as a production deployment.

Verify:

- Deployment scripts execute successfully with the intended network configuration.
- Predicted and deployed addresses match.
- Required authorities are assigned using the approved process.
- Constructor dependencies and contract permissions are valid.
- Deployment evidence is recorded and independently checked where required.

Record explicit results from the deployment evidence; do not treat these labels as expected passes:

```text
Router Address Match: [PASS / FAIL / NOT PERFORMED]
Authority Assignment: [PASS / FAIL / NOT PERFORMED]
Deployment Validation: [PASS / FAIL / NOT PERFORMED]
```

Use `PASS` only when supported by deployment output and the applicable verification evidence; otherwise record the result as pending or failed.

### Safe Governance Validation

The repository includes Safe-oriented authority tests and contract behavior for credential issuance and revocation, epoch advancement, and authority transfer. Run the Hardhat test suite above to validate the checked-in behavior.

Still pending as separate operational milestones:

- Real Safe wallet deployment and integration testing.
- Threshold behavior testing against the intended Safe configuration.
- Ownership migration rehearsal.

### Compliance Validation

Confirm these documents exist under `docs/compliance/`:

- `information_security_policy.md`
- `access_control_policy.md`
- `incident_response_plan.md`
- `risk_management_framework.md`
- `risk_register.md`
- `business_continuity_plan.md`

The SOC 2 readiness checklist is at `docs/soc2-readiness-checklist.md` (outside `docs/compliance/`). Confirm it is reachable through navigation and that links render.

The policies and plans are published, version controlled, and subject to their stated approval status. Check each document's status metadata before describing a control as approved or operating; several currently state **Draft for approval**. Repository presence alone does not establish approval, implementation, evidence collection, SOC 2 certification, or external audit completion.

### Risk Governance Validation

- [ ] Confirm the Risk Management Framework is published in the documentation site.
- [ ] Confirm the Risk Register template is present.
- [ ] Confirm the review cycle and accountable roles are defined.
- [ ] Confirm evidence requirements are documented.
- [ ] Confirm approval and operating status from the controlled records rather than inferring them from publication.

### Business Continuity Validation

- [ ] Confirm the Business Continuity Plan is published.
- [ ] Confirm recovery priorities and objectives are documented.
- [ ] Confirm governance continuity procedures are documented.
- [ ] Confirm critical asset categories are identified.
- [ ] Confirm plan approval, assigned owners, exercises, and recovery evidence before describing continuity capability as operational.

## Troubleshooting

### Documentation Build Failure

Run:

```shell
python -m mkdocs build --strict
```

Review the output for broken links, missing pages, navigation errors, and warnings. Resolve the specific reported issue and rerun the strict build.

### Governance Router Test Failure

From `freedomlink1-root`, run:

```shell
npm test
```

Review `GovernanceRouter.spec.ts`, `GovernanceRouterSafe.spec.ts`, `GovernanceRouterSafeWallet.spec.ts`, and `FL1C.spec.ts` in the `test/` directory. Preserve the failing output when investigating; do not infer a deployment failure from a unit-test failure alone.

### Deployment Validation Failure

Verify address ordering, authority assignments, constructor parameters, contract permissions, and network configuration against the deployment artifacts and logs. Record unresolved checks as pending or failed.

### Signature Validation Failure

Run:

```shell
git log --show-signature
```

Check local GPG configuration, available public keys, key fingerprints, and verification status. A local verification result does not independently establish a signer's identity.

## Known Limitations

### Governance

- Real Safe wallet integration validation remains pending.
- Governance ownership migration rehearsal remains pending.
- Epoch 7 is active in the ledger. Its advancement-seal JSON metadata remains pending; the distinct `SEAL-E7-001` text payload was signed and locally verified on 2026-12-08.

### Compliance

- The compliance framework is documented, but several policies and plans are marked draft for approval.
- SOC 2 certification has not been performed.
- External audits have not been completed.
- Control evidence collection remains in progress.

### Rootstone-I

Rootstone-I remains under active development. Current documentation reflects architectural intent and specifications. Implementation and fabrication activities remain subject to future governance decisions.

## Operational Validation Results

Results from local validation performed on 2026-11-30:

| Check | Status | Command / location | Result |
| --- | --- | --- | --- |
| Documentation | PASS | Repository root: `python -m mkdocs build --strict` | Succeeded; exit code 0 |
| MkDocs navigation | PASS | Generated site: `site/operations/freedomlink1_operational_validation_guide_v2/index.html` | Guide page generated from configured navigation |
| Contract compilation | PASS | `freedomlink1-root`: `npm run compile` | Hardhat compile command succeeded; nothing needed recompilation |
| Contract test suite | PASS | `freedomlink1-root`: `npm test` | 21/21 tests passing |
| Deployment validation | NOT PERFORMED | No target deployment run | No deployment result claimed |
| Production deployment | NOT VERIFIED | Not checked | No production deployment or live authority assignment claimed |
| Live GitHub Pages | NOT VERIFIED | Not checked | Workflow configuration is present; live availability was not tested |

The strict MkDocs build may report documentation files omitted from navigation; this result records that the command completed successfully and does not claim that every documentation file is included in navigation.

## Release Record

The executed review record for this guide release candidate is [RL-2026-001](../governance/releases/RL-2026-001_OPERATIONAL_VALIDATION_GUIDE_V2_RELEASE_CHECKLIST.md). It records completed local checks separately from deferred deployment validation and formal release approval.

## Next Validation Milestones

1. Real Safe wallet integration testing.
2. Disaster Recovery Plan publication.
3. Vendor Management Policy publication.
4. Asset Inventory publication.
5. SOC 2 Control Matrix publication.
6. Governance ownership migration rehearsal.
7. Rootstone-I governance integration review.

## Quick Reference

| Quick reference | Status |
| --- | --- |
| Root Build | FreedomLink1 Root Build v1.2 |
| Governance Status | Constitutional Assembly Candidate |
| Epoch Status | Active (Epoch 7; advancement-seal JSON pending; separate `SEAL-E7-001` text payload signed and locally verified) |
| Documentation | MkDocs Material; GitHub Pages workflow configured |
| Authority Model | Multisig-compatible behavior covered by Safe-oriented tests |

```shell
python -m mkdocs build --strict
cd freedomlink1-root
npm test
```

## Sign-Off

| Sign-off field | Value |
| --- | --- |
| Maintainer | Joshua W. Blaz |
| Institution | FreedomLink1 |
| Authority | FreedomLink1 Governance Framework |
| Classification | Operational Governance Artifact |
