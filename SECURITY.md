# Security policy

Qiraat Hub is maintained by an individual operator. Reports are handled on a best-effort basis; the timings below are targets, not guarantees.

## Reporting a vulnerability

**Please do not open a public issue for a security problem.**

Use one of these private routes:

1. **GitHub private vulnerability reporting:** open the repository's **Security** tab and choose **Report a vulnerability**. (If the button is missing, use email.)
2. **Email:** `support@qiraathub.app` with the subject line `Security report`.

Include what you found, the steps to reproduce it, the affected page or endpoint, and the impact you believe it has. Please do not include other people's personal data; a description or redacted example is enough.

## What to expect

- We aim to acknowledge a report within **5 working days** and to share a plan or fix timeline after triage.
- We will tell you when it is fixed. If you would like credit, say so in your report.
- Please give us reasonable time to fix an issue before disclosing it publicly.

## Scope

In scope: the Qiraat Hub web app (`qiraathub.app`), this repository, the Supabase schema, migrations and row level security policies, and the Cloudflare Worker deployment.

Examples of what we want to hear about:

- Access to another user's bookmarks, notes, progress, profile or contact reports
- Authentication or authorisation bypass
- Injection, cross-site scripting or request forgery
- Exposed secrets or keys
- Weaknesses in the account export or account deletion flows

Out of scope: reports from automated scanners with no demonstrated impact, missing best-practice headers with no exploit, denial of service and volumetric testing, social engineering, physical attacks, and issues in third-party services (Supabase, Cloudflare, Quran.com, QUL) that should be reported to those providers.

## Safe harbour

If you act in good faith, stay within scope, avoid accessing or changing data that is not yours, and do not degrade the service, we will not pursue action against you for your research. This is a statement of intent by the maintainer, not legal advice or a contract.

## Handling of secrets

- Never commit secrets. Only public values may use `NEXT_PUBLIC_*` variables.
- The Turnstile secret key is a server-only Cloudflare Worker secret. No service-role key is stored or used by the app.
- If you find an exposed credential, report it privately so it can be rotated.

## Supported versions

Only the current `main` branch and the live deployment are supported.
