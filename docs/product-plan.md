# Product plan

## Outcome and users

Agency teams need a fast first brief without laundering generated guesses into client facts. Strategists synthesize sources; creative directors compare and approve; designers/copywriters consume constraints and rationale; clients view a stable snapshot; admins control access, retention and spend.

## Experience

1. Intake a client name, canonical HTTPS URL, audience/goals/constraints, optional text, and authority confirmation. Preview fetch scope.
2. Capture requested/final URL, retrieval time, status, type, bytes, title, extractor version and content digest. Failures remain visible.
3. Build a profile of positioning, audience, voice, offers, proof, visual cues, conflicts and unknowns. Claims are `observed`, `inferred`, or `suggested`; observed claims cite evidence.
4. Generate 3–5 materially different directions: thesis, promise, hierarchy, voice, palette/type, layout/motion/accessibility, do/don't rules, risks and evidence-linked rationale.
5. Edit with autosave and optimistic concurrency. Publishing creates an immutable snapshot; regeneration forks a draft.
6. Share one explicit published version via an expiring/revocable token. Export includes version, citation appendix and AI disclosure.

## Scope

P0: auth; workspaces and owner/admin/editor/viewer roles; projects; audit; deletion; server authorization plus RLS; hardened single-page fetch; provenance; structured generation; validation; jobs/retry/cancel/idempotency; draft editing; approval; immutable versions; public share/revoke; accessible responsive core; truthful config/demo/error states; quotas and telemetry.

P1: comments/mentions/decisions; comparisons; restore-as-new-draft; bounded multi-page crawl; exclusions; templates; asset inventory; token JSON; notifications; search; budgets; job console; backups/restore; retention controls; PDF/Docs/Slides/Figma exports only once verified.

P2: SSO/SCIM; API/webhooks; localization; reusable design systems; regional controls; custom retention/legal hold; verified CMS/Slack integrations; opt-in aggregated benchmarks.

Non-goals initially: autonomous publishing, hidden/background unrestricted crawling, model-triggered actions, training on customer content, or claims of trademark/legal/factual clearance.

## Stable brief rules

The versioned JSON includes identifiers, status, audience, objectives, evidence-backed profile, directions, constraints, unknowns, citations, disclosures and manifest. Model output is accepted only after runtime and citation-integrity validation. Publishing freezes content and sorted evidence hashes. Shares resolve to a version ID, never `latest`. Deleted evidence is tombstoned subject to retention; referenced publications retain the minimum lawful snapshot or become unavailable. Changes always create a new draft/revision.

## Measures

North star: started projects reaching an approved evidence-backed brief in one business day. Guardrails: observed-claim citation coverage/precision; unsupported-claim and correction rates; p95 job time; per-brief cost; critical accessibility defects; share incidents; deletion SLA; cross-tenant authorization failures (target zero). Speed never justifies hidden uncertainty.

## Roadmap gates

- Foundation: accepted threat model; two-tenant RLS tests; secret-free CI; privacy/retention/provider/incident decisions recorded.
- Trustworthy slice: URL → evidence → validated/editable brief → immutable publish → revoke. Requires SSRF and prompt-injection suites, citation-quality target, accessible flow, telemetry and rollback.
- Collaboration: comments, templates, multi-page capture, budgets, initial exports. Requires concurrency/load tests and restore drill.
- Scale/integrations: SSO and verified exports/API. Each needs least-privilege scopes, replay protection, disconnect/delete behavior and an owner.

Before production decide identity stack, regions, crawl legal/robots policy, supported licenses, model data terms, moderation, retention, SLO/RTO/RPO, billing and accessibility conformance; record as ADRs.
