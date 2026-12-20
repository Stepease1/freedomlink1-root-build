# ORCID OAuth Implementation Checklist

| Field | Value |
| --- | --- |
| Classification | Technical implementation checklist |
| Status | Partial — local/test prototype implemented; live authentication and production gates pending |
| Related specification | [ORCID OAuth Identity Verification Workflow](ORCID_OAUTH_VERIFICATION_WORKFLOW.md) |
| Flow diagram | [ORCID OAuth flow](ORCID_OAUTH_FLOW.svg) |

This checklist records implementation gates, including the security review gaps that must be resolved. A local-only prototype is present in `services/orcid-auth/`; its automated tests mock ORCID and do not establish live authentication or production readiness. Checkboxes track completion evidence; documentation alone does not establish that a control operates.

## 1. Registration and Architecture

- [x] Select and implement a local-only Node.js/TypeScript prototype under `services/orcid-auth/`; it binds to loopback and rejects production configuration.
- [ ] Select and document the trusted production hosting target, callback domain, and deployment boundary.
- [ ] Register distinct ORCID Public API clients for sandbox and production, with fully specified environment-specific callback URIs.
- [ ] Assign an accountable owner for each client and its credentials.
- [ ] Store client secrets in an approved backend secret manager with least-privilege access; do not put credentials in the repository, browser, documentation, URLs, or fixtures.
- [ ] Define secret rotation, emergency revocation, access review, and incident-response procedures before production use.
- [ ] Confirm the current ORCID Public API support and requirements for PKCE. Use `S256` if supported by the selected endpoint/client flow; otherwise record the compatibility decision and compensating controls.
- [ ] Use only the `/authenticate` scope. Do not request ORCID record read or update permissions for this identity-authentication use case.

## 2. Authorization and Callback Protections

- [x] Build local sandbox authorization URLs with a standards-compliant URL/query builder and fixed ORCID endpoints.
- [x] Generate a cryptographically random `state` for each attempt and bind it in the local process to the initiating session, environment, callback URI, and expiration.
- [x] Atomically consume local state before token exchange so concurrent or replayed callbacks cannot both proceed; do not persist the authorization code. Production requires a durable shared atomic store.
- [x] Reject missing, mismatched, expired, reused, or wrong-environment state; do not accept caller-controlled callback URLs or arbitrary post-authentication redirects.
- [x] Use an HMAC-signed, expiring, HttpOnly, SameSite=Lax cookie for local sessions. A production Secure cookie and reviewed CSRF protections remain pending.
- [ ] Require HTTPS for production and exact registered callback URIs. Keep sandbox and production clients, endpoints, credentials, and callbacks isolated.
- [x] Handle user denial and provider errors without issuing success-shaped responses, evidence, or status changes.

## 3. Token Exchange and Identifier Validation

- [x] Exchange the authorization code from the local service over HTTPS to the fixed sandbox token endpoint, using the same registered `redirect_uri`.
- [x] Ensure authorization codes are submitted at most once; do not automatically retry an ambiguous token-exchange request.
- [x] Validate HTTP status, content type, response structure, scope, and required fields. Treat timeouts, provider errors, malformed responses, and missing identifiers as failures.
- [x] Compare the returned ORCID iD exactly with `0009-0003-3350-2250`; reject a mismatch and never replace the founder-supplied identifier automatically.
- [x] Discard the authorization code and all access/refresh token material after extracting the returned iD. Do not persist tokens or include them in evidence.
- [x] Return non-sensitive errors to users and fail closed: failed or incomplete flows leave authentication status PENDING.

## 4. Logging, Telemetry, and Data Retention

- [x] Keep authorization codes, tokens, client secrets, callback query strings, and token-request bodies out of local application logs and error responses; a regression test covers exchange failures.
- [ ] Configure and verify redaction for reverse-proxy/access logs, tracing, exception reporting, monitoring attributes, and any CDN/cache layer on the callback route.
- [ ] Disable request/response body capture and debug logging for OAuth routes in production.
- [x] Set local callback responses to avoid caching and unintended referrer disclosure; local state expires after ten minutes.
- [ ] Test production secrets/codes redaction across proxy, tracing, exception reporting, telemetry, and cache layers.

## 5. Identity Meaning and Evidence Promotion

- [x] Label the local outcome as account control matched and pending review; it does not assert that the account holder is Joshua W. Blaz.
- [x] Do not treat the ORCID profile name, a matching string, the supplied iD, or the OAuth result alone as proof of legal identity, authorship, governance authority, GPG authority, approval, ratification, or canonical status.
- [ ] Define the authorized reviewer/approver, their authority source, review scope, and the separate action permitted to change the identity record. If no approved promotion process is identified, leave the record PENDING.
- [x] Require evidence review before a status change. A repository commit or successful CI run alone is not authorization to promote status.
- [x] Produce a minimal sanitized candidate evidence record with the returned iD, UTC event time, environment, client identifier (not secret), scope, method, result, and content digest; reviewer/scope are required before any future promotion.
- [x] Keep candidate evidence append-only. The local service has no status-promotion action; an authorized atomic promotion store remains a production gate and status stays PENDING.
- [x] Keep any person-to-person attribution assessment separate and require its own documented evidence and authorized review.
- [x] Do not change GPG signing authority, constitutional authority records, or canonical ledger state as a result of ORCID OAuth.

## 6. Required Tests

- [x] Local authorization URL encoding, fixed sandbox endpoints, and least-privilege scope.
- [x] Local state generation, session/environment/callback binding, expiry, atomic consumption, and concurrent/replay rejection.
- [ ] PKCE behavior for the selected ORCID client flow, or a documented and reviewed compatibility decision if unavailable.
- [x] Local user denial, malformed callbacks, missing fields, wrong environment, and provider/network failure handling.
- [x] Local server-side token exchange, no automatic retry, malformed response handling, and exact identifier match/mismatch.
- [x] Local application-level secret and callback-data redaction, including exchange-failure responses and logs.
- [x] No credential or token persistence in local evidence, logs, or error output.
- [x] The local service cannot promote status; a successful OAuth response alone cannot update the record.

## 7. Release Gate

- [ ] Complete sandbox implementation and tests with sandbox-only test accounts and credentials.
- [ ] Review the security controls, log/telemetry configuration, evidence format, and failure behavior before production credentials are enabled.
- [ ] Confirm production callback registration, HTTPS, secret ownership, rotation/revocation readiness, monitoring, and incident response.
- [ ] Run a user-consented production authentication and confirm the exact founder-supplied iD is returned.
- [ ] Have the designated reviewer assess the sanitized evidence and record an explicit, scoped outcome.
- [ ] Only after the authorized evidence-review process succeeds, record `ORCID_ACCOUNT_CONTROL_VERIFIED`; keep person identity and governance authority claims separate.
