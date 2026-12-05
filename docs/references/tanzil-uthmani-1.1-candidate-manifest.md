# Tanzil Uthmani 1.1 reference candidate manifest

**Status:** Candidate only — not approved as the authoritative QiraatHub reference.
**Review opened:** 2026-12-05
**Owner authorization:** Product owner authorized evaluation of Tanzil Uthmani Version 1.1. This is not scholarly approval or rights clearance.
**Related:** ADR-015; `docs/QURAN_CORPUS_VALIDATION.md`; #13 (corpus integrity); #9 (resource rights); #76 (editorial review); #94 (release gates).

## Candidate identity

| Field | Current evidence / value | State |
|---|---|---|
| Publisher | Tanzil Project | Publisher documentation reviewed |
| Resource | Tanzil Quran Text — Uthmani | Candidate |
| Version | 1.1 | Publisher documents release date 2021-02-12 |
| Script description | Tanzil describes Uthmani as Unicode encoding of Medina Mushaf | Publisher description; qualified reviewer confirmation pending |
| Riwayah / transmission | Not established by the label “Uthmani” | **Must be confirmed by qualified reviewer; do not infer Hafs** |
| Official download page | https://tanzil.net/pub/download/index.php | Reviewed |
| Official format documentation | https://tanzil.net/docs/download | Reviewed |
| Text-type documentation | https://tanzil.net/docs/Quran_Text_Types | Reviewed |
| Version history | https://tanzil.net/docs/text_updates | Reviewed |
| License / terms | Tanzil states verbatim redistribution and website/app use are permitted subject to attribution, link and notice; changing text is prohibited | Separate review under #9 required |
| Retrieval date of exact artifact | — | Pending |
| Exact downloaded filename / format | — | Pending |
| Exact selected download options | — | Pending |
| Exact byte size | — | Pending |
| SHA-256 of original downloaded bytes | — | Pending |
| Immutable source artifact location | — | Pending |
| Qualified reviewer and approval record | — | Pending |
| Product-owner final reference approval | — | Pending |

## Download controls that must be recorded

The official download page exposes these controls. The actual selections must be recorded from the downloaded artifact's acquisition record; do not assume defaults:

- Text type: select **Uthmani**, not Uthmani Minimal or a Simple/Imla'ei variant, if the reviewer confirms this is the intended comparison script.
- Pause marks: selection pending.
- Sajdah signs (۩): selection pending.
- Rub-el-hizb signs (۞): selection pending.
- Tatweel below superscript alefs: selection pending.
- Sequential tanweens (me_quran font-specific): selection pending.
- Output format: selection pending.
- Terms-of-use agreement: required on the publisher download page.

These choices affect the exact bytes and/or representation. The comparison profile must be chosen only after inspecting the current QiraatHub Arabic source representation and obtaining reviewer guidance. Do not strip or insert marks to force equality.

## Acquisition and integrity procedure

1. Acquire the file only from the official Tanzil download interface: https://tanzil.net/pub/download/index.php. Do not substitute a third-party mirror.
2. Save the original downloaded bytes unchanged. Record retrieval timestamp (UTC), exact URL, filename, selected controls, output format, byte size and SHA-256.
3. Retain the complete publisher copyright/terms notice with any verbatim copy or substantial portion. The product must clearly credit Tanzil Project and link to https://tanzil.net.
4. Verify the artifact can be parsed without modifying its text. Record parsing rules separately from the source artifact; preserve every Arabic code point and mark.
5. Have a qualified Quran-text reviewer confirm script, riwayah/transmission scope, suitability for the intended canonical comparison and any representation-specific considerations.
6. Have #9 review storage, redistribution, application use, attribution and notice retention independently of technical validation.
7. Obtain explicit product-owner approval for the exact artifact and scope before marking the manifest approved or using it as a release-blocking canonical oracle.

## Current acquisition limitation

The official page and its terms/options are documented, but the interactive download form's selected values and resulting file bytes have not been acquired or independently verified in this work session. Therefore there is no exact artifact, filename, output format, checksum or reproducible manifest yet. Do not populate these fields from a third-party mirror, search snippet, or a checksum reported by another project.

## Comparison safety

- Compare candidate and QiraatHub content by stable Surah/Ayah identity, not array position.
- Do not normalize Unicode, strip diacritics, rewrite glyphs, remove pause marks, or alter source text.
- Keep a mismatch report with stable Surah/Ayah identity and code-point-level diagnostics; do not auto-correct.
- Treat a byte-level artifact checksum as proof of artifact identity, not proof of Quranic correctness.
- Structural validation, canonical comparison, scholarly approval and rights clearance are separate statuses.
- Until all approvals are recorded, canonical equivalence remains **unverified** and this candidate must not be presented as authoritative.

## Publisher notice

Retain the complete copyright/terms block supplied with the actual downloaded artifact verbatim. Do not reconstruct or abbreviate the notice from this document. The publisher's current license page is https://tanzil.net/docs/Text_License.


## Compatibility check against the current QiraatHub input (2026-12-05)

The current-main import script and corpus metadata were inspected:

- `scripts/import-qul-quran-data.ts` reads `packages/quran-data/src/data/source/uthmani-simple.json`.
- The importer records the QUL edition as **“Uthmani Simple (Ayah by Ayah, Hafs, Me-Quran), resource 82”**, with source URL https://qul.tarteel.ai/resources/quran-script/82.
- `packages/quran-data/src/data/quran.json` carries the same edition label and the QUL source checksum.
- The checked-in source export contains Arabic text examples without full Uthmani vowel/recitation marks (for example its first ayah is stored as `بسم الله الرحمن الرحيم`). This is an observed sample, not a complete scholarly characterization of the export.

**Implication:** QiraatHub's present imported text is explicitly labelled *Uthmani Simple*, while the proposed Tanzil candidate is the separate *Uthmani* text type. These are not interchangeable labels. A direct code-point comparison may report representation differences even when the underlying reading is related. Do not strip marks from Tanzil or transform the QUL corpus to force a pass.

Before implementing the comparison, a qualified reviewer must determine whether:
1. the current QUL resource 82 is the intended reading/transmission scope for the product;
2. Tanzil Uthmani 1.1 is suitable as the independent reference for that scope; and
3. a publisher-documented or reviewer-approved exact representation mapping exists, or whether a different independent reference in a matching representation is needed.

If a mapping is approved, it must be narrow, explicit, versioned, independently testable and must not modify either source artifact. If no safe mapping is approved, do not run a misleading equality test; keep canonical equivalence unverified and select a compatible reference with qualified review.
