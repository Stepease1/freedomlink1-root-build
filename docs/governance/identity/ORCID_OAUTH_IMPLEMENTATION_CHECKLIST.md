# ORCID OAuth Implementation Checklist

| Field | Value |
| --- | --- |
| Classification | Technical implementation checklist |
| Status | Proposed — all implementation items pending |
| Related specification | [ORCID OAuth Identity Verification Workflow](ORCID_OAUTH_VERIFICATION_WORKFLOW.md) |
| Flow diagram | [ORCID OAuth flow](ORCID_OAUTH_FLOW.svg) |

This checklist records implementation gates, including the security review gaps that must be resolved. Checking an item requires evidence in the implementation or test record; documentation alone does not establish that a control operates.

## 1. Registration and Architecture

- [ ] Select and document a trusted backend runtime and deployment boundary. The currently suggested source paths are not present in the repository.
- [ ] Register distinct ORCID Public API clients for sandbox and production, with fully specified environment-specific callback URIs.
- [ ] Assign an accountable owner for each client and its credentials.
- [ ] Store client secrets in an approved backend secret manager with least-privilege access; do not put credentials in the repository, browser, documentation, URLs, or fixtures.
- [ ] Define secret rotation, emergency revocation, access review, and incident-response procedures before production use.
- [ ] Confirm the current ORCID Public API support and requirements for PKCE. Use `S256` if supported by the selected endpoint/client flow; otherwise record the compatibility decision and compensating controls.
- [ ] Use only the `/authenticate` scope. Do not request ORCID record read or update permissions for this identity-authentication use case.

## 2. Authorization and Callback Protections

- [ ] Build authorization URLs with a standards-compliant URL/query builder and fixed, environment-specific ORCID endpoints.
- [ ] Generate a cryptographically random `state` for each attempt and bind it server-side to the initiating session, expected environment, callback URI, and expiration.
- [ ] Atomically compare and consume state and reserve the authorization attempt/code before token exchange so concurrent or replayed callbacks cannot both proceed.
- [ ] Reject missing, mismatched, expired, reused, or wrong-environment state; do not accept caller-controlled callback URLs or arbitrary post-authentication redirects.
- [ ] Use secure session cookies and appropriate CSRF protections for the selected backend framework.
- [ ] Require HTTPS for production and exact registered callback URIs. Keep sandbox and production clients, endpoints, credentials, and callbacks isolated.
- [ ] Handle user denial and provider errors without issuing success-shaped responses, evidence, or status changes.

## 3. Token Exchange and Identifier Validation

- [ ] Exchange the authorization code only from the trusted backend over HTTPS, using the same registered `redirect_uri` and the matching environment's token endpoint.
- [ ] Ensure authorization codes are submitted at most once; do not automatically retry an ambiguous token-exchange request.
- [ ] Validate HTTP status, content type, response structure, and required fields. Treat timeouts, provider errors, malformed responses, and missing identifiers as failures.
- [ ] Compare the returned ORCID iD exactly with `0009-0003-3350-2250`; reject a mismatch and never replace the founder-supplied identifier automatically.
- [ ] Discard the authorization code and all access/refresh token material after extracting the returned iD. Do not persist tokens or include them in evidence.
- [ ] Return non-sensitive errors to users and fail closed: failed or incomplete flows leave authentication status PENDING.

## 4. Logging, Telemetry, and Data Retention

- [ ] Redact authorization codes, tokens, client secrets, callback query strings, and token-request bodies from application and framework logs.
- [ ] Configure and verify redaction for reverse-proxy/access logs, tracing, exception reporting, monitoring attributes, and any CDN/cache layer on the callback route.
- [ ] Disable request/response body capture and debug logging for OAuth routes in production.
- [ ] Set callback responses to avoid caching and unintended referrer disclosure; define short, documented retention for state and sanitized failure/result records.
- [ ] Test that secrets and codes do not appear in logs, telemetry, error responses, fixtures, caches, or generated evidence.

## 5. Identity Meaning and Evidence Promotion

- [ ] Label the result precisely as `ORCID_ACCOUNT_CONTROL_VERIFIED`; an OAuth match proves control of the account returning that iD, not that the account holder is Joshua W. Blaz.
- [ ] Do not treat the ORCID profile name, a matching string, the supplied iD, or the OAuth result alone as proof of legal identity, authorship, governance authority, GPG authority, approval, ratification, or canonical status.
- [ ] Define the authorized reviewer/approver, their authority source, review scope, and the separate action permitted to change the identity record. If no approved promotion process is identified, leave the record PENDING.
- [ ] Require evidence review before a status change. A repository commit or successful CI run alone is not authorization to promote status.
- [ ] Produce a minimal sanitized evidence record containing the returned iD, UTC event time, environment, client identifier (not secret), scope, method, result, sanitized evidence reference/digest, and reviewer/scope.
- [ ] Make evidence recording and any authorized account-control status change atomic and auditable; preserve an append-only history or equivalent integrity-protected record.
- [ ] Keep any person-to-person attribution assessment separate and require its own documented evidence and authorized review.
- [ ] Do not change GPG signing authority, constitutional authority records, or canonical ledger state as a result of ORCID OAuth.

## 6. Required Tests

- [ ] Authorization URL encoding, fixed endpoints, and least-privilege scope.
- [ ] State generation, session/environment/callback binding, expiry, atomic consumption, and concurrent/replay rejection.
- [ ] PKCE behavior for the selected ORCID client flow, or a documented and reviewed compatibility decision if unavailable.
- [ ] User denial, malformed callbacks, missing fields, wrong environment, and all provider/network failure paths.
- [ ] Server-side token exchange, no automatic retry, malformed response handling, and exact identifier match/mismatch.
- [ ] Secret and callback-data redaction across application, proxy, tracing, error reporting, telemetry, and cache layers.
- [ ] No credential or token persistence in evidence, storage, logs, fixtures, or error output.
- [ ] Evidence review and promotion authorization gates, including the rule that a successful OAuth response alone cannot update the record.

## 7. Release Gate

- [ ] Complete sandbox implementation and tests with sandbox-only test accounts and credentials.
- [ ] Review the security controls, log/telemetry configuration, evidence format, and failure behavior before production credentials are enabled.
- [ ] Confirm production callback registration, HTTPS, secret ownership, rotation/revocation readiness, monitoring, and incident response.
- [ ] Run a user-consented production authentication and confirm the exact founder-supplied iD is returned.
- [ ] Have the designated reviewer assess the sanitized evidence and record an explicit, scoped outcome.
- [ ] Only after the authorized evidence-review process succeeds, record `ORCID_ACCOUNT_CONTROL_VERIFIED`; keep person identity and governance authority claims separate.
