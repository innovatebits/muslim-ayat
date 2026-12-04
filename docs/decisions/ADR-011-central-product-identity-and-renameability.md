# ADR-011: Central product identity and renameability

- Status: Accepted
- Date: 2026-12-05
- Related issue: #95
- Parent governance issue: #20

## Context

The product name may change in the future. Using variants such as “QiraatHub”, “Qiraat Hub” and the current domain in many UI and metadata files would make a rebrand error-prone. A partial central configuration already exists, but contact domains and support copy still contain independent literals.

A product rename must also not accidentally rename the legal operator, source packages, repository, npm workspace identifiers or technical interfaces.

## Decision

1. Maintain one typed source of truth for public product identity: canonical display name, short/PWA name, optional compact name, tagline, descriptions, canonical public origin/domain, locale and metadata defaults.
2. User-facing UI, page metadata, Open Graph/Twitter metadata, PWA manifest, Apple web-app metadata, canonical URLs, sitemap and structured metadata consume that source rather than repeating literals.
3. Purpose-specific public contact addresses are centrally configured or derived from the canonical domain while preserving distinct local parts.
4. Legal operator/entity name, jurisdiction and legal obligations remain in a separate legal configuration. A product rename must not mutate legal identity.
5. Package names, workspace identifiers, npm scopes, import aliases, repository names/paths, environment-variable prefixes, database identifiers and other technical contracts are not automatically renamed. Change them only through a separately scoped migration.
6. A source audit and automated regression guard must identify new user-facing identity literals outside approved configuration, with documented exceptions for historical references, legal/source attribution and technical identifiers.
7. A rename runbook must list code changes and external dependencies such as DNS, email, OAuth redirect URLs, Cloudflare, Supabase, icons/assets, social accounts and legal review.

## Consequences

- `apps/web/src/lib/site-config.ts` is the existing implementation starting point; issue #95 audits and completes centralization rather than assuming it is already comprehensive.
- `apps/web/src/lib/legal-config.ts` and `apps/web/src/lib/support-config.ts` require review for domain literals.
- README and agent guidance must direct contributors to the central configuration.
- No product name, domain, legal identity or user-facing wording is changed as part of this decision alone.

## Alternatives considered

- Global search-and-replace on every occurrence: rejected because technical identifiers, legal names, historical references and source attribution may legitimately retain old names.
- Separate brand strings in each component: rejected because rebranding becomes error-prone and inconsistent.
- Put legal entity information inside the brand config: rejected because product identity and legal operator identity have different lifecycles and review requirements.

## Related

- ADR-005 — Build-time central configuration and feature flags.
- Issue #20 — Centralized branding and feature controls.
- Issue #95 — Brand audit and renameability implementation.
- docs/PRODUCT_ROADMAP.md
