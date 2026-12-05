# ADR-015: Strict canonical Quran corpus validation

- Status: Accepted — validation strategy
- Decision date: 2026-12-05
- Decision owner: Product owner
- Related: #13, #9, #76, #73, #93, #94
- Specification: [Quran corpus validation standard](../QURAN_CORPUS_VALIDATION.md)

## Context

QiraatHub's Quran reader and learning experiences depend on canonical Arabic text and multiple companion resources. Existing source validation must not be limited to checking that imported files are internally well-formed: the candidate corpus could be consistently incomplete or altered. CI currently defines `bun run validate:quran-data` but the inspected workflow does not invoke it. Companion resources also require stable alignment to canonical Surah/Ayah/word identities.

The validation strategy must protect text integrity without silently normalizing or correcting Quran content. It must also keep technical integrity separate from legal rights and qualified scholarly review.

## Decision

Adopt **strict canonical validation against an independently pinned authoritative reference dataset**.

The validation scope includes:
- Arabic Quran text, all Surah/Ayah identities, ordering and counts.
- Juz, page and all other supplied structural Quran metadata.
- Every translation and transliteration included in the repository/release.
- Word-by-word data and stable word alignment where available.
- Tafsir records and their intended verse/context references.
- Audio references, provider/reciter metadata and stable Ayah alignment.

The implementation must use immutable source/version/checksum manifests and synthetic negative fixtures. It must run in CI on pull requests and pushes to main, become a required check, and be a release-gate prerequisite. Validation must be deterministic, read-only and independent of production services.

## Reference identity prerequisite

This ADR accepts the validation **strategy**, not an unverified source edition. Before canonical comparison is considered authoritative, the exact reference edition, script/transmission scope, authoritative custodian, immutable version, checksum, representation rules and qualified Quran-text reviewer approval must be recorded. The candidate corpus must never be its own oracle. Until the reference is approved, structural validation may run, but canonical equivalence remains unverified.

## Alternatives considered

1. Validate only internal schema/manifest consistency. Rejected as insufficient to detect a consistently incomplete or altered candidate corpus.
2. Compare only the Arabic text and ignore companion resources. Rejected because translations, transliterations, glosses, tafsir and audio can be attached to the wrong canonical identifiers.
3. Automatically normalize or repair text before comparison. Rejected because validation must not alter canonical Quran content or hide discrepancies.
4. Strict canonical comparison plus separate companion-resource validation. Selected.

## Rationale

Independent comparison detects both structural defects and divergence from an approved reference. Separate resource manifests preserve provenance and alignment while keeping validation reproducible. Negative fixtures demonstrate that validators reject invalid data rather than merely accepting current files.

## Consequences and safeguards

- #13 owns validator implementation, fixtures, CI integration and verification evidence.
- #9 owns rights evidence and permitted-use release decisions. Passing corpus validation does not clear rights.
- Qualified reviewers own scholarly approval; automated tests do not establish Quranic correctness.
- #76 owns editorial review and correction workflows.
- #94 owns release readiness and required evidence.
- Validation never mutates source data, rewrites Arabic, strips diacritics or silently repairs discrepancies.
- The exact reference dataset remains an explicit prerequisite and must be approved before claiming canonical comparison is complete.
- Page-accurate Mushaf mapping remains outside this ADR and is tracked separately by #12.

## Implementation status

This ADR records the approved direction only. It does not assert that the validator, CI workflow, branch protection or reference manifest has been implemented or verified. Track implementation and evidence in #13 and release readiness in #94.


## Proposed reference candidate — owner authorized for review (2026-12-05)

The product owner approved taking **Tanzil Quran Text (Uthmani, Version 1.1)** forward as the proposed independent reference candidate for technical and qualified scholarly review. This is permission to evaluate the candidate, **not final approval that it is the authoritative reference for QiraatHub**.

Primary publisher sources:
- Download and terms: https://tanzil.net/pub/download/index.php
- Version 1.1 change log: https://tanzil.net/docs/text_updates
- Download documentation: https://tanzil.net/docs/download

Publisher documentation identifies Version 1.1 as released 2021-02-12. Tanzil permits verbatim copying/distribution and use in websites/apps with clear source attribution and a link to tanzil.net; it prohibits changing the text and requires the copyright notice to be retained in copies/substantial derived files. The exact downloaded file, selected Uthmani output options, byte-level SHA-256, notice retention and intended validation use must be captured before implementation. The publisher's change log documents edition-specific character/mark changes; therefore comparison must not strip diacritics, pause marks or normalize Unicode to force equivalence.

### Approval still required
- Confirm the precise Tanzil Uthmani output variant/options and exact downloaded artifact, not merely the product name/version.
- Confirm the reference's script and riwayah/transmission scope against QiraatHub's intended canonical reading scope; do not infer a Hafs designation solely from the word “Uthmani”.
- Obtain qualified Quran-text reviewer approval for suitability as a comparison baseline and for any explicitly documented representation rules.
- Record retrieval date, source URL, SHA-256, retained publisher notice and attribution/link requirements in a versioned reference manifest.
- Complete the separate rights/use review in #9; publisher terms are evidence to review, not a legal clearance decision.

Until all approvals and the immutable manifest are recorded, Tanzil Uthmani 1.1 remains a **candidate under review**. Canonical-equivalence verification remains unverified. The candidate must not be used to silently rewrite or normalize current Quran data.


The review-only candidate acquisition record is maintained in [the Tanzil Uthmani 1.1 candidate manifest](../references/tanzil-uthmani-1.1-candidate-manifest.md). It records the publisher's selectable download controls and leaves exact artifact identity, byte checksum, qualified scope approval and rights review explicitly pending. The manifest is not an approved canonical reference.
