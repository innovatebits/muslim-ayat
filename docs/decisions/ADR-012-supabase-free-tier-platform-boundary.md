# ADR-012: Supabase Free Tier platform boundary and operating model

- Status: Accepted
- Date: 2026-12-05
- Owner decision: Accepted by the product owner on 2026-12-05. The owner accepts Free-tier project-pause, manual-backup and no-SLA limitations for the initial public release, with the operational mitigations and launch gates in this ADR remaining mandatory.
- Governing issue: [#103 — Supabase Free Tier master architecture](https://github.com/innovatebits/qiraathub-website/issues/103)

## Context

QiraatHub uses Supabase Auth and PostgreSQL for identity and user-owned data while the public Quran reader is hosted on Cloudflare Workers/OpenNext. The product is guest-first, free-first and intended to avoid recurring costs at launch. Public Quran content is versioned in repository packages and should not depend on authentication or a database request.

The Supabase Free plan has useful capacity for an early product, including a 500 MB database, 50,000 monthly active users and 5 GB each of uncached and cached egress. It also has important operational limits: projects can pause after a week of low activity, automatic daily backups are not included, and support/availability guarantees are limited. Plan terms can change and must be rechecked at launch.

The repository already has Supabase migrations for profiles, bookmarks, reading progress, notes, sync functions and contact reports; RLS and pgTAP tests exist. The live project settings, real data volume, usage, backup configuration and restore readiness have not been verified by this ADR.

## Decision

Adopt the following proposed baseline:

1. Supabase Free is the initial target for identity and small private account-data synchronization, with the owner-accepted operational limitations and mandatory mitigations documented here.
2. Supabase Auth is the identity/token authority. QiraatHub does not store passwords, OTPs or custom auth tokens.
3. PostgreSQL stores only minimal owner-scoped data needed for approved account features (profile/preferences, bookmarks, notes, reading progress and narrowly scoped operational submissions).
4. Quran text, translations, public study content, public search indexes and audio binaries are not served from Supabase. They remain in versioned content packages and approved static/CDN delivery.
5. IndexedDB remains the local-first experience and durable offline/outbox layer. Supabase sync is incremental, authenticated, bounded and idempotent.
6. Supabase Storage, Realtime and Edge Functions are not enabled by default. Each requires a separate documented need, quota/security review and owner approval.
7. Use Supabase's JavaScript Auth/PostgREST APIs from Cloudflare Workers by default. Direct Postgres connectivity requires a tested Cloudflare-supported pooled connection design and a separate decision.
8. Enforce RLS on every user-owned table; use least-privilege grants, fixed search paths, server-side validation, idempotency, bounded queries and automated pgTAP tests.
9. Maintain encrypted off-site logical backups and a tested restore procedure because Free does not include automatic daily backups. Document project pause recovery and test that guest reading works during Supabase outage.
10. No paid upgrade, add-on, external paid backup or vendor commitment is authorized without explicit owner approval.

## Alternatives considered

- **Supabase as the complete content backend:** rejected because it makes public reading depend on database availability, increases egress and duplicates canonical public content.
- **Store all public Quran content in Postgres or Storage:** rejected because content is public, versioned and better delivered as static/edge assets; this wastes scarce database/egress/storage quotas.
- **Use Realtime for all synchronization:** rejected as unnecessary complexity and quota use for the current bookmarks/notes/progress model.
- **Use Supabase Edge Functions for every backend action:** rejected because the existing Cloudflare application layer can own application request orchestration; duplicate compute would increase complexity.
- **Upgrade to Pro immediately:** deferred. The owner has asked for a free-first launch, and the early data model is small. Revisit if uptime, backup, support or capacity requirements exceed Free-tier capabilities.
- **Use a different managed database/auth platform:** deferred; migration remains possible through provider-neutral data access boundaries and versioned SQL migrations.

## Consequences

### Positive
- Public Quran reading remains resilient and independent from authentication, database quota and project pause behavior.
- Supabase is reserved for the workloads that benefit from identity, relational constraints and RLS.
- Small private records and incremental sync are a good fit for early Free-tier capacity.
- A portable schema and repository boundary preserve a future migration path.

### Negative / accepted only after owner approval
- Free projects can pause after inactivity, interrupting sign-in and account sync.
- No automatic daily backups are included; backup and restore become an owner-operated responsibility.
- No production uptime SLA or dedicated support should be assumed.
- The owner must monitor quotas and usage manually unless an approved alerting path is implemented.
- External email delivery and other platform costs/limits are separate from Supabase Free.

### Operational requirements
- Verify live project plan, region, Auth configuration and quotas before launch.
- Maintain a documented quota ledger and review thresholds.
- Run encrypted exports on a defined schedule and complete restore drills.
- Keep synthetic data in staging/CI.
- Preserve guest reader behavior during Supabase outage, pause or quota exhaustion.
- Revisit this ADR when capacity, availability or recovery needs trigger a paid-plan/provider review.

## Related records

- [Supabase Free Tier architecture](../architecture/supabase-free-tier.md)
- [ADR index](README.md)
- [ADR-001: Public Quran access](README.md#adr-001-public-quran-access-accounts-only-for-personalization)
- [ADR-002: Version-controlled content and Supabase personal data](README.md#adr-002-version-controlled-canonical-content-supabase-for-personal-data)
- [ADR-005: Build-time flags](README.md#adr-005-build-time-central-configuration-runtime-flag-source-deferred)
- GitHub issues: #64, #65, #73, #93, #94, #103
