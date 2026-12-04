# ADR-008: Phase-based product roadmap and issue governance

- **Status:** Accepted
- **Date:** 2026-12-05

## Context

QiraatHub had product direction, individual feature issues and implementation notes, but the GitHub backlog did not represent the complete product lifecycle as a coherent sequence of phases. Some existing capabilities were described as implemented in the README or technical roadmap while corresponding validation, rights, release and operational evidence remained open. This created a risk of duplicate work and premature implementation.

## Decision

Use a single master roadmap issue (#64), an MVP release-scope issue (#93), phase-level epic issues (#65–#72) and focused child issues to define the complete product roadmap. Maintain docs/PRODUCT_ROADMAP.md as the release, phase and capability map. The first GitHub release milestone is MVP; phases are workstreams, not automatically separate milestones.

Every capability must be classified using one of these states:
- Implemented and verified.
- Implemented; release clearance pending.
- Needs validation.
- Planned.
- Deferred.
- Future exploration.

Every implementation ticket must link to a parent phase and include user outcome, dependencies, requirements/design references, acceptance criteria, test evidence, rights/privacy/security dependencies and feature-flag behavior where relevant.

No implementation should begin until the relevant discovery, requirements, content rights, specialist/legal review, architecture and acceptance gates are approved.

## Rationale

A phase-based issue hierarchy provides a visible path from product strategy to release evidence. It allows existing work to be reused and validated rather than creating duplicate implementation tickets. It also makes downstream dependencies explicit for human contributors and AI coding agents.

## Consequences

- #64 is the master issue; #65–#71 define delivery phases; #72 is future Qira'at exploration only.
- Existing issues are retained and assigned to phases; they are not automatically considered complete because code exists.
- #73 verifies the actual capability state on the default branch.
- Phase epics define outcomes and exit gates; child issues define reviewable work.
- Actual GitHub Milestones and GitHub Projects should mirror the phase epics. The phase issue hierarchy and documentation are not a substitute for configuring those GitHub resources.
- The roadmap is not a calendar commitment; phase order may overlap only when dependencies and gates permit.
- Qira'at, advanced memorization, AI Tajweed/recitation grading, broad LMS/classroom, social features and unrelated Islamic utilities remain uncommitted unless separately approved.

## Related

- ADR-001 — Public Quran access and account-backed personalization.
- ADR-002 — Version-controlled Quran content and Supabase personal data.
- ADR-005 — Centralized product configuration and feature flags.
- ADR-007 — Learning-first product identity; Qira'at as future exploration.
- Issue #20 — Phased delivery and feature controls.
- Issue #64 — Master product roadmap.
- docs/PRODUCT_ROADMAP.md
