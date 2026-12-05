# ADR-001: Public Quran access; accounts only for personalization

- Status: Accepted
- Decision date: Initial product architecture
- Related: #10, #17, #88, #93, #94

## Context

QiraatHub's core public purpose is to make Quran reading accessible. Requiring an account before reading would add friction, make the reader depend on identity services and make public religious content unavailable during authentication or account-service outages.

## Decision

Complete Quran reading and core public reading tools are available without authentication. Sign-in is required only for account-owned personalization and cross-device synchronization, such as bookmarks, notes, synced reading progress and saved preferences.

## Alternatives considered

- Require registration before opening the Quran reader.
- Allow only a limited preview to guests.
- Keep reading public and require authentication only for account-backed features.

The third option is selected.

## Consequences

- Public routes and content delivery must work without a Supabase session.
- Authentication checks belong around personal-data actions, not around the reader shell.
- Guest preferences and locally stored state must be handled without accidental account leakage.
- Supabase outages, email delivery failures, analytics failures and optional feature flags must not block public Quran reading.
- Tests must include signed-out reading and service-unavailable scenarios.

## Invariants

The Quran reader, canonical Arabic text, Surah navigation and Juz navigation are protected capabilities. Optional personalization can be hidden without disabling them.
