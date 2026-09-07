# Testing and AI evaluations

CI is deterministic and secret-free; provider/browser/deploy checks use isolated staging. Block release on tenant isolation, SSRF, secret leakage, immutable-version, schema/citation, migration or critical accessibility failures.

- Unit: URL/IP, token digest/verify, validators, claim/citation rules, idempotency, transitions, redaction.
- Database: migrations; two tenants and all roles; removal/last owner; immutable versions; share expiry/revoke; concurrent job claims.
- Contract/integration: API errors/schema versions; malformed model output; health secrecy; enqueue/lease/retry/cancel; redirects/DNS; evidence links; draft conflicts; publish/delete/export.
- Browser/accessibility: intake, blocked URL, review/edit, keyboard/focus, publish/share/revoke/expire, mobile and screen-reader smoke.
- Security/resilience: auth fuzzing, XSS/malicious files, CSP/rate limits, seeded-secret logs, timeouts/429s, worker death, duplicate delivery, queue saturation and rollback.

SSRF corpus includes private/special IPv4 and IPv6, mapped addresses, decimal/octal/hex/short IPv4, userinfo, IDN/trailing dot, mixed DNS/CNAME, rebinding/peer mismatch, forbidden redirects, slow/oversized/compressed bodies and bad media types. Policy unit tests do not replace isolated egress integration.

Versioned privacy-safe AI cases cover industries, sparse/noisy/conflicting/multilingual/inaccessible pages and injection. Score schema validity (hard gate), observed-claim citation coverage and entailment, class distinction, unsupported claims (guardrail), conflict/unknown recall, canary non-disclosure (hard gate), direction diversity/constraint compliance, blinded usefulness/accessibility/harm review, latency/tokens/cost. Use deterministic checks first; human review second; evaluator models only as noisy signals. Version datasets/prompts/models and compare a pinned baseline with inspectable failures.

Prompt/model changes require eval diff and canary; schemas need compatibility fixtures; fetch changes run SSRF/egress suites; authorization changes run the full role matrix; UI changes run accessibility/browser checks. Production feedback is consented/redacted metadata by default, with correction reporting and owners/thresholds for failure, citation integrity, cost, queue age, denied tenant access and share abuse.
