# Supabase Free Tier Architecture and Operating Model

- Status: Accepted architecture baseline; Free-tier pause/manual-backup/no-SLA risks accepted by the product owner on 2026-12-05. Operational readiness gates remain open.
- Last reviewed: 2026-12-05
- Governing issue: [#103 — Supabase Free Tier master architecture](https://github.com/innovatebits/qiraathub-website/issues/103)
- Related decisions: [ADR-001](../decisions/README.md#adr-001-public-quran-access-accounts-only-for-personalization), [ADR-002](../decisions/README.md#adr-002-version-controlled-canonical-content-supabase-for-personal-data), [ADR-005](../decisions/README.md#adr-005-build-time-central-configuration-runtime-flag-source-deferred), [ADR-012](../decisions/ADR-012-supabase-free-tier-platform-boundary.md)

> This document describes the intended platform boundary and an initial code audit. It does not prove the deployed Supabase project is configured identically, that production quotas are unused, or that backup/restore and recovery have been exercised. Verify dashboard configuration and operational evidence before launch.

## 1. Executive decision

Use Supabase Free as QiraatHub's **identity and private account-data service**, not as the public Quran content platform.

- **Cloudflare Workers + OpenNext** deliver the web application and public content.
- **Version-controlled Quran data packages** remain the canonical source for Quran text and approved companion datasets.
- **IndexedDB** supports device-local preferences, offline reading state and a durable sync outbox.
- **Supabase Auth + PostgreSQL** support authentication and small, account-owned records that a signed-in user explicitly chooses to synchronize.
- **Supabase Storage, Realtime and Edge Functions are not part of the default architecture.** Add one only after a concrete requirement, quota impact, security review and owner approval.
- Keep a provider-neutral repository boundary around private-data operations so the app can move data or providers without rewriting reader/domain features.

The public Quran reader must remain usable when the visitor is anonymous, Supabase is unavailable or paused, email delivery fails, a quota is reached, or optional account features are disabled.

## 2. Responsibility and data-flow map

| Capability | Primary system | Supabase responsibility | Required fallback |
|---|---|---|---|
| Quran Arabic, Surah/Ayah identity, translations and reviewed study resources | `packages/quran-data`, generated assets and Cloudflare delivery | None for normal reader requests | Build artifacts and PWA cache |
| Public routes, SEO, reader shell and static files | Next.js/OpenNext on Cloudflare Workers | None | Cloudflare deployment/cache behavior |
| Public search | Build-generated indexes and client-side search | None for ordinary search | Local index |
| Audio | Rights-approved external audio origin/CDN | None by default | Graceful unavailable state |
| Identity and authentication | Supabase Auth | Credential lifecycle, identity and tokens | Guest reading; account actions explain temporary unavailability |
| Profile and reader preferences | IndexedDB locally; Supabase Postgres for approved cross-device sync | Small owner-scoped profile row | Device-local preferences |
| Bookmarks, notes and reading progress | IndexedDB first; Supabase Postgres for signed-in sync | Incremental sync only | Durable local outbox and local reading |
| Contact/report submissions | Existing server action and narrowly granted Postgres RPC | Store submissions and apply database-side limits | Honest submission error; never block reading |
| Database backups | Owner-controlled encrypted export destination | Source database only on Free | Tested restore from independent export |

### Request flow

1. A visitor loads the reader from Cloudflare.
2. The app loads public Quran content from its versioned package/build assets and local cache.
3. No Supabase session is required to read, search public content or navigate public routes.
4. Guest preferences and optional local bookmarks remain on the device.
5. If the visitor signs in, Supabase Auth establishes the identity.
6. Private sync operations send only bounded deltas for that authenticated user. The server derives identity from the verified session; the client-supplied owner identifier is never trusted.
7. If sync fails, the local outbox remains durable and retryable. Do not discard local work or present a false “synced” state.

## 3. Repository audit snapshot

The following observations were made against the repository default branch on 2026-12-05. They are source-code observations, not a live audit of the Supabase dashboard.

### Existing integration

- Supabase client factories are under `apps/web/src/lib/supabase/` (`client.ts`, `server.ts`, `env.ts`, `require-user.ts`).
- Required web configuration currently consists of `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_APP_URL`.
- `supabase/config.toml` configures local Supabase API, PostgreSQL 15, Studio and email auth. It does not declare a project URL or production credentials.
- Migrations and pgTAP tests are versioned under `supabase/migrations` and `supabase/tests`.
- No Supabase Storage bucket, Realtime publication or Supabase Edge Function is declared in the inspected local config/migration inventory. This should be rechecked as the repository evolves.

### Current table inventory from migrations

| Table | Purpose | Data classification | Current shape / risk to monitor |
|---|---|---|---|
| `profiles` | Preferred language and reader preferences | Personal | One row per account; bounded JSON preference object. Keep schema allowlist and size small. |
| `bookmarks` | User's saved ayah references | Personal | Unique user + Surah + ayah; sync timestamp/operation ID and soft-delete marker. |
| `reading_progress` | Last reading position | Personal | One row per user; update-in-place, not an event history. |
| `user_notes` | Private notes attached to ayahs | Sensitive personal content | Note text is capped at 10,000 chars; sync metadata and soft-delete marker. Avoid logs and analytics. |
| `contact_reports` | User-submitted content/bug reports | Potentially personal | Publicly submitted through a narrow RPC; message capped at 4,000 chars. Requires an explicit retention and operator-access policy. |

All four personal tables have RLS enabled in the initial migration, and policies compare ownership with `auth.uid()`. The sync RPCs also check that the supplied owner equals `auth.uid()`. These are good foundations, but acceptance requires reviewing every migration, grant, function owner/search_path, RLS policy and pgTAP test after every schema change.

### Initial risks and follow-up audit points

- `contact_reports` is an unbounded operational table today. Define retention, deletion/export expectations, operator access and a cleanup approach before sustained public use.
- Contact report flood caps include count queries over recent rows. Reassess index selectivity and write amplification as volume grows; test the public RPC under abuse scenarios.
- Sync tombstones need a defined retention/compaction rule. Do not delete tombstones before all supported clients can converge, or deleted bookmarks/notes may reappear.
- The schema's note limit, allowed reader-preference values, maximum API row count and sync batch limits must be consistently enforced in both database and application code.
- Verify generated database types are reproducibly derived from migrations and are checked in CI.
- The existing schema is small, but actual row counts, indexes, database size, query latency and egress are unknown until measured in the deployed project.



### Detailed source audit addendum (2026-12-05)

A follow-up review inspected all eight migrations currently present, all three pgTAP suites, the browser/server Supabase client wrappers, and the IndexedDB repository/sync adapter.

**Authorization and function review**

- `profiles`, `bookmarks`, `reading_progress` and `user_notes` have RLS enabled and owner-scoped policies. Explicit authenticated CRUD grants are present and anon table privileges are revoked.
- `sync_bookmark`, `sync_note` and `sync_reading_progress` are invoker-rights functions (they do not declare `SECURITY DEFINER`), set an empty search path, reject a null/mismatched `auth.uid()`, revoke execute from PUBLIC/anon and grant execute to authenticated.
- `delete_my_account` is SECURITY DEFINER with an empty search path, requires a non-null caller and deletes only the row matching `auth.uid()`; the known personal tables cascade through foreign keys. Its execute grant is restricted to authenticated.
- `submit_contact_report` is SECURITY DEFINER with an empty search path; direct table access is revoked and public execute is limited to the intended RPC. Its supplied client hash and count-then-insert limit are not robust rate-limiting boundaries. See #92.
- Existing pgTAP source covers RLS owner isolation, anon denial, sync owner mismatch/version ordering, contact input constraints and account deletion. These tests were inspected but not executed during this review.

**Confirmed sync and lifecycle risks**

- `pullRemoteChanges()` caps remote bookmarks and notes at 1,000 rows and does not paginate. This can leave local synchronized state incomplete for larger accounts.
- Conflict ordering trusts client-provided timestamps; a future-skewed device clock can dominate later updates. A trusted/validated versioning strategy needs design and compatibility tests.
- Tombstone retention/compaction, stale-device watermarks and rebootstrap/recovery semantics are not defined.
- The owner outbox is read and processed without an explicit bounded page/batch contract; multi-tab/concurrent sync coordination also needs verification.
- The merge routine applies remote rows but does not define a full remote-absence reconciliation policy. Do not infer remote absence means deletion without an approved protocol.
- The profile reader-preferences database CHECK constraint has a strict allowlist. Any newly supported translation/font/layout value must update validation, migrations and generated database types together.

Detailed mechanics and test requirements are tracked in #11. Account export and personal-data completeness implications are tracked in #88. Contact-report rate limiting, trusted identity derivation and retention/operator controls are tracked in #92 and #65/#91.

**Evidence boundary:** this was a source-level review of the default branch. No local database reset, pgTAP/Vitest test run, production dashboard inspection, live Turnstile configuration check, quota measurement, query-plan inspection, backup export or restore drill was performed. Do not mark those criteria complete.

## 4. Free plan budget and operating constraints

The following is a snapshot of Supabase's published Free plan documentation reviewed on 2026-12-05. Supabase can change plan terms; re-check before launch and quarterly. Quotas may be organization-wide or project-specific—do not multiply organization quotas by project count.

| Resource | Published Free allowance | QiraatHub design response |
|---|---:|---|
| Monthly active users | 50,000 | Do not create anonymous Auth users for public reading. Track Auth MAU separately from public traffic. |
| PostgreSQL database size | 500 MB per project | Keep only compact private data; inspect table/index growth and reserve headroom. |
| Provisioned database disk | 2 GB on Free; fixed size, no autoscaling | Track disk usage separately from the 500 MB database-size quota; include WAL and system usage in monitoring. Treat 85% as an internal action threshold and investigate before the platform's 95% read-only safeguard. |
| Uncached egress | 5 GB per organization/month | Do not send Quran content or large payloads through Supabase. Paginate and select only required columns. |
| Cached egress | 5 GB per organization/month | Do not depend on Supabase Storage/CDN for public corpus delivery. |
| File storage | 1 GB | Default to zero use; no Quran/audio uploads. |
| Active Free projects | 2 across organizations where the user is owner/admin | Local Supabase for development; carefully decide whether a second cloud project is needed for staging. |
| Project inactivity | May pause after one week of low activity | Accept as a Free-tier availability risk; document resume and guest fallback. |
| Automatic daily backups | Not included | Run encrypted logical exports and prove restore to non-production. |
| Logs | Free retention is limited; confirm current dashboard policy | Logs are operational hints, not durable audit records. Never log secrets or note content. |

Official references:
- [Supabase pricing](https://supabase.com/pricing)
- [Billing and plan limits](https://supabase.com/docs/guides/platform/billing-on-supabase)
- [Egress quotas and calculation](https://supabase.com/docs/guides/platform/manage-your-usage/egress)
- [Free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Database backups](https://supabase.com/docs/guides/platform/backups)
- [Cloudflare Workers + Supabase integration](https://developers.cloudflare.com/workers/databases/third-party-integrations/supabase/)

### Free disk/WAL safeguard (separate from the database-size quota)

Supabase's current database-size documentation states that Free projects have a fixed 2 GB disk that does not autoscale. At 95% disk utilization, Supabase may put the database into read-only mode; if the disk becomes full, Postgres can shut down. The 500 MB database-size quota is a separate billing/fair-use measurement and does not itself trigger the disk read-only safeguard. WAL and system usage consume provisioned disk in addition to table/index data, so a small logical database can still face disk pressure during large writes, deletes, index builds or retained WAL.

Operational requirements:
- Monitor provisioned disk usage and WAL separately from the 500 MB database-size quota.
- Keep an internal warning/action threshold materially below 95%; the proposed 70% warning / 85% action thresholds should apply to disk too, subject to measured baseline.
- Avoid large one-shot deletes/imports/index builds; batch write-heavy maintenance and inspect replication slots/WAL retention where relevant.
- Define a recovery procedure for read-only mode/disk exhaustion and test it only in non-production.
- Do not describe 500 MB as the total disk capacity or assume the 95% safeguard is a guaranteed protection.

Source: [Supabase — Understanding Database and Disk Size](https://supabase.com/docs/guides/platform/database-size) (reviewed 2026-12-05).

### Internal alert thresholds

These are proposed internal guardrails, not Supabase plan limits. Start with a warning at 70% and an action threshold at 85% of each applicable quota, then tune from measured traffic.

- Database size: alert on total database and largest tables/indexes; retain migration headroom.
- Egress: measure API response bytes and identify expensive endpoints; keep Quran data off Supabase.
- Storage: alert on any unexpected bucket/object growth; no default upload feature.
- MAU: track authentication MAU, not anonymous page views as Auth users.
- Realtime and Edge Functions: baseline target is zero. Any adoption requires a separate ADR and quota model.
- Connections: use Supabase's supported HTTP APIs from Workers by default. If a direct PostgreSQL driver is introduced, use an appropriate pooled/Cloudflare-supported connection approach and test burst concurrency; do not open a direct connection per request.
- Logs: retain only what the current plan supports; export essential operational events without credentials or personal note content.

## 5. Database, API and sync rules

### Database design

- Use Supabase Auth UUID as the owner identity.
- Every user-owned table must have explicit ownership and RLS. Test anon, user A, user B and privileged server contexts.
- Keep database functions narrowly scoped. Use a fixed `search_path`, explicit grants/revokes, authorization checks and pgTAP tests.
- Use migrations as the schema source of truth. No manual production-only schema changes.
- Add indexes only for demonstrated query patterns; review query plans and index size.
- Bound all reads and writes: pagination, maximum page sizes, note length, sync batch size and request body size.
- Do not store Quran text, translations, audio binaries, public content indexes or analytics event streams in Postgres.
- Avoid storing duplicated full snapshots of local data or unbounded activity logs.

### Sync behavior

- IndexedDB is the local-first source for immediate device interactions.
- Sync only when authenticated and online.
- Use stable operation IDs, idempotent upserts, bounded batches, cursors and deterministic conflict resolution.
- Debounce reading-progress writes; never write on every scroll event.
- Retain tombstones until all supported sync clients can safely converge; define compaction and stale-client policy.
- Do not poll while offline and do not introduce Realtime just to make sync appear instant.
- A failed request must not clear the outbox. Show pending/failed sync state and retry with bounded backoff.
- On account switch/sign-out, isolate local records by owner and never display the previous account's data to the next user.

### Egress and query discipline

- No full Quran payload from Postgres or Supabase Storage.
- Do not fetch an entire personal table when a small delta is sufficient.
- Avoid N+1 requests, repeated profile fetches and unbounded server-rendered queries.
- Select only required columns; paginate list endpoints.
- Cache public immutable assets at Cloudflare; never shared-cache authenticated data.
- Monitor response sizes and request frequency in staging before launch.

## 6. Environment and deployment topology

| Environment | Recommended approach | Data rule |
|---|---|---|
| Local development | Supabase CLI + Docker; migrations and pgTAP locally | Synthetic fixtures only |
| Pull request / CI | Start local Supabase or run supported local database tests | Never use production data |
| Staging | Prefer local/ephemeral test stack initially; use second Free cloud project only if available and justified | Synthetic test accounts and data |
| Production | One dedicated Supabase project, separate from developer environments | Real user data; least-privilege access |

The Free plan currently allows two active projects across organizations where the account is an owner/admin. Do not create cloud projects for every preview. Preview deployments must never point at production for destructive tests.

### Cloudflare Workers integration

- Continue using the Supabase JavaScript client for Auth and PostgREST unless a measured requirement justifies direct database connectivity.
- Avoid process-lifetime assumptions and unbounded client/pool creation in Worker request paths.
- If direct Postgres connectivity is required, evaluate Cloudflare Hyperdrive and Supabase's supported pooler/connection modes with a proof-of-concept; do not improvise a direct TCP connection from each request.
- Keep Supabase client creation in the existing `apps/web/src/lib/supabase` boundary.
- Production secrets belong in Cloudflare Worker secrets/Supabase settings, not in `NEXT_PUBLIC_*`, Git or browser bundles.

## 7. Backup, restore and availability

Free plan projects do not receive automatic daily database backups. Before public launch:

1. Define backup owner, frequency, retention, encryption, access and destination.
2. Produce a logical export using the supported Supabase CLI `db dump` workflow (including required schema/data scopes).
3. Store encrypted copies outside the Supabase project in an owner-approved destination. Do not assume GitHub Actions artifacts are a durable backup system.
4. Back up migrations and non-secret configuration in version control; secrets remain separately managed.
5. Restore an export into an isolated non-production project/local environment.
6. Verify row counts, constraints, RLS, functions, grants and application compatibility after restore.
7. Record the date, commit, export scope, restore result and operator.
8. Repeat on a documented schedule and after material schema changes.

Free projects may be paused after a week of low database activity. The owner must understand that a paused project interrupts authentication and private sync until restored. Do not create artificial keep-alive traffic as an availability strategy. Public Quran reading remains independent.

**Risk acceptance:** The product owner explicitly accepted on 2026-12-05 that the initial public release may use Supabase Free despite project-pause behavior, no automatic daily backups and no production uptime SLA. This accepts those platform limitations; it does not waive the mandatory backup, restore, monitoring, security, outage-fallback and release-verification gates below. It does not authorize spending or a paid upgrade.

## 8. Monitoring and operations

Maintain a monthly manual review at minimum, plus a pre-release check:

- Database size, largest tables/indexes, row counts and growth trend.
- Egress (cached and uncached), MAU, storage, Realtime and Edge Function usage.
- Query latency, slow queries, error rates and connection pressure.
- Auth email delivery health, auth limits and provider failures.
- Project status/pause notifications and restore readiness.
- Last successful encrypted export and restore drill.
- RLS/pgTAP status, migration drift and secret rotation.
- Any feature that unexpectedly introduces Supabase Storage, Realtime, Edge Functions or a new table.

Because Free log retention is limited, keep a small operational runbook and essential event summaries in a separately approved system without copying personal content or secrets.

## 9. Cost and scale decision path

Do not upgrade automatically. Trigger an owner review when any of the following occurs:

- A quota reaches the internal 70% warning or 85% action threshold.
- Database/index growth threatens headroom or query performance.
- Egress increases because a new feature sends large/repeated payloads.
- Connection saturation or latency appears under realistic Cloudflare Worker concurrency.
- Free-tier pause behavior or lack of automatic backups becomes unacceptable.
- Auth MAU/email delivery volume or provider limits constrain the product.
- The service requires a contractual uptime SLA, longer logs, managed backups or support.

The review compares:
1. Optimize queries, schema, sync payloads and retention while staying on Free.
2. Upgrade to Supabase Pro, verifying the current total cost including compute and add-ons.
3. Move only selected workloads or data to another provider while retaining portable schemas and adapters.
4. Migrate the database entirely with export/import verification, cutover, rollback and user-data integrity tests.

No paid upgrade, vendor commitment or migration is authorized by this proposal. Re-check current pricing and billing semantics at decision time.

## 10. Security and privacy invariants

- Publishable/anon keys are not secrets; RLS is mandatory. Service-role/secret keys must never reach the client.
- Never trust a client-provided `user_id`; derive ownership from the verified session and enforce it again in RLS/RPC.
- Do not log passwords, OTPs, magic-link URLs, access/refresh tokens, SMTP credentials or note contents.
- Do not place authenticated account responses in shared CDN or service-worker caches.
- Disable or remove unused grants, tables, RPCs and providers.
- Apply endpoint-specific abuse controls. Contact-form Turnstile does not imply auth Turnstile coverage.
- Guest reader and public Quran content must remain available if all account/auth capabilities are disabled.

## 11. Acceptance checklist

- [x] Owner accepted the Free-tier availability/backup risk for the first public release on 2026-12-05.
- [ ] Deployed Supabase plan, region, project ownership and actual quota dashboard are recorded.
- [ ] All Supabase products used are inventoried; Storage, Realtime and Edge Functions remain unused unless approved.
- [ ] All current migrations, tables, indexes, grants, functions, policies and pgTAP tests have been audited.
- [ ] A realistic capacity model covers MVP and early growth.
- [ ] Internal quota thresholds and a manual review owner are defined.
- [ ] Cloudflare Worker connection/client behavior is tested under burst concurrency.
- [ ] Backup export and non-production restore drill have succeeded.
- [ ] Free project pause and Supabase outage have been tested/simulated; guest reader remains usable.
- [ ] Contact report retention and sync tombstone compaction are defined.
- [ ] Architecture docs, ADR index, README, #73 and #94 are consistent.
- [ ] Any implementation gaps are tracked in child issues without duplicating #10, #11, #88, #92, #94, #101 or #102.

## 12. Change control

Any proposal to add Supabase Storage, Realtime, Edge Functions, a new table, a new public RPC, a new data category or direct Postgres connectivity must include:
- product purpose and data classification;
- expected row/byte/request growth;
- quota and cost impact;
- authorization/RLS and privacy review;
- fallback when Supabase is unavailable;
- migration/portability implications;
- owner approval where cost or sensitive data is involved.

Update this document and the relevant ADR when an accepted architecture decision changes.
