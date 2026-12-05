# ADR-017: Product-owner acceptance of audited MVP content sources

- **Status:** Accepted
- **Decision date:** 2026-12-05
- **Decision owner:** QiraatHub product owner
- **Related:** #9, #13, #74, #93, #94; [QUL and companion-resource provenance audit](../content-governance/QUL_RESOURCE_PROVENANCE_AUDIT.md)

## Context

The repository provenance audit identified the current source datasets used or proposed for QiraatHub's Quran reader and learning experience. It recorded source identity and engineering evidence, but several licence records and intended-use permissions remain unknown or unreviewed. The product owner was asked whether the audit's source set should be treated as accepted, including the non-QUL Juz-boundary source.

## Decision

The product owner explicitly approved treating **all resources in the provenance audit** as accepted source material for QiraatHub MVP project use and authorized the team to proceed with those sources.

The approval scope is:
- Arabic Quran text (QUL resource 82).
- Saheeh International translation (QUL resource 193).
- English transliteration dataset (the audited QUL-derived export).
- English word-by-word translation (QUL resource 92), retaining its three documented missing glosses.
- Abridged Explanation of the Quran / tafsir export.
- Surah metadata (QUL resource 70).
- Surah-header SVG collection (QUL resource 592).
- Juz boundaries sourced from Quran.com Content API v4 and cross-checked against Quran411.

## Explicit boundary: owner acceptance is not legal clearance

This is a product-owner decision about the project's intended source selection and engineering direction. It is **not**:
- Independent legal advice or review.
- A licence grant from QUL, Quran.com, Quran411, any author, publisher or creator.
- Independent verification that the source terms permit public display, redistribution, reproduction, modification, offline/PWA caching, streaming or commercial use.
- Scholarly certification, canonical Quran-text approval, or translation/transliteration/tafsir accuracy approval.

No licence or rights metadata is to be changed to "verified", "approved" or equivalent solely because of this ADR. Existing `license: null`, `rightsReview.reviewStatus: "unreviewed"` and unknown Juz licence values remain as recorded until supported by appropriate evidence and review.

## Rationale

The owner has chosen a consistent source set so MVP engineering can proceed without repeatedly reopening source-selection scope. Keeping the legal, scholarly and technical evidence gates distinct avoids turning a product decision into an unsupported claim about third-party rights or content correctness.

## Consequences and safeguards

1. Continue engineering and integration work against the accepted datasets; preserve source files, provenance, hashes and notices.
2. Keep the three missing word-by-word glosses explicit; do not invent or silently fill them.
3. Continue the rights/attribution and intended-use review under #9. Before public distribution, establish the applicable terms and conditions, required notices and actual delivery restrictions. Escalate unresolved permission questions; this ADR does not waive that release gate.
4. Continue canonical reference comparison and structural/content validation under #13/ADR-015. Source acceptance does not establish equivalence or correctness.
5. Keep translation, transliteration, tafsir, SVG creator/CC notice and Juz provenance distinct in the resource register.
6. Audio/recitation providers, fonts, icons, illustrations, runtime-loaded assets, CDN resources and other assets omitted from the audit are **not** included in this approval. Inventory and decide them separately.
7. Release readiness remains governed by #74/#93/#94. A source being accepted for engineering use does not by itself make a feature or dataset release-ready.

## Alternatives considered

- **Do not proceed until every licence is independently verified:** strongest legal certainty, but blocks all integration work and treats source selection and public distribution as the same decision.
- **Treat the owner decision as blanket legal clearance:** rejected because the owner cannot grant third-party rights and the audit contains unknown licence and intended-use evidence.
- **Proceed with owner-approved source selection while retaining independent legal, scholarly and technical gates:** accepted; it supports MVP engineering while preserving honest evidence and release controls.

## Implementation status

This ADR records the product decision only. It does not modify Quran data, licence metadata, runtime exposure, feature flags, attribution UI, or CI. Those changes and their verification remain tracked by the related issues and release gates.
