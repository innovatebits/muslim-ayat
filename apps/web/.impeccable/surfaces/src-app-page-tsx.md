---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/quran/page.tsx","src/app/juz/page.tsx","src/app/search/page.tsx","src/components/quran/SurahReader.tsx","src/components/audio/AyahAudioPlayer.tsx","src/components/home/HomeQuickRecitation.tsx"]
---

## Requirements

- R1 — Redesign the user-facing app shell and core reading journey while preserving current routes, public guest access, feature-flag behavior, preference persistence, search, Juz navigation, audio controls, source disclosures, and account boundaries.
- R2 — Apply one coherent Recitation Notes visual system across the app. Use the requested styles only where they clarify a task: minimal Quran typography; Bento-style discovery; spatial grouping for study/source context; tactile skeuomorphic, neomorphic, and clay-like treatment for real audio controls; a restrained glass/liquid-glass treatment on the sticky navigation; bold brutalist/maximalist type and color only in non-scripture discovery areas.
- R3 — Keep Quran text and resource facts sourced from the existing verified data; do not invent scripture, progress, audio availability, licensing, or product capabilities. Preserve readable contrast, keyboard focus, and responsive use.

## Acceptance criteria and results

- AC1 (R1, R2): Given a guest opens Qiraat Hub, when they use the home page and navigation, then they can reach the public Quran reader without signing in and see a coherent responsive app shell. Result: PASS — Playwright E2E and desktop/mobile captures.
- AC2 (R1): Given a reader browses by surah or Juz, or searches Quran text, when they select a result, then the existing routes and ayah destinations continue to work. Result: PASS — Playwright E2E for surah, Juz, and search routes.
- AC3 (R1, R3): Given a surah reader with audio enabled or unavailable, online or offline, when a reader uses reciter, speed, repeat, previous/next, or source details, then the existing controls, truthful status messages, and rights disclosures remain available and behave unchanged. Result: PASS — Playwright E2E covers recitation state, selected-ayah changes, and offline status.
- AC4 (R2, R3): Given desktop and narrow mobile viewports, when the core screens render and receive keyboard focus, then the design expresses the selected direction and requested style influences without clipped content, horizontal overflow, unreadable Quran text, or hidden focus. Result: PASS — Impeccable first-viewport checks and reviewed captures at 390×844 and 1440×900; E2E checks visible keyboard focus. Manual WCAG contrast calculation: brand/white 8.80:1, muted/page 5.06:1, accent/paper 5.19:1, muted/tint 4.69:1, light text/brand 7.26:1, and danger/white 7.29:1.

## Testing

- Setup and sanity: From `apps/web`, `bun run test:e2e` builds the app and serves the isolated Playwright test instance on port 3100. Sanity steps: open `/` and follow “Read the Quran”; open `/surah/2` and verify the reader and recitation region appear. Result: PASS — public reading works without sign-in and the player exposes its existing controls/status.
- Functional: PASS — `bun run lint`, `bun run typecheck`, `bun run test` (25 files, 113 tests), and `bun run test:e2e` (38 tests). AC1–AC3 map to E2E coverage in `e2e/home.spec.ts` and `e2e/juz.spec.ts`, including audio offline status, the selected-ayah marker, and the home quick-start state. AC4 maps to captures in `.impeccable/review/home/`, `quran-index/`, `juz/`, `reader/`, `search/`, and `settings/` at both viewports; all first-view action checks pass.
- Nonfunctional: HIGH — Playwright verifies visible keyboard focus at mobile width; the captured responsive screens were visually inspected for clipping, overflow, legibility, and focus treatment. Manual WCAG contrast ratios are listed under AC4; no automated contrast audit ran. The Impeccable detector ran once, but its supplied path for `FutureReleaseNote.tsx` was invalid, so that scan is incomplete and was not rerun. No screen-reader or physical-device touch check was available in this environment.
- Cleanup: No reusable or customer data is created; preserve the pre-existing modification to `next-env.d.ts`.

## Direction contract

THESIS: Qiraat Hub reads like a carefully printed listening edition: the Quran stays primary, while the selected ayah, recitation controls, and source notes become easy to locate. It refuses to turn sacred reading into a generic dashboard or entertainment feed.

OWN-WORLD: Use inlay white, ballpoint blue, pencil graphite, and one oxide-red active marker, with fine rules, aligned labels, and tabular figures. Apply the ten requested idioms by task, not as ten competing skins: quiet minimal scripture; Bento discovery; spatial study context; tactile audio actions; a functional translucent sticky header; and stronger type/color only in non-scripture discovery.

STORY: A first-time visitor can browse, choose a surah, read without an account, and reach recitation or source details from the same passage. Guest access stays primary; personal saves and cross-device sync remain sign-in features.

FIRST VIEWPORT: At `/`, keep Qiraat Hub navigation across the top and the existing welcome and “Read the Quran” action first. Beneath them, pair a short, data-backed surah index with a quick-start player explicitly labeled for Al-Fātiĥah; place Juz discovery, attribution, and personalization after these core tasks. Never suggest recent listening, progress, or an active session.

FORM: Recitation Notes, from the cassette J-card challenger (3 of 6); SOURCE ID `vernacular-ephemera-cassette-j-card`; seed reference: seed:b049cf1eee5d8110.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
