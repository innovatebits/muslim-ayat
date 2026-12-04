# ADR-009: MVP-first release milestone and no developer-tools product scope

- **Status:** Accepted
- **Date:** 2026-12-05

## Context

The product roadmap had been organized into delivery phases, but the owner has created the repository's first GitHub release milestone as **MVP**, intended to deliver the basic usable product. QiraatHub's primary identity is a learning-first Quran reading and learning platform. Competitor research included Quran Foundation's developer ecosystem, but that does not mean QiraatHub should build developer-facing products.

## Decision

1. The first release milestone is **MVP**, with scope and exit criteria defined in issue #93.
2. MVP is a limited release slice drawing on release-critical foundation work, essential guest-first Quran reader capabilities and a small educator-reviewed beginner Arabic learning pathway.
3. Phase epics #65–#71 remain long-term workstreams. They are not automatically separate GitHub release milestones. Future release milestones can be created only when the product owner chooses that model.
4. QiraatHub will not develop developer-facing tools or a developer platform: no public API product, SDKs, API marketplace, developer portal, developer console, API key management, developer sample apps or third-party developer onboarding.
5. Internal consumption of third-party APIs remains permissible as an implementation detail, subject to content rights, privacy, reliability, security and cost review.
6. Specialist Qira'at remains future exploration and is not part of MVP.

## Rationale

The MVP milestone provides a concrete first-release target without requiring every capability in a phase to be complete. Keeping phases as workstreams allows a focused release slice to draw from multiple workstreams. Excluding developer tooling protects limited product and maintenance capacity for the learner-facing purpose.

## Consequences

- Issue #93 defines MVP scope, selected tickets, non-goals and release acceptance criteria.
- The existing GitHub MVP milestone should contain the selected child issues from #93; phase parent links must remain intact.
- Issue #64 and docs/PRODUCT_ROADMAP.md distinguish release milestones from phase epics.
- Do not create phase-specific milestones unless separately requested.
- Do not create developer-tools tickets from competitor parity or API ecosystem research.
- Update product scope and roadmap if this decision is superseded.

## Related

- ADR-007 — Learning-first product identity; Qira'at as future exploration.
- ADR-008 — Phase-based product roadmap and issue governance.
- Issue #64 — Master roadmap.
- Issue #93 — MVP scope and exit criteria.
- docs/PRODUCT_ROADMAP.md
