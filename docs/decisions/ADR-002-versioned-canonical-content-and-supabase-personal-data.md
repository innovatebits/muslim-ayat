# ADR-002: Version-controlled canonical content; Supabase for personal data

- Status: Accepted as the initial architecture direction
- Decision date: Initial product architecture
- Related: #9, #10, #11, #13, #73, #103

## Context

Canonical Quran content and public reference resources need source traceability, reviewable changes and independence from account lifecycle. Personal user records require authenticated ownership and database authorization.

## Decision

Curated Quran text and public reference metadata are versioned and validated as application content. Supabase is used for authentication and user-owned data. It is not the runtime source of canonical Quran text or the public Quran reader.

## Alternatives considered

- Store canonical Quran content in user-facing database tables and fetch it through the authenticated backend.
- Store public content as versioned, validated application data and keep Supabase focused on identity and private user data.

The second option is selected for the initial architecture.

## Consequences

- Every imported dataset needs provenance, source/version and resource-specific rights metadata.
- Canonical Quran text must never be generated, silently repaired or normalized in place.
- User-owned tables require RLS, server-side authorization and ownership tests.
- Public Quran reading must remain available without Supabase.
- Offline public-content caching and private-data synchronization remain separate systems.
- Any future exception to this boundary requires an explicit superseding ADR.

## Open implementation concerns

The exact resource catalogue, rights eligibility, backup/restore procedures and free-tier capacity are tracked in #9, #11, #13 and #103.
