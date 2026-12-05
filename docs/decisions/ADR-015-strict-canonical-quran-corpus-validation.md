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
