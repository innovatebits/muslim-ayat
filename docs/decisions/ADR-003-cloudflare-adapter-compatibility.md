# ADR-003: Keep the Cloudflare Next.js adapter decision explicit

- Status: Accepted — owner-approved MVP adapter direction; compatibility verification remains a release gate
- Related: #64, #65, #73, #74, #105

## Context

QiraatHub uses Next.js App Router and targets Cloudflare Workers. Platform-specific APIs should not leak into shared domain/data packages. The original decision index proposed a compatibility evaluation between OpenNext and vinext before committing to a long-term adapter.

## Decision (owner-approved 2026-12-05)

Keep **OpenNext for the MVP**. Defer migration to vinext unless a representative QiraatHub compatibility spike demonstrates a clear, material advantage without unacceptable compatibility, stability, operational or migration risk. Keep application/domain code close to standard Next.js APIs and isolate Cloudflare-specific behavior behind the deployment adapter. Do not migrate solely because Cloudflare recommends vinext for new projects.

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

## Status and verification rule

The owner has accepted OpenNext as the MVP adapter direction. This acceptance records the product/architecture choice; it does **not** certify that the current build, preview, authentication, caching, PWA, security headers, quotas or production deployment have passed. Issue #105 owns the compatibility spike and live Cloudflare verification. Those tests remain mandatory release evidence. Reopen/supersede this ADR only if the spike demonstrates a clear vinext advantage or OpenNext proves unsuitable.


## Current-main implementation and Cloudflare guidance review (2026-12-05)

The current web app declares Next.js `^16.4.0` and `@opennextjs/cloudflare ^1.17.1`; `open-next.config.ts` uses `defineCloudflareConfig({})`, and Wrangler targets `.open-next/worker.js` with `nodejs_compat`, assets, self-reference and observability. This is an existing OpenNext implementation, not a completed compatibility test.

Cloudflare's current guidance recommends vinext for new Next.js-on-Workers applications, describes vinext as beta and requires a compatibility check before migrating an existing app. Cloudflare documents OpenNext as the maintenance path for existing OpenNext deployments where compatibility gaps remain. The OpenNext guide documents support for App Router, Route Handlers, RSC, SSG, SSR, ISR, Server Actions, streaming and Middleware, with Node.js Middleware not yet supported and image optimization via Cloudflare Images.

**Provisional recommendation:** retain OpenNext for the MVP unless a representative QiraatHub compatibility spike demonstrates that vinext is materially better without unacceptable compatibility, stability, operational or migration risk. Do not migrate solely because Cloudflare's recommendation for new projects has changed.

Issue #105 must still record reproducible tests for clean build/preview, App Router, RSC/streaming, Server Actions, route handlers, Supabase SSR cookies/auth callbacks, public/private cache isolation, PWA/service worker, security headers, error boundaries, Worker bindings/secrets, quotas, rollback and a comparative vinext check. Record exact versions, commands, outcomes and limitations before production go-live. The owner-approved OpenNext MVP choice does not waive these verification gates.

Official references reviewed 2026-12-05:
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/nextjs/
