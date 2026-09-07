# Threat model

Highest severity is cross-tenant access. Assets include sources, briefs, identity/membership, secrets/share tokens, audit/usage data and availability. Actors include malicious members, anonymous viewers, hostile sites, automated abusers, compromised providers/dependencies and operators.

| Threat | Required controls / verification |
|---|---|
| IDOR/cross-tenant access | RLS everywhere, server checks, derived tenant, qualified storage; two-tenant negative role-matrix tests |
| SSRF/internal metadata | HTTPS policy, strict URL/IP parse, DNS and connected-peer checks, redirect revalidation, egress firewall and limits; IPv4/IPv6/encoding/rebinding corpus |
| Prompt injection | delimited untrusted evidence, fixed tools, no model actions, schema/citation checks, canary-secret adversarial evals |
| Share theft | 256-bit token, digest only, expiry/revoke/scope, no logs/referrers/indexing, rate limits; DB/log/revoke tests |
| XSS/files | escape/sanitize, no raw HTML, parser sandbox, type sniff/size/decompression limits, private storage, CSP; payload/polyglot tests |
| CSRF/session abuse | secure HttpOnly SameSite cookies, origin/CSRF checks, rotation/reauth; cross-origin tests |
| Privilege escalation | minimal roles, membership audit, last-owner invariant, server-only service key; role tests |
| Job races | unique idempotency, leases, atomic transitions, outbox, optimistic revision; concurrency/death tests |
| Supply chain/secrets | lockfile, reviewed updates, least workflow permissions, scans/SBOM; pinned-action and seeded-secret checks |
| Cost/DoS | IP/user/workspace quotas, bounded inputs, queue backpressure, budgets/circuit breaker; load/denial-of-wallet tests |
| Mutable public output | link pins immutable version, revoke, cache policy, manifest; mutation/replay tests |

SSRF lexical checks are insufficient. Reject non-HTTPS, credentials, fragments, internal suffixes, ambiguous IPv4 forms and special IPv4/IPv6 ranges (including mapped addresses). Convert IDNs to ASCII. A trusted resolver rejects mixed public/private answers and CNAME chains; pin the socket or verify peer, then repeat after every redirect. The egress network must not reach private/control-plane ranges.

URLs can contain secrets: persist a redacted display form. Define retention/deletion across DB, objects, analytics, providers and backups. Approve legal basis, crawl terms/robots policy, subprocessor list and provider training/retention before launch. Release blocks on RLS, secrets, SSRF, prompt boundary, CSP/cookies, sharing, restoration/deletion and incident/key-rotation exercises.
