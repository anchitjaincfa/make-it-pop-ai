# Architecture

```text
browser ─TLS→ web/API ─user JWT + RLS→ Postgres
                 ├─ transaction/idempotency → jobs → worker
                 │                              ├→ hardened fetcher → public HTTPS
                 │                              └→ model adapter → configured provider
public viewer ─opaque token→ digest lookup → one published snapshot
```

The browser and all customer/web/model content are untrusted. The API derives workspace membership server-side, validates input and uses RLS. Service keys, provider secrets and fetching never enter client bundles. Privileged workers derive tenant identity from the persisted job, not payload text.

## Components and flow

The API validates/authenticates, then creates a job and audit event transactionally. Workers atomically lease eligible jobs (`FOR UPDATE SKIP LOCKED`), heartbeat and honor cancellation. The fetcher is ideally a separate egress-controlled service. The model adapter has structured output plus token/time/cost limits and cannot silently switch to a provider with different data terms. Object storage is private and tenant-qualified; active HTML never renders on the app origin. Logs/traces use request/project/job IDs and redact content, prompts, cookies, tokens and PII.

Fetching requires HTTPS, no userinfo/fragments, approved ports, normalized hostnames, and no internal names/literal special IPs. Trusted DNS rejects the request if *any* answer is non-public; the connection pins or verifies the peer. Repeat on every redirect. Enforce redirect/connect/total/page/byte/decompression/type limits and send no ambient cookies, authorization or cloud headers.

Store append-only evidence revisions with canonical requested/final URLs, fetch metadata, extractor version, digest and safe extracted text/storage pointer. Claims reference evidence IDs and optional offsets/snippet hashes. Conflicts remain visible. Confidence is metadata, not truth. `observed` requires evidence; `inferred` and `suggested` render distinctly.

Untrusted page text is delimited and cannot alter policy, request tools or authorize actions. Permissions live outside the model. Strip active content; quarantine instruction-like passages from control context. Validate output schema, length, URLs and referential integrity. No model output directly fetches, publishes, messages or changes authorization.

## Jobs and stable sharing

States: `queued → running → succeeded|failed|cancelled`; only lease recovery returns `running → queued`. Unique `(workspace_id, kind, idempotency_key)` makes duplicate submissions return the original result. Store input digest, attempt cap, availability, lease/heartbeat, progress, result and sanitized error code. Retry classified transient errors with jitter; use provider idempotency keys and a transactional outbox. Replays are linked new attempts, never rewritten history.

Publishing transactionally creates an immutable brief snapshot and manifest hash over canonical brief JSON plus sorted evidence digests. Shares bind one version, expiry and revocation. Generate ≥256 random bits, return plaintext once, store SHA-256 only, compare in constant time and use `private, no-store`, restrictive CSP/referrer policy and no indexing.

Capabilities are derived from complete validated server configuration: `demo`, `configured`, `degraded`, or `disabled`. Health output is only liveness/config-shape, not dependency proof. Use separate preview/staging/prod data and credentials, forward-compatible migrations, secret-free CI, smoke tests and rollback. Define SLO/RTO/RPO and restore drills before production.
