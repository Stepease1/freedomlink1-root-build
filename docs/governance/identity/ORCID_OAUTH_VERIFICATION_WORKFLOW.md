# ORCID OAuth Identity Verification Workflow

| Field | Value |
| --- | --- |
| Classification | Identity Verification Specification |
| Status | Proposed — Not Implemented |
| Founder | Joshua W. Blaz, as named in repository founder/steward records |
| Founder-supplied ORCID iD | `0009-0003-3350-2250` |
| Authentication status | PENDING |
| Governance authority | None conferred by this specification |

## Purpose and Scope

This specification describes a future, user-consented OAuth flow to authenticate the founder-supplied ORCID iD for research identity purposes. It does not describe a deployed service: no ORCID client is registered, no credentials are configured, and no OAuth request or callback has been performed.

The flow is limited to authentication using the ORCID Public API and the `/authenticate` scope. It must not request permission to read or update ORCID record content. See ORCID's [authenticated iD tutorial](https://info.orcid.org/documentation/api-tutorials/api-tutorial-get-and-authenticated-orcid-id/).

An authenticated ORCID iD demonstrates control of the ORCID account that returns that identifier during the OAuth flow. It does not establish legal identity, authorship of particular works, governance authority, GPG signing authority, approval, ratification, or canonical status. The [Founder ORCID Identity Record](FOUNDER_ORCID_IDENTITY_RECORD.md) remains the place to record the identifier and any future verification evidence.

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

Generate a cryptographically random, unpredictable `state` value for each authorization attempt. Bind it to the initiating user's server-side session, expire it promptly, and accept it only once. On callback, compare the returned value in constant time before processing the authorization code. Reject missing, expired, reused, or mismatched state. ORCID documents that the `state` parameter is returned with the authorization code in its [OAuth customization guide](https://info.orcid.org/documentation/integration-guide/customizing-the-sign-in-register-screen/).

### Callback and token exchange

1. Receive the callback only at the registered backend URI.
2. Handle an ORCID denial or provider error without changing the identity record.
3. Validate `state` and the pending session before using an authorization code.
4. Exchange the code from the backend using an HTTPS `POST` to the token endpoint, with form-encoded `client_id`, `client_secret`, `grant_type=authorization_code`, `code`, and the same `redirect_uri`. Request a JSON response.
5. Parse the response safely and compare its returned `orcid` value exactly with `0009-0003-3350-2250`. A missing, malformed, or different identifier is a failed verification; do not promote status or substitute the returned identifier automatically.
6. If the exchange and identifier comparison succeed, create a minimal evidence entry without retaining the authorization code, access token, refresh token, client secret, or full token response.

Treat all provider errors, network failures, non-success HTTP responses, malformed responses, and identifier mismatches as failures. Fail closed: leave authentication status PENDING, do not create success-shaped evidence, and return a non-sensitive error to the user.

## Security and Evidence Requirements

- Keep client secrets exclusively in a trusted backend secret store. Never place secrets in MkDocs, browser code, source control, URLs, logs, or test fixtures.
- Require HTTPS for production endpoints and registered callback URIs.
- Do not log authorization codes, tokens, secrets, or full callback query strings.
- Do not persist OAuth tokens. The requested scope is authentication only; discard token material after extracting the returned iD.
- Prevent callback replay by making authorization state and codes single-use, with short state expiry.
- Do not accept caller-controlled callback destinations or redirect users to arbitrary URIs.
- Record only the evidence needed to substantiate the authentication event.

A future evidence entry should include the authenticated iD, UTC event time, environment, client identifier (not secret), requested scope, callback URI or its approved identifier, method, result, sanitized evidence reference and integrity digest, and reviewer/scope if reviewed. Do not include credentials or token-bearing responses.

## Failure Handling and Verification Tests

Before any production use, implementation tests should cover:

1. Authorization URL construction and encoding, with only the `/authenticate` scope.
2. Generation, session binding, expiry, one-time use, and mismatch rejection for `state`.
3. User denial and provider-error callbacks, with no identity status change.
4. Rejection of missing codes, malformed callbacks, and replayed callbacks.
5. Server-side token exchange using the configured environment and exact registered callback URI.
6. Handling of network errors, non-success responses, and malformed token responses.
7. Exact identifier matching and mismatch rejection.
8. Confirmation that credentials, authorization codes, and tokens are absent from logs and generated evidence.

## Implementation Boundary and Repository Fit

The proposed source paths `freedomlink1-root/src/identity/orcid/` and test path `freedomlink1-root/test/orcidOAuth.spec.ts` are not present in the current repository. The existing `freedomlink1-root/test/` files are contract tests; the backend location, runtime, and test framework for an OAuth service remain undecided. No implementation or tests are added by this specification.

The authorization-code exchange must run in a separately deployed trusted backend. MkDocs or GitHub Pages may publish this specification and the authentication status, but are not the callback service.

## Acceptance Gate

| Stage | Status |
| --- | --- |
| Founder-supplied ORCID iD | Recorded in the [identity record](FOUNDER_ORCID_IDENTITY_RECORD.md) |
| Identifier checksum | Validated |
| OAuth specification | Proposed in this document; not implemented |
| OAuth client registration | PENDING |
| Sandbox OAuth implementation and tests | PENDING |
| Production OAuth configuration | PENDING |
| Live identity authentication | PENDING |
| Evidence review | PENDING |
| Founder identity promotion | Not authorized by this specification |

Authentication may be marked verified only after a successful, user-consented production OAuth exchange returns the expected iD and the resulting evidence is reviewed and recorded. Committing this specification does not authenticate the identity or alter any governance record or canonical ledger state.
