# ADR-005: Build-time central configuration; runtime flag source deferred

- Status: Proposed in the original decision register; implementation pattern is present on main, but formal acceptance/review is still required
- Related: #20, #29, #94, #95, #112

## Context

Feature flags and identity values were previously at risk of being scattered across environment reads and components. Launch constraints favor a low-cost, version-controlled configuration model and public Quran reading must not depend on Supabase or a runtime flag service.

## Proposal

Keep product identity, navigation and optional feature flags in typed, version-controlled modules such as apps/web/src/lib/site-config.ts and apps/web/src/lib/features.ts, driven by statically referenced NEXT_PUBLIC_FEATURE_* environment variables.

Core Quran reading, canonical Arabic text, Surah/Juz navigation and required legal pages are protected capabilities, not optional flags. New optional pages/capabilities should default off until their requirements, content rights, tests and release approvals are complete.

Changing a build-time flag requires a rebuild and redeploy. Flags control product availability, not authorization; server authorization and Supabase RLS remain mandatory.

## Alternatives considered

1. Runtime Supabase table: adds a Supabase dependency to public reading and requires an authenticated administration model.
2. Cloudflare KV override: avoids rebuilds but requires an authorized write path, audit history and safe fallback behavior.
3. Paid feature-flag SaaS: conflicts with the free-first launch constraint.
4. Typed build-time configuration: simple, auditable and compatible with guest-first delivery.

## Rationale

Build-time configuration is the simplest initial pattern that preserves public reader independence and avoids a new service/attack surface.

## Consequences and risks

- No instant runtime kill switch; mitigation is redeploy/rollback.
- Static env variables must be referenced directly so Next.js can inline them.
- Every flag needs a documented default, owner, capability, server-side enforcement and enabled/disabled tests.
- Resource rights/review eligibility must be enforced independently of a broad feature flag.
- A true flag does not prove provider configuration or release readiness.
- Revisit a runtime override only if redeploy latency becomes a demonstrated operational problem.

## Current implementation observation

The current main branch implements the typed build-time registry. Some optional flags currently default to true; #112 owns reconciliation with the #94 safe-default policy. This observation does not change this ADR's Proposed status.
