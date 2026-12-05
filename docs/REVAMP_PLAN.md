# Qiraat Hub Revamp Plan

**Status:** Historical planning draft; superseded for current product direction and sequencing by [product-scope.md](product-scope.md), [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md), and accepted ADRs. Retained for historical context.  
**Current tracking:** [#111 — Repository/codebase/documentation alignment](https://github.com/innovatebits/qiraathub-website/issues/111); [#64 — Master product roadmap](https://github.com/innovatebits/qiraathub-website/issues/64). The old #15 link pointed to a different repository and is intentionally retired.  
**Decision record:** [ADR-004 — Record material technical and product decisions as ADRs](decisions/README.md#adr-004-record-material-technical-and-product-decisions-as-adrs)

## 1. Purpose

Improve Qiraat Hub as a Quran-first reading and personal-learning product through evidence-based, incremental changes. This is a planning document, not authorization for a wholesale rewrite.

## 2. Non-negotiable product and engineering principles

1. Complete Quran reading remains available without sign-in.
2. Authentication gates account-owned personalization and cross-device synchronization only.
3. Public Quran content and reading must not depend on Supabase availability or a user session.
4. Canonical Quran text must never be generated, silently corrected, or normalized in place. Preserve source, edition, version, checksum, provenance, and rights evidence.
5. Every resource must have a resource-specific rights decision; unknown rights are not permission to redistribute, cache, or bundle.
6. Keep domain/content packages independent of hosting and vendor-specific adapters.
7. Retain the existing stack unless a documented evaluation demonstrates a concrete need to change it.
8. Keep the product Quran-first; do not turn it into a general LMS or add unrelated utilities without a separate product decision.
9. Prefer small, testable changes, accessible mobile-first reading, and low/zero-cost infrastructure where practical.

## 3. Planning approach

Before selecting a target architecture:
- Establish a verified baseline of the current default branch, CI, open issues, package boundaries, runtime dependencies, and deployment configuration.
- Reconcile the implementation with `docs/architecture.md`, `docs/product-scope.md`, `docs/IMPLEMENTATION_ROADMAP.md`, the content rights register, and existing ADRs.
- Map the principal user journeys for anonymous reading, search/listening/study, offline reading, and signed-in personalization.
- Identify friction, reliability gaps, accessibility issues, security risks, and unnecessary complexity using evidence from code, tests, and user-facing behavior.
- Present alternatives and trade-offs for material changes as Proposed ADRs. Accept them only after review.
- Update the roadmap only after decisions and dependencies are understood.

## 4. Proposed workstreams

### Workstream A — Reliability and release foundations
- Resolve and verify the reported RLS test failure.
- Audit authentication, authorization, RLS, account switching, and private-data boundaries.
- Validate Quran corpus invariants and import reproducibility.
- Complete content rights and attribution evidence.
- Establish repeatable CI and production-readiness gates.

### Workstream B — Reader experience
- Review mobile and desktop reading journeys and visual hierarchy.
- Improve typography, Arabic line height, navigation, focus behavior, themes, and responsive controls.
- Assess continuous and Mushaf-style layouts separately.
- Treat a true 604-page Mushaf renderer as a separate scoped proposal requiring verified page mappings, fonts, rights, and review.

### Workstream C — Study and discovery
- Evaluate Arabic, translation, and transliteration search with a representative quality test set.
- Review Tafsir and word-by-word presentation, provenance, attribution, and usability.
- Review audio playback, ayah alignment, reciter attribution, and rights.
- Do not add datasets or providers before rights clearance.

### Workstream D — Offline and personalization
- Verify public cache behavior independently from private account data.
- Test offline launch, cache updates, retries, account switching, and synchronization conflicts.
- Keep bookmarks, notes, and synced progress owner-scoped and protected by RLS.
- Preserve guest reading and local reader preferences without forcing account creation.

### Workstream E — Architecture and maintainability
- Review package boundaries and dependency direction.
- Keep Quran data/domain logic independent of Supabase and Cloudflare.
- Evaluate existing libraries and services before introducing new dependencies.
- Review hosting adapter decisions only with a reproducible compatibility spike and cost/operational comparison.

## 5. Suggested sequence and gates

| Stage | Focus | Exit condition |
|---|---|---|
| 0 | Baseline and documentation reconciliation | Verified current-state map, CI baseline, risks and ADR register |
| 1 | Security, data integrity, rights and reliability | Critical release blockers resolved or explicitly gated |
| 2 | UX research and reader design direction | Reviewed user journeys, design priorities and acceptance criteria |
| 3 | Reader improvements | Tested, accessible improvements delivered without guest-access regression |
| 4 | Search, study and audio | Quality criteria and resource rights satisfied |
| 5 | Offline and personal workflows | Cross-account isolation and offline behavior verified |
| 6 | Production readiness | Security, accessibility, performance, observability and deployment checks reviewed |

Stages may overlap where dependencies allow. Do not block independent usability work solely because a separate content resource is awaiting legal clearance.

## 6. ADR policy

- Record material choices before implementation, or in the same PR when a decision emerges during implementation.
- Use Proposed status while alternatives are being evaluated.
- Use Accepted only after explicit review.
- Link issues, PRs, tests, and affected documentation.
- Supersede rather than silently rewrite accepted decisions.
- Avoid ADRs for trivial reversible code-level choices.

## 7. Delivery rules

- One focused issue and feature branch per coherent change.
- Keep documentation, design-system, product behavior, and infrastructure changes reviewable.
- Run relevant unit, type, lint, browser, build, content-validation, and database/RLS checks.
- Report only checks actually run and their results.
- Do not merge to `main`, alter production secrets, or change production configuration without explicit approval.

## 8. Open questions for the discovery phase

These are intentionally not decided yet:
- Which reader journeys and usability problems should receive the highest priority?
- Is the current Mushaf-style presentation sufficient for the near term, or is page-accurate pagination a core requirement?
- Which translations, tafsir editions, reciters, and scripts are both desired and legally distributable?
- Which offline content should be available after a first visit, subject to rights and device constraints?
- What performance, accessibility, and supported-device targets should define release readiness?
- Does the current hosting adapter remain the best fit after a compatibility and cost review?

## 9. Definition of a successful revamp

A successful revamp makes Quran reading more trustworthy, usable, accessible, and reliable without adding unnecessary complexity; protects personal data; documents every material decision; and keeps the Quran accessible without mandatory sign-in.
