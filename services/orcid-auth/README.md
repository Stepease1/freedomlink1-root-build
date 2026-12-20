# ORCID Authentication Service

This is an isolated Node.js/TypeScript service for local ORCID sandbox testing. It is not production-ready and refuses production configuration. It binds only to `127.0.0.1`, uses the fixed ORCID sandbox endpoints, and writes candidate evidence outside the repository. It does not update the Founder ORCID Identity Record or promote verification status.

## Prerequisites

- Register an ORCID Public API sandbox client with this callback URI:
  `http://127.0.0.1:8787/auth/orcid/callback`
- Configure `ORCID_CLIENT_ID`, `ORCID_CLIENT_SECRET`, and `ORCID_SESSION_SECRET` in the local process environment using a secure secret manager. The session secret must contain at least 32 bytes.
- Set `ORCID_REDIRECT_URI` to the registered callback URI, `ORCID_PORT` to `8787`, and `ORCID_EVIDENCE_DIR` to an absolute directory outside this repository with access controls appropriate for identity evidence.
- Do not use production credentials or paste secrets into source files, command history, chat, logs, or test fixtures.

The current official ORCID documentation reviewed for this service describes the authorization-code flow but does not document PKCE for `/authenticate`. PKCE compatibility remains a production release gate; this local prototype does not send PKCE parameters.

## Local credential lifecycle

The service reads credentials when it starts; changing them requires stopping and restarting the process. Keep sandbox credentials in a secure local secret manager, separate from production credentials. If a sandbox credential is exposed, stop the service and follow ORCID's current client-management process to rotate or revoke it; verify the old credential is no longer usable before resuming. Production rotation and incident-response operations are not implemented by this local prototype.

## Run

From this directory, install the locked development dependencies, run the tests, build, and start the local service:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd start
```

Open `http://127.0.0.1:8787/auth/orcid/start` in a browser to begin a sandbox flow. The callback creates a sanitized `ORCID_ACCOUNT_MATCHED_PENDING_REVIEW` evidence file with a SHA-256 digest. It does not store tokens or change any governance or identity record.

The service uses an in-memory, single-process state store for local testing. It must not be exposed publicly, run behind multiple workers, or used for production authentication. A production deployment requires a separately reviewed persistent atomic state/evidence store, an authorized promotion process, PKCE compatibility disposition, HTTPS callback registration, and operational secret/logging controls.
