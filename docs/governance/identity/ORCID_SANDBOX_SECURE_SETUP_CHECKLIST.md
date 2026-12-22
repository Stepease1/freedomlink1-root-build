# FreedomLink1 ORCID Sandbox Secure Setup Checklist

## ORCID-SBX-001 | Controlled Authentication Validation

| Field | Value |
|---|---|
| Institution | FreedomLink1 |
| Founder | Joshua W. Blaz |
| Founder-supplied production ORCID iD | `0009-0003-3350-2250` |
| Classification | Technical Security Checklist |
| Status | Pending live sandbox execution |
| Environment | ORCID Sandbox |
| Service | `services/orcid-auth` |
| Reference commit | `40d4393` |
| Constitutional authority | Unchanged |
| Canonical inscription | Not performed |

This checklist is a proposed test procedure, not evidence that sandbox authentication has occurred. The current service is local-only, uses fixed sandbox endpoints, binds to `127.0.0.1`, and does not update the Founder ORCID Identity Record or promote verification status.

## 1. Repository Readiness

- [x] Confirm the repository is `Stepease1/freedomlink1-root-build` and the working branch is `governance-router-hardening`.
- [x] Verify signed reference commit `40d4393`.
- [ ] Review all uncommitted changes before staging; keep unrelated compliance and project changes out of the test commit.
- [x] Confirm the ORCID service files exist under `services/orcid-auth/`.
- [x] Install locked dependencies with `npm.cmd ci`.
- [x] Run `npm.cmd test`; 16 automated tests passed.

Validation commands:

```powershell
git status --short --branch
git verify-commit 40d4393

Push-Location services\orcid-auth
npm.cmd ci
npm.cmd test
Pop-Location
```

The 16-test result is an automated baseline using mocked ORCID responses. It is not a live authentication result.

## 2. ORCID Sandbox Registration

- [ ] Create or access an ORCID sandbox account.
- [ ] Register a sandbox OAuth application named `FreedomLink1 Identity Verification`.
- [ ] Record the sandbox client identifier privately.
- [ ] Register the exact callback URI: `http://127.0.0.1:8787/auth/orcid/callback`.
- [ ] Confirm the requested scope is `/authenticate` only.
- [ ] Confirm the application uses the service's fixed sandbox authorization and token endpoints.
- [ ] Confirm that no production credentials are used.

Registration status: **PENDING**

## 3. Credential Protection

- [ ] Store the sandbox client ID and secret outside Git in a secure local secret manager or protected process environment.
- [ ] Generate a random session-signing secret containing at least 32 bytes.
- [ ] Restrict access to the secret manager or environment configuration.
- [ ] Confirm no credential file or secret is staged or tracked by Git.
- [ ] Confirm secrets are not printed in terminal output, screenshots, documentation, chat, logs, or test fixtures.
- [ ] Confirm no production signing keys are required for this test.

Never commit ORCID client secrets, OAuth access or refresh tokens, authorization codes, session-signing secrets, or private cryptographic keys.

Credential protection status: **NOT VERIFIED**

## 4. Local Service Configuration

- [ ] Read [the ORCID service README](https://github.com/Stepease1/freedomlink1-root-build/blob/7424c35/services/orcid-auth/README.md).
- [ ] Configure the documented environment variables using a secure local mechanism:
  - `ORCID_ENVIRONMENT=sandbox`
  - `ORCID_CLIENT_ID`
  - `ORCID_CLIENT_SECRET`
  - `ORCID_SESSION_SECRET` (at least 32 bytes)
  - `ORCID_REDIRECT_URI=http://127.0.0.1:8787/auth/orcid/callback`
  - `ORCID_PORT=8787`
  - `ORCID_EVIDENCE_DIR` (absolute path outside the repository)
- [ ] Verify `ORCID_EVIDENCE_DIR` is private and outside the repository.
- [ ] Confirm the service binds only to localhost; its listening host is fixed to `127.0.0.1`, not configurable.
- [ ] Confirm the service is using its fixed sandbox endpoints; endpoints are not configured through environment variables.
- [ ] Confirm production mode is disabled; the service rejects non-sandbox configuration.

Do not invent configuration values or place secrets in repository files or command history.

## 5. Preflight Security Checks

Automated prototype checks only; these do not replace runtime or live sandbox review.

- [x] Authorization state is generated with cryptographic randomness.
- [x] State is bound to the initiating session and consumed once by the single-process store.
- [x] Automated tests reject invalid, mismatched, replayed, and concurrent replay callbacks.
- [x] Session-cookie unit test rejects an expired signed cookie; an expired-cookie HTTP callback has not been tested live.
- [x] Callback errors avoid echoing provider details or credentials.
- [x] Sensitive service responses include `Cache-Control: no-store` and `Referrer-Policy: no-referrer`.
- [x] Automated exchange-failure test checks that codes and credentials are absent from application logs and response output.
- [x] Automated evidence tests check that credentials and tokens are absent from candidate evidence.
- [ ] Review actual application, host, and any enabled telemetry logs during the live run.

Preflight result: **AUTOMATED BASELINE PASS; LIVE REVIEW PENDING**

## 6. Live Sandbox Authentication

- [ ] Start the service with `npm.cmd start` from `services/orcid-auth` after completing secure local configuration.
- [ ] Open `http://127.0.0.1:8787/auth/orcid/start`.
- [ ] Initiate ORCID sandbox authorization and authenticate using the sandbox account.
- [ ] Authorize only the requested `/authenticate` scope.
- [ ] Allow ORCID to return to the exact registered callback.
- [ ] Confirm the service processes the callback without exposing the authorization code.
- [ ] Confirm a matching sandbox ORCID iD is returned and validated.
- [ ] Confirm a sanitized candidate evidence file is created in the configured private directory.
- [ ] Confirm no credentials or tokens appear in the evidence or reviewed logs.
- [ ] Confirm the Founder Identity Record and governance state remain unchanged.

Live result: **NOT EXECUTED**

## 7. Negative Security Tests

The existing automated suite covers the prototype behaviors listed below with mocked inputs. Live/integration validation remains pending.

- [x] Missing state rejected by automated test.
- [x] Invalid state rejected by automated test.
- [x] Replayed and concurrent callbacks rejected by automated tests.
- [x] Expired session cookie rejected by unit test; HTTP callback integration remains untested.
- [x] Authorization denial handled without token exchange or evidence in automated test.
- [x] Provider-rejected or malformed token exchange rejected by automated tests.
- [x] Unexpected ORCID iD rejected by automated test without attribution to the founder.
- [x] Automated tests check credential/token absence from candidate evidence and application error output.
- [ ] Review logs and evidence from the live sandbox attempt for accidental disclosure.

Negative-test result: **AUTOMATED BASELINE PASS; LIVE REVIEW PENDING**

The in-memory state store provides single-process protection only. These tests do not establish distributed or production-grade replay protection.

## 8. Evidence Preservation

After the live run:

- [ ] Record the test date and environment.
- [ ] Record the service version and commit SHA.
- [ ] Record the sanitized authentication result and sandbox identifier.
- [ ] Record the reviewer and evidence-storage reference without including secrets.
- [ ] Preserve failed-test findings and sanitized logs as appropriate.
- [ ] Update the [ORCID Sandbox Authentication Test Report](ORCID_SANDBOX_AUTHENTICATION_TEST_REPORT.md) only with results supported by the real run.

Evidence destination: private evidence directory outside the repository; sanitized summary in `ORCID_SANDBOX_AUTHENTICATION_TEST_REPORT.md`.

Evidence classification: **Technical Validation**

## 9. Governance Boundary

Sandbox authentication can demonstrate control of the sandbox ORCID account that completed OAuth. It does not establish:

- Ownership or control of the production ORCID account.
- Joshua W. Blaz's personal or legal identity.
- Authorship, constitutional authority, or governance permissions.
- GPG signing authority or approval of constitutional records.
- Canonical inscription.

| Governance item | Status |
|---|---|
| Founder Identity Record | PENDING AUTHENTICATION |
| Governance authority | UNCHANGED |
| Canonical inscription | NOT PERFORMED |

## 10. Completion Gate

ORCID-SBX-001 may be marked complete only when:

- [ ] User-consented sandbox authorization succeeds.
- [ ] Callback validation succeeds and the expected sandbox identifier is returned.
- [ ] Replay protection is demonstrated for the single-process service.
- [ ] Negative security tests pass, with runtime/live scope clearly documented.
- [ ] Sanitized evidence is preserved securely and contains no credentials.
- [ ] Logs are reviewed for sensitive information.
- [ ] An independent reviewer records the review outcome.

| Completion field | Status |
|---|---|
| Final result | NOT EXECUTED |
| Reviewer | PENDING |
| Verification date | PENDING |

## Constitutional Notice

This checklist establishes technical test readiness only. It does not authenticate the production founder identity or establish governance authority. Separate identity verification and governance procedures remain required.

**VERITAS • SECURITAS • AEQUITAS**
Truth • Security • Equity
