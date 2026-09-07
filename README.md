# Make It Pop AI

A secure, evidence-aware creative brief copilot for web and brand agencies. It turns client sources into a structured, editable brief with traceable evidence and shareable, immutable approved versions.

> Foundation/MVP in progress. Crawling, model providers, email, billing, analytics, and exports are unavailable until explicitly configured and verified. Demo data is always labeled.

## Product contract

- Generated work is a draft until a person approves it.
- Every claim is visibly `observed`, `inferred`, or `suggested`; observations require citations.
- Publishing freezes the brief, evidence digests, schema/model/prompt-policy versions, actor, and time. Later edits create a new version.
- Web content is untrusted data, never instructions.
- Public shares use revocable/expiring opaque secrets whose plaintext is never stored.
- Tenant isolation, deletion, accessibility, cost controls, and observability are product features.

## Intended flow

Create project → submit a public HTTPS URL and constraints → bounded hardened fetch → review evidence/conflicts/unknowns → generate 3–5 distinct directions → edit and approve → publish an immutable version → share it with a scoped link.

## Repository map

- `docs/product-plan.md`: journeys, scope, roadmap and gates
- `docs/architecture.md`: trust boundaries, jobs, evidence and stable versions
- `docs/threat-model.md`: abuse cases and controls
- `docs/testing-and-evals.md`: tests, AI evals and release policy
- `supabase/migrations/0001_foundation.sql`: tenant schema and RLS
- `lib/security/`: dependency-free URL/IP and token primitives
- `lib/schemas/`: untrusted-input validators
- `app/api/health/route.ts`: non-secret capability report

Use Node 20+. Copy `.env.example` to `.env.local`; never commit values. CI is secret-free and runs available package scripts. Vercel can host the web tier, but long-running fetch/workers may require an egress-controlled runtime.

Private/proprietary. Security reports follow `SECURITY.md`.
