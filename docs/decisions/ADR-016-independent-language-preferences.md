# ADR-016: Independent language preferences and Profile persistence

- **Status:** Accepted — product preference contract; implementation and schema verification remain pending
- **Date:** 2026-12-05
- **Decision owner:** Product owner
- **Related:** #17, #81, #84, #88, #93, #94; ADR-001, ADR-002, ADR-012

## Context

QiraatHub serves readers and learners with different language needs. Browser language, country and interface language are not reliable substitutes for a person's preferred Quran translation, transliteration or learning language. A multilingual user may use Hindi browser settings while preferring English learning explanations, an Urdu translation and Latin-script transliteration.

Existing requirements in #17, #81 and #84 describe parts of this behavior, but their precedence and persistence language must be reconciled. The application must not collapse all language choices into one `preferred_language` value or silently override a user's explicit choice.

## Decision

Model the following as independent, versioned preferences:

1. **Interface locale** — language of navigation, controls and product UI.
2. **Translation resource** — exact approved translation edition/resource ID, with language/script/edition metadata. Translation visibility is independently configurable.
3. **Transliteration resource** — exact approved transliteration edition/resource ID, including target script and convention. Transliteration visibility is independently configurable.
4. **Learning language** — language used for lessons, explanations, instructions and learning terminology.
5. **Canonical Arabic Quran text** — remains Arabic and is never changed by any locale or language preference.

The conceptual preference contract is:

- `interfaceLocale`
- `translationResourceId` and `translationVisible`
- `transliterationResourceId` and `transliterationVisible`
- `learningLanguage`
- a schema/version field for safe migration

These names describe the contract; they do not prescribe exact database column names. Inspect and reuse the existing shared schema and Profile model before implementation. Do not create a second preference table or competing local-storage system.

## Preference precedence

Resolve each preference independently. The effective precedence is:

1. Valid, explicit saved preference in the authenticated user's Profile.
2. Explicit selection made by the user in the current session (persist it to Profile when signed in).
3. Explicit guest-device preference, only when no explicit Profile value exists; on sign-in, merge guest values only into unset Profile fields.
4. Best-effort browser/device locale suggestion where that preference type can meaningfully use it.
5. A documented product default.

A saved Profile choice must not be overwritten by a later browser-language, country or device-locale change. A guest choice must not overwrite an already explicit Profile value during sign-in. Sign-out and account switching must not expose another account's private preferences. Device-local preferences must be partitioned/cleared/reconciled according to the established #17/#88 lifecycle contract.

## Locale and resource selection safeguards

- Browser language may suggest an interface locale and help identify candidate translation/learning languages; it is not an explicit user choice.
- Country/region is at most a coarse, transient suggestion signal. Never map a country to one mandatory language. India must not imply Hindi preference.
- Do not request precise geolocation, persist location history or fingerprint users for language selection.
- A translation or transliteration selection refers to an exact resource/edition, not just a language.
- Only resources with verified provenance, rights, coverage and required review may be offered or delivered (#9/#13/#81).
- Never silently combine editions or replace a user's selected translation/transliteration with another edition.
- If a saved resource is disabled, withdrawn, rights-revoked or unavailable, preserve the saved choice, explain the limitation and offer an explicit alternative. Keep canonical Arabic reading available.
- Interface locale availability is independent of translation catalogue availability. Do not advertise an interface locale or companion resource as supported until its own review/coverage requirements pass.
- Locale detection failure, missing browser settings, local-storage failure or Supabase outage must not block guest Quran reading.

## Profile and guest persistence

- Signed-in users can save these preferences in their authenticated Profile/personalization settings and retain them across sessions/devices.
- Guest users can retain the same preference contract locally on their device, using the existing versioned persistence mechanism.
- Reuse the existing Supabase Profile schema, authenticated server actions and RLS. Never trust a client-supplied owner ID.
- On sign-in, merge guest values only where the Profile has no explicit value; Profile values win conflicts. Make merge behavior deterministic and test it.
- On sign-out/account switch, prevent cross-account leakage and apply the documented device-local retention policy.
- Export and deletion of account-backed preferences are covered by #88.

## MVP boundary

#93 remains the only source of truth for the exact MVP language/resource subset. MVP may ship only the minimum interface locale(s), translation edition(s), transliteration edition(s) and learning language(s) explicitly selected there and cleared under #9/#81. This ADR does not promise all translations, all transliteration systems or broad UI localization at launch.

Core Arabic Quran reading is always guest-accessible. First-use language setup is optional, skippable and non-blocking. A reader can change language preferences later from relevant reader/Profile settings.

## Alternatives considered

1. **One global preferred-language field:** rejected because interface, translation, transliteration and learning needs can differ.
2. **Always infer language from browser or country:** rejected because locale is only a suggestion and country is not language preference.
3. **Store preferences only in local storage:** rejected because signed-in users need cross-session/device persistence.
4. **Store all preferences only in Supabase:** rejected because guests must retain choices and public reading must remain independent of Supabase.
5. **Create a new language-preferences service/table:** rejected unless an audit proves the existing Profile/shared preference contract cannot represent the requirements; it would add avoidable schema and synchronization complexity.

## Consequences

- #17 owns reader-level selection precedence, guest setup and persistence behavior.
- #84 owns interface localization, UI locale negotiation and RTL/LTR behavior.
- #81 owns exact translation/transliteration catalogue metadata, coverage and rights.
- #88 owns account preference export/deletion and personal-data lifecycle.
- #93 selects the MVP-supported language/resource subset; #94 governs readiness and enablement.
- Implementation must first audit current shared schemas, Profile migrations, reader settings, local storage and sync flows. This ADR does not claim that these implementation changes are already present.
- Automated tests must cover independent preference combinations, precedence, guest-to-account merge, account switching, stale/withdrawn resources, locale conflict and Supabase outage.

## Acceptance evidence required before implementation is considered complete

- [ ] Existing schema and persistence behavior audited with exact file references.
- [ ] Independent preference fields represented without a duplicate store.
- [ ] Profile persistence and RLS ownership verified.
- [ ] Guest local persistence and deterministic merge tested.
- [ ] Explicit Profile choices survive browser/country locale changes.
- [ ] Translation and transliteration exact resource IDs and visibility are independent.
- [ ] Learning language can differ from interface and translation languages.
- [ ] Rights/coverage eligibility blocks unapproved resources.
- [ ] Sign-out/account switching does not leak private preferences.
- [ ] Arabic guest reading remains available if all preference services fail.
- [ ] MVP subset and feature flags are reconciled with #93/#94.

## Implementation status

This ADR records the accepted product/data contract. No schema migration, UI, preference resolver or persistence implementation was changed by creating this ADR. Those changes require issue work, code review and passing tests.
