# ADR-014: Account-enabled launch authentication methods

- Status: Accepted
- Decision date: 2026-12-05
- Decision owner: Product owner
- Related: #10, #92, #93, #94, #102, #112

## Context

QiraatHub must remain a guest-first Quran reading and learning platform. Authentication exists only to support account-backed personalization and cross-device synchronization; it must not become a prerequisite for Quran reading or approved public learning.

Earlier repository planning included a social-provider-only launch proposal. The product owner subsequently clarified the desired account-enabled launch methods. The older plan is retained as historical context and marked superseded.

## Decision

If account authentication is enabled for the launch release, the selected methods are:
1. Email/password registration and sign-in, including a verified password-recovery flow.
2. Email one-time code (OTP).
3. Email magic-link sign-up/sign-in.

Google, Microsoft and Facebook OAuth are not selected by default for MVP. Each provider requires separate explicit approval, provider configuration, callback allowlisting, security verification and release-readiness evidence before it is exposed.

Authentication remains optional. Quran reading, public content discovery and the approved guest learning slice must work without a Supabase session, email delivery, OAuth, CAPTCHA or profile completion.

## Alternatives considered

- Social-only authentication (Google, Microsoft and Facebook), as proposed in an earlier Junie plan.
- Email/password only.
- Email/password plus OTP and magic link, with social providers independently deferred.
- All email and social methods enabled by default.

The third option is selected. It provides the requested email-based account access while keeping provider setup and optional social methods independently controlled.

## Consequences and safeguards

- Each selected method is independently gated and must pass the #94 readiness process.
- Email OTP and magic links require verified SMTP/delivery, expiry, replay protection, resend abuse controls, redirect allowlists and error/recovery tests.
- Password recovery is part of the email/password journey and must be verified before exposure.
- OAuth providers remain disabled unless separately approved and configured; code presence or a flag does not prove provider readiness.
- #102 owns transactional email provider/SMTP evaluation and configuration; #92 owns endpoint abuse protection; #10 owns authentication flow, authorization and RLS security.
- Feature flags are availability controls, not authorization. Server checks and RLS remain mandatory.
- No auth method may block public Quran reading or guest learning.

## Release rule

The exact account methods enabled for a release must be recorded in #93 and the release evidence in #74/#94. Do not create provider accounts, configure production credentials or enable production methods without owner approval.
