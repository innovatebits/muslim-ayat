# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adults and children across different Quran-reading starting points, for a global audience. The primary learning journey serves people who do not yet recognize Arabic letters, people who know letters but struggle with connected text, developing readers, and people seeking meaning support. Experienced readers can bypass learning and open the Quran reader directly. Do not assume every beginner is a child.

## Product Purpose

QiraatHub is a learning-first Quran reading and learning platform. It helps people progress from Arabic-script foundations toward reading the Quran with confidence and understanding, while keeping the public Quran reader directly accessible to everyone. Learning is optional, progressive, skippable and changeable; the product is not a general Islamic utility bundle, a broad LMS, or an AI recitation-grading product.

## Positioning

Qiraat Hub's intended distinction is independently versioned Quran content, separate from user accounts, supported by hosting-independent business logic. Paid infrastructure is added only when actual usage makes it necessary.

## Operating Context

The first platform is an installable PWA for desktop and mobile browsers, with offline use as a goal. Users prioritize recurring daily Quran study through reading, listening, and study resources. Offline usage contexts have not been established.

## Capabilities and Constraints

- The current web/PWA includes public Quran reading, search, audio and study routes, plus authenticated account features and offline support. Reading remains available without signing in.
- Quran text must remain independent of accounts and hosting. Keep canonical content versioned in the content package, not in user-editable tables.
- Do not publish Quran text until its source, edition, licence, and integrity checksum have been reviewed. The expected corpus is 114 surahs and 6,236 ayahs. Never substitute AI-generated or placeholder scripture for verified text.
- The service worker may cache public assets and approved Quran content, but must not cache private authenticated responses in a shared public cache.
- Supabase is intended for authentication and personal data such as bookmarks, notes, profiles, and reading progress. Keep secret/service-role credentials out of browser code and public environment variables.
- Quran reading, browsing, search, listening, and public study content must never require authentication; sign-in is reserved for personal data and cross-device sync. Guest device-only reader settings remain usable, while personal saves and preference sync require an authenticated user and owner-scoped RLS. Future web, PWA, Android, and iOS clients must preserve this same access boundary.
- The current stack is a Bun workspace with a Next.js and TypeScript web app, Supabase backend, and Cloudflare Workers hosting through OpenNext. Keep application logic independent of the hosting provider.
- Additional translations, reciters, personalized learning plans, and personal reading history remain follow-up work. When introduced, personal history and learning plans must require an authenticated user and owner-scoped RLS; do not imply these features are available until implemented and reviewed. Attribute licensed content correctly.
- The initial infrastructure budget target is ₹0. Treat free tiers as constrained launch infrastructure, and add paid services only when actual usage requires them.

## Brand Commitments

The product name is Qiraat Hub. Its stated promise is “Read · Listen · Understand · Learn the Quran.” The intended audience is global. No additional binding voice, logo, or brand-asset requirements have been established.

## Evidence on Hand

The repository contains the product architecture and scope in `README.md`, Quran datasets and source metadata in `packages/quran-data`, the guest-first landing page in `apps/web/src/app/page.tsx`, and the reader's source-integrity notice in `apps/web/src/app/quran/page.tsx`. Do not fabricate testimonials, usage metrics, or claims that resources with unknown rights are cleared for redistribution.

## Product Principles

- Protect Quran integrity: verified source and provenance precede publication; do not generate or approximate scripture.
- Keep canonical content independent from user accounts and infrastructure providers.
- Make dependable offline access a foundational product goal while protecting private user data.
- Start with cost-conscious infrastructure and scale spending in response to demonstrated usage.
- Be explicit about what is implemented versus planned; do not present roadmap features as available.