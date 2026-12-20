# ORCID OAuth Identity Verification Workflow

| Field | Value |
| --- | --- |
| Classification | Identity Verification Specification |
| Status | Proposed specification; local sandbox prototype implemented; no deployed or authenticated service |
| Founder | Joshua W. Blaz, as named in repository founder/steward records |
| Founder-supplied ORCID iD | `0009-0003-3350-2250` |
| Authentication status | PENDING |
| Intended successful outcome | `ORCID_ACCOUNT_CONTROL_VERIFIED` — account control only |
| Governance authority | None conferred by this specification |

## Purpose and Scope

This specification describes a user-consented OAuth flow to authenticate control of the founder-supplied ORCID iD for research identity purposes. A local-only Node.js/TypeScript prototype now exists under `services/orcid-auth/`; it is not deployed, accepts sandbox configuration only, and stores no ORCID credentials in the repository. No OAuth request or callback has been performed.

The flow is limited to authentication using the ORCID Public API and the `/authenticate` scope. It must not request permission to read or update ORCID record content. See ORCID's [authenticated iD tutorial](https://info.orcid.org/documentation/api-tutorials/api-tutorial-get-and-authenticated-orcid-id/).

An authenticated ORCID iD demonstrates control of the ORCID account that returns that identifier during the OAuth flow. The only result this flow may establish is `ORCID_ACCOUNT_CONTROL_VERIFIED`; it does not establish that the account holder is Joshua W. Blaz. Any person-to-person attribution requires separate evidence and authorized review. ORCID profile names, matching text, or OAuth success are not proof of legal identity or authorship. The flow also does not establish governance authority, GPG signing authority, approval, ratification, or canonical status. The [Founder ORCID Identity Record](FOUNDER_ORCID_IDENTITY_RECORD.md) remains the place to record the supplied identifier and any future account-control evidence.

See the proposed [implementation checklist](ORCID_OAUTH_IMPLEMENTATION_CHECKLIST.md) and [OAuth flow diagram](ORCID_OAUTH_FLOW.svg). These are implementation requirements, not evidence that a service or control currently exists.

## Proposed OAuth Flow

Use the server-side authorization-code flow. The public documentation site must not perform the authorization-code exchange or contain client credentials.

### Environments

| Environment | Authorization endpoint | Token endpoint |
| --- | --- | --- |
| Sandbox | `https://sandbox.orcid.org/oauth/authorize` | `https://sandbox.orcid.org/oauth/token` |
| Production | `https://orcid.org/oauth/authorize` | `https://orcid.org/oauth/token` |

Register separate clients and callback URIs for sandbox and production. Use sandbox credentials and test accounts during development; do not use production credentials against the sandbox or vice versa.

### Authorization request

Construct the authorization URL with a URL/query builder using these parameters:

```text
response_type=code
client_id=<REGISTERED_CLIENT_ID>
redirect_uri=<REGISTERED_CALLBACK_URI>
scope=/authenticate
state=<SESSION-BOUND_RANDOM_VALUE>
```

These are parameter names and placeholders, not active credentials or a ready-to-run URL. The callback URI must be registered with ORCID and match the configured URI. Production callbacks must use HTTPS. ORCID's [redirect URI guidance](https://info.orcid.org/ufaqs/how-do-redirect-uris-work/) recommends registering the full URI, including its path.

Generate a cryptographically random, unpredictable `state` value for each authorization attempt. Bind it to the initiating user's server-side session, expire it promptly, and accept it only once. On callback, validate the returned value against the one-time, session-bound server-side state before processing the authorization code. Reject missing, expired, reused, or mismatched state. ORCID documents that the `state` parameter is returned with the authorization code in its [OAuth customization guide](https://info.orcid.org/documentation/integration-guide/customizing-the-sign-in-register-screen/).

The ORCID [OAuth/OpenID Connect technical guide](https://github.com/ORCID/ORCID-Source/blob/master/orcid-web/ORCID_AUTH_WITH_OPENID_CONNECT.md) describes authorization-code authentication but does not document PKCE support for `/authenticate`; this absence is not proof that the endpoint does not support PKCE. The local prototype does not send PKCE parameters. Before any non-local deployment, confirm compatibility with ORCID; use `S256` if supported, or record the compatibility finding, threat assessment, and compensating controls. Do not silently omit this review.

### Callback and token exchange

1. Receive the callback only at the registered backend URI.
2. Handle an ORCID denial or provider error without changing the identity record.
3. Validate `state` and the pending session before using an authorization code. Atomically transition the attempt from pending to processing/consumed and reserve it before exchange, binding it to the session, environment, and exact callback URI. Reject concurrent callbacks and replays; never persist the authorization code.
4. Exchange the code once from the backend using an HTTPS `POST` to the token endpoint, with form-encoded `client_id`, `client_secret`, `grant_type=authorization_code`, `code`, and the same `redirect_uri`. Request a JSON response. Do not automatically retry an exchange with an ambiguous outcome.
5. Parse the response safely and compare its returned `orcid` value exactly with `0009-0003-3350-2250`. A missing, malformed, or different identifier is a failed verification; do not promote status or substitute the returned identifier automatically.
6. If the exchange and identifier comparison succeed, create sanitized candidate evidence without retaining the authorization code, access token, refresh token, client secret, or full token response. The OAuth callback must not update the public identity record or promote status.

Treat all provider errors, network failures, non-success HTTP responses, malformed responses, and identifier mismatches as failures. Fail closed: leave authentication status PENDING, do not create success-shaped evidence, and return a non-sensitive error to the user. Retain only a short-lived, sanitized attempt outcome needed to prevent replay and investigate failures.

## Security and Evidence Requirements

- Keep client secrets exclusively in a trusted backend secret store. Never place secrets in MkDocs, browser code, source control, URLs, logs, or test fixtures.
- Assign an accountable secret owner, restrict access by least privilege, define and test rotation and emergency revocation, and document incident response for suspected credential or callback exposure.
- Require HTTPS for production endpoints and registered callback URIs.
- Redact authorization codes, tokens, secrets, callback query strings, and token-request bodies from application/framework logs, reverse-proxy/access logs, tracing, exception reporting, monitoring attributes, and other telemetry. Disable request/response body capture and debug logging on OAuth routes.
- Configure callback responses and infrastructure to prevent caching and unintended referrer disclosure. Define short retention for state and sanitized attempt outcomes.
- Do not persist OAuth tokens. The requested scope is authentication only; discard token material after extracting the returned iD.
- Prevent callback replay by atomically consuming state and reserving the attempt before exchange. Bind it to the session, environment, and callback; reject concurrent requests. Do not automatically retry an ambiguous token exchange.
- Do not accept caller-controlled callback destinations or redirect users to arbitrary URIs.
- Record only the evidence needed to substantiate the authentication event.

A future evidence entry should include the returned iD, UTC event time, environment, client identifier (not secret), requested scope, callback URI or its approved identifier, method, result, sanitized evidence reference and integrity digest, and reviewer identity, authority basis, and scope. Do not include credentials or token-bearing responses.

Evidence must be append-only or equivalently integrity-protected. Define the authorized reviewer/approver, their authority source, review scope, and the separate status-promotion action before implementation. A status change must atomically record the reviewed evidence and the `ORCID_ACCOUNT_CONTROL_VERIFIED` outcome, with an auditable approver and scope. The OAuth callback must never promote status automatically. If the evidence store cannot provide an authorized, atomic, integrity-protected promotion, leave status PENDING. A repository commit, signature, or successful CI run alone is not authorization to promote status.

Any person-to-person attribution must be a distinct claim with separate evidence and review. It must not be inferred from `ORCID_ACCOUNT_CONTROL_VERIFIED`.

## Failure Handling and Verification Tests

Before any production use, implementation tests should cover:

1. Authorization URL construction and encoding, with only the `/authenticate` scope.
2. State generation and session/environment/callback binding; expiry; atomic consumption; and concurrent, replay, and mismatch rejection.
3. User denial and provider-error callbacks, with no identity status change.
4. Rejection of missing codes, malformed callbacks, concurrent/replayed callbacks, and ambiguous exchange retries.
5. Server-side token exchange using the configured environment and exact registered callback URI.
6. Handling of network errors, non-success responses, and malformed token responses.
7. Exact identifier matching and mismatch rejection.
8. Confirmation that credentials, authorization codes, and tokens are absent from application/proxy logs, tracing, telemetry, caches, error output, and generated evidence.
9. Confirmation that request/response body capture is disabled for OAuth routes and callback responses cannot be cached or leak referrers.
10. Verification of PKCE support and S256 behavior, or a reviewed compatibility decision with documented compensating controls.
11. Evidence that rotation, emergency revocation, credential ownership, and incident-response procedures are defined and tested.
12. Verification that evidence review is authorized and that evidence/status promotion is atomic, auditable, and not triggered by OAuth success or a repository commit alone.

## Implementation Boundary and Repository Fit

The local prototype under `services/orcid-auth/` uses Node.js and TypeScript, binds only to `127.0.0.1`, uses a single-process in-memory state store, and rejects production configuration. Its tests use mocked ORCID responses; no live sandbox or production authentication has occurred. It writes a candidate evidence file outside the repository with a SHA-256 content digest; the digest is not a signature, approval, or authority claim. Candidate evidence remains pending review, and the callback never changes the Founder Identity Record.

Production deployment remains unimplemented. It requires a trusted hosting target, registered HTTPS callback, isolated production configuration, durable atomic state/evidence storage, resolved PKCE compatibility, reviewed logging and secret operations, and a defined authorized status-promotion process. MkDocs or GitHub Pages may publish this specification and authentication status, but are not the callback service.

## Acceptance Gate

| Stage | Status |
| --- | --- |
| Founder-supplied ORCID iD | Recorded in the [identity record](FOUNDER_ORCID_IDENTITY_RECORD.md) |
| Identifier checksum | Validated |
| OAuth specification | Proposed in this document |
| Local sandbox prototype | Implemented; automated tests use mocked ORCID responses |
| Sandbox client registration and live callback | PENDING |
| Production OAuth service and deployment | PENDING; production mode is disabled |
| PKCE compatibility decision | PENDING |
| Live identity authentication | PENDING |
| Evidence review | PENDING |
| ORCID account-control status promotion | Not available until an authority source, reviewer, scope, and integrity-protected process are recorded |
| Person-to-person attribution | Not established by ORCID OAuth |

Only the `ORCID_ACCOUNT_CONTROL_VERIFIED` outcome may be considered after a successful, user-consented production OAuth exchange returns the expected iD and an authorized reviewer approves the integrity-protected evidence through the defined promotion process. This outcome verifies account control only; person-to-person attribution remains separate. Committing this specification does not authenticate the account or alter any governance record or canonical ledger state.
