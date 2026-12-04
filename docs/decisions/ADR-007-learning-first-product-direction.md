# ADR-007: Learning-first product identity; Qira'at as future exploration

- **Status:** Accepted
- **Date:** 2026-12-05

## Context

QiraatHub's product scope previously described Quran reading, translation/study, beginner Arabic learning, memorization and Qira'at without a sufficiently explicit priority. This made it possible for the roadmap to expand into a broad Quran utility suite or specialist recitation product before the beginner learner journey was validated.

## Decision

QiraatHub's primary identity is a **Quran reading and learning platform**. Its central learning direction is to help learners progress from Arabic-script foundations toward reading the Quran with confidence and understanding. The Quran reader remains directly accessible to experienced readers. Learning onboarding is optional and skippable.

**Qira'at is an exploratory future specialist module**, not a core launch pillar or dependency for the beginner pathway.

## Alternatives considered

1. A general all-in-one Quran platform giving equal priority to reading, study, memorization and utilities.
2. A recitation/Qira'at-first product.
3. A learning-first product with specialist Qira'at exploration deferred.

Option 3 is selected to establish a clear primary user outcome and protect launch focus.

## Rationale

The product should address the barrier faced by people who do not yet read Arabic while remaining useful as a Quran reader. A focused learning journey creates a clearer product purpose than attempting to match every capability across established platforms. Specialist Qira'at requires distinct subject-matter expertise, terminology, provenance and review and should not dilute the first learning release.

## Consequences

- Prioritize learner research, educator-reviewed curriculum, beginner progression, guided practice and guest access.
- Evaluate memorization as a later extension; do not treat Hifz/SM-2 as an MVP commitment.
- Recitation/audio may support reading practice but must not be described as Qira'at instruction or automated Tajweed assessment.
- A future Qira'at module requires separate discovery and an explicit product decision.
- Optional features remain independently controllable under ADR-005 and issue #20.

## Safeguards

- Quran reading remains available without sign-in.
- Onboarding never blocks the reader.
- Canonical Arabic Quran text remains unmodified.
- Learning content requires qualified review and resource-specific rights evidence.

## Related work

- Product scope: `docs/product-scope.md`
- Roadmap: `docs/IMPLEMENTATION_ROADMAP.md`
- Competitor gap analysis: `docs/COMPETITOR_GAP_ANALYSIS.md`
- Issues: #9, #12, #13, #14, #17, #18, #19, #20, #35
