# ADR-003: Keep the Cloudflare Next.js adapter decision explicit

- Status: Proposed — requires technical compatibility review and owner acceptance
- Related: #64, #65, #73, #74, #105

## Context

QiraatHub uses Next.js App Router and targets Cloudflare Workers. Platform-specific APIs should not leak into shared domain/data packages. The original decision index proposed a compatibility evaluation between OpenNext and vinext before committing to a long-term adapter.

## Proposal

Keep the application close to standard Next.js APIs and isolate Cloudflare-specific behavior behind the deployment adapter. Compare OpenNext and vinext against the actual QiraatHub feature set, including App Router behavior, server actions, Supabase SSR/cookies, middleware/proxy behavior, caching, image handling, PWA/service worker, build reproducibility, local development and deployment constraints.

## Current implementation observation

The current main branch already declares OpenNext for Cloudflare in the web package and exposes Cloudflare build/preview/deploy scripts. This is evidence of the implementation choice, not evidence that the original compatibility decision was formally accepted or that all production behaviors have been verified.

## Alternatives to evaluate

1. Continue with OpenNext, documenting compatibility, limitations and operational support.
2. Evaluate vinext against a representative compatibility suite and migrate only if it demonstrates a material benefit with acceptable stability.
3. Use standard Next.js deployment elsewhere, only if Cloudflare constraints make the existing target unsuitable and the owner approves the cost/operating impact.

## Required evidence before acceptance

- Reproducible clean build and preview.
- SSR, server actions, cookies/auth refresh, route handlers and error handling.
- Cache behavior for public versus authenticated content.
- PWA/service-worker compatibility.
- Environment and secrets handling.
- CI/deployment workflow, rollback and observability.
- Free-tier quota and portability implications.
- Comparison of maintenance/stability risks.

## Consequences

Do not scatter adapter-specific imports into domain packages. Do not migrate frameworks/adapters merely because a newer option exists. Do not claim production compatibility based on package manifests alone.

## Status rule

Keep this ADR Proposed until the compatibility review is complete and the product owner accepts the resulting decision. If OpenNext is accepted, record the evidence and consequences in a new accepted/superseding record or update this proposal through the repository's ADR process.
