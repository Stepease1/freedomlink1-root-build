# CI/CD Workflows and Connections

| Document field | Value |
| --- | --- |
| Classification | Operational Governance Artifact |
| Status | Repository documentation |
| Authority | FreedomLink1 Governance Framework |
| Last reviewed | 2026-12-05 |

This document describes the GitHub Actions workflows and external connections currently represented in this repository. It is a repository map, not evidence that every workflow has passed, every secret is configured, or every deployment is reachable.

## Repository Connections

| Connection | Repository configuration | Workflow impact |
| --- | --- | --- |
| GitHub Actions | `.github/workflows/*.yml` | Builds, tests, validation, artifact upload, publication, and pilot deployment tasks |
| GitHub Pages | `github-pages.yml` | Builds the MkDocs site and deploys it when changes are pushed to `main` |
| GitHub Actions artifact storage | `actions/upload-artifact@v4` | Stores the root-build verification report for 30 days |
| Slack | `SLACK_WEBHOOK` repository or environment secret | Sends an epoch-ledger failure notification |
| SMTP | `SMTP_SERVER`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `GOVERNANCE_NOTIFY_EMAIL`, `SMTP_FROM` secrets | Optional email notification after epoch-ledger failure |
| GitHub release and Pages permissions | Workflow `permissions` entries | Controls read/write access to repository content and Pages deployment |

Secrets are consumed only by the epoch validation workflow for Slack and optional email notifications. Workflows do not define whether a secret exists or whether its external endpoint is healthy.

## Workflow Inventory

| Workflow | Triggers | Primary checks or actions |
| --- | --- | --- |
| `Validate MkDocs` | Pull requests; pushes to `main`; manual dispatch | Strict MkDocs build |
| `Publish Docs to GitHub Pages` | Documentation-related pushes to `main`; manual dispatch | Strict build, Pages setup, artifact upload, and deployment |
| `Governance Tests` | Pull requests; pushes to `main` | Runs `pytest tests/governance/` |
| `Freedomlink1 Governance Pipeline` | Pull requests; pushes to `main` | Smoke test, artifact canonicalization, hashes, Merkle root, signature and lineage verification, module and POC verification, optional internal pilot deployment |
| `Smoke Tests` | Pull requests and pushes to `main` | Runs `tests/smoke_tests.sh` |
| `Verify Root Build` | Pull requests; pushes to `main` | Epoch, lineage, and integrity validation; uploads verification artifacts |
| `Validate Epoch Ledger` | Pull requests to `main`; manual dispatch | Runs `scripts/validate_epoch_ledger.py`; sends Slack/SMTP failure notifications when configured |
| `Root Build Integrity Monitor` | Pushes to `main`; weekly schedule; manual dispatch | Runs integrity monitoring and lineage diff; attempts an automatic lineage repair after failure |
| `Style Guide Lint` | Pushes and pull requests on any branch | Lints changed Markdown with repository style tooling |
| `Update Merkle Forest` | Pushes to `main` | Rebuilds the Merkle forest and uses an auto-commit action to update generated forest artifacts |
| `Proposal Validation` | Pull requests and pushes to `main` | Validates proposal Markdown using `tools/validate_proposals.py` |

Workflow names in GitHub Actions are configured by each workflow's `name` field. The repository filenames remain under `.github/workflows/`.

## Trigger and Branch Expectations

- Most validation workflows apply to pull requests and pushes to `main`.
- The style-guide workflow runs for pushes and pull requests on all branches.
- Epoch ledger notification validation runs on pull requests to `main` and manual dispatch.
- GitHub Pages and Merkle forest updates execute only for `main` pushes or manual dispatch where configured.
- Feature and release branches do not trigger workflows unless an existing workflow also matches pull requests or an all-branch trigger such as style lint.

The local branch `governance-router-hardening` is not itself covered by the workflows whose triggers are limited to `main`. Use pull requests to `main` or manual workflow dispatch for branch validation where the workflow supports dispatch.

## Required GitHub Repository Settings

Before relying on CI/CD or publication, verify:

- Actions are enabled for the repository.
- Branch protection for `main` requires the intended workflow checks.
- The Pages source is configured to use GitHub Actions.
- The `github-pages` environment is configured and trusted deployment rules are appropriate.
- Repository or environment secrets exist only in approved scopes.
- GPG or signed-history requirements are configured separately from GitHub Actions.
- Workflow token and repository permissions match the least privilege needed.

## Secret and Connection Matrix

| Name | Used for | Required scope | Failure behavior |
| --- | --- | --- | --- |
| `SLACK_WEBHOOK` | Epoch-ledger Slack notification | Epoch validation workflow | If absent, Slack notification is skipped |
| `SMTP_SERVER` | Optional email notification | Epoch validation workflow | Email action may fail or send no message |
| `SMTP_PORT` | Optional email notification | Epoch validation workflow | Email action may fail or send no message |
| `SMTP_USERNAME` | Optional SMTP authentication | Epoch validation workflow | Email action may fail or send no message |
| `SMTP_PASSWORD` | Optional SMTP authentication | Epoch validation workflow | Email action may fail or send no message |
| `GOVERNANCE_NOTIFY_EMAIL` | Email recipient | Epoch validation workflow | Email action may receive no recipient |
| `SMTP_FROM` | Email sender | Epoch validation workflow | Email action may receive no sender |

`GITHUB_TOKEN` is automatically provided by Actions. It is used according to each workflow's declared `permissions`; the repository should not duplicate it as a manually maintained secret.

## Permissions and Writes

| Workflow | Declared permissions / write behavior |
| --- | --- |
| MkDocs validation | Read-only repository content |
| GitHub Pages | `contents: read`, `pages: write`, and `id-token: write` |
| Proposal validation | Read-only repository content |
| Merkle forest | `contents: write`; commits generated artifacts through the auto-commit action |
| Most other workflows | Workflow-level permissions use GitHub Actions defaults unless explicitly changed |

Before modifying workflows, review repository Actions settings and branch protection. Adding write permissions requires a separate authorization and review decision.

## Connection Validation

Run these checks before release:

1. Open the Actions tab and confirm the workflow run belongs to the expected commit and branch or pull request.
2. Review the `Validate MkDocs` and `Publish Docs to GitHub Pages` results independently.
3. Confirm required Pages environment settings and deployment URL.
4. Confirm notification secrets are configured only in the intended repository or environment.
5. Trigger a controlled epoch-ledger failure test only if that test is safe and approved.
6. Confirm artifact uploads exist and retain the documented 30-day period.
7. Confirm Merkle forest auto-commit changes are attributed and limited to generated files.
8. Confirm internal pilot deployment is not used as a production deployment.

Do not infer secret configuration, live Slack delivery, SMTP delivery, Pages availability, or internal pilot deployment success from a workflow definition alone.

## Governance and Evidence

Workflow results may support operational evidence, but they do not by themselves establish:

- Constitutional authority.
- Epoch activation or seal signature.
- Contract production deployment.
- Safe-wallet production configuration.
- Compliance policy approval.
- External audit or certification.
- Independent security review.

Store relevant run IDs, commit SHAs, artifacts, deployment logs, approval records, and signatures in the [Evidence Matrix](../compliance/evidence_matrix.md) and the applicable release record.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Workflow does not start | Confirm trigger, branch, path filters, Actions enablement, and pull-request source restrictions |
| MkDocs strict build fails | Run `python -m mkdocs build --strict` locally and fix navigation or broken-link warnings |
| Pages deployment fails | Check repository Pages settings, environment authorization, workflow permissions, and artifact upload |
| Slack notification missing | Verify `SLACK_WEBHOOK`, reachability, and the failure condition |
| Email notification missing | Verify all SMTP and recipient secrets and the email action's network access |
| Merkle forest commit not created | Verify `contents: write`, branch protection, generated file paths, and auto-commit logs |
| Internal pilot deploy unexpectedly skipped | Verify the branch is `main`, script existence, script executability, and runner permissions |

## Quick Validation Commands

```shell
python -m mkdocs build --strict
git status --short --branch
git diff --check
```

For contract validation:

```shell
cd freedomlink1-root
npm run compile
npm test
```

## Record Status

| Area | Current repository documentation |
| --- | --- |
| Workflow definitions | Documented |
| Main-branch and pull-request triggers | Documented |
| Notification secret names | Documented |
| GitHub Pages configuration | Workflow present; live deployment not independently verified |
| Internal pilot deployment | Workflow present; production deployment not verified |
| Slack/SMTP delivery | Secret names documented; live delivery not verified |

| Document field | Value |
| --- | --- |
| Classification | Operational Governance Artifact |
| Status | Repository documentation |
| Authority | FreedomLink1 Governance Framework |
