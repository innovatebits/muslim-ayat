# ADR-006: Voluntary support via third-party links; no in-app payments

- Status: Proposed — requires product-owner acceptance before the page is enabled
- Related: #31, #40, #59, #71, #93

## Context

QiraatHub aims for a near-zero recurring operating cost at launch and defers subscriptions and advertising. The project may wish to explain its costs and provide a way for supporters to contribute voluntarily, without collecting payment data in the application.

## Proposal

An optional /sponsor page, controlled by the pageSponsor flag and off by default, may explain project costs and list verified third-party support links. The application itself does not collect, process or store payment details. Supporter names are displayed only with explicit permission. Empty/unverified configuration produces no payment links or supporter names.

## Alternatives considered

1. In-app payments or subscriptions, which add payment-data, provider, legal and compliance responsibilities.
2. Ads or sponsored placements, which are deferred by product scope and unsuitable for the core Quran-reading experience.
3. No support page, which avoids complexity but provides no transparent explanation of operating costs.
4. Optional third-party links, which minimize application payment handling but still require legal/provider review.

## Rationale

Third-party links are a lower-complexity proposal that keeps Quran access independent of fundraising and payment systems.

## Consequences and unresolved decisions

- The legal operator, donation provider, tax treatment, jurisdictional obligations and acceptance wording require owner and qualified professional review.
- Do not invent costs, legal status, charity/tax claims or public solicitation language.
- The privacy notice must accurately describe any linked provider.
- No payment provider, account, link, application or public solicitation is authorized by this proposal alone.
- Supersede this ADR if in-app payments or subscriptions are ever introduced.
