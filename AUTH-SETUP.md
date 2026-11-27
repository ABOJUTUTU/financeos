# FinanceOS accounts and storage

FinanceOS uses Clerk for account authentication and Neon Postgres for financial records and workspace profiles.

## Connected resources

- Vercel project: financeos (prj_aYnV0nehHwovOdQGhqBU0UiPqTce).
- Vercel team: team_MiZ9ERAaiyPRdUHEevgE4UEV.
- Live alias: https://financeos-gd.vercel.app. Previous alias remains supported.
- Neon resource: financeos-db (store_3Q2xqLcuAeHjBvvM), project young-morning-88075832, Free plan, iad1; Neon Auth disabled.
- Clerk resource: financeos-auth (ir_ZJFO2UOho762PRw0), app app_3M775rdPX4blUuiyXSo1uCOeNW7, Hobby plan, no paid add-ons.
- Clerk currently uses a development instance. Promote/configure a production Clerk instance when a production custom domain is available. Do not mislabel test keys as production keys.
- financeos.vercel.app was requested on November 14, 2026; Vercel rejected it with alias_in_use. The working alias was preserved.

## Configuration

Marketplace connections inject CLERK_SECRET_KEY, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and DATABASE_URL into the Vercel project. Local environment files are ignored. Never publish the Clerk secret key, database connection string, or Vercel credentials. The public /api/config route returns only the Clerk publishable key.

Run the bounded migration with node --env-file=.env.local scripts/migrate.mjs. The production database is configured through the matching production environment.

## Data and access

Every /api/workspace request requires a verified Clerk bearer session token. Writes also require a trusted origin. Database reads and writes use the verified user ID, parameterized queries, bounded input validation and optimistic revision checks. New accounts start with an empty workspace and can add companies in Settings. Profile photos stay on the device; financial records and profile names sync through Neon. Charts and totals derive from recorded data.

## Verification

Run node --env-file=.env.local scripts/test-browser.mjs for live Clerk/Neon browser checks. It creates temporary QA accounts and records, verifies persistence, user isolation, protected writes, profile sync and logout, then cleans up its own test data. No verification emails are sent by this suite.

Account pages no longer offer ChatGPT or Supabase sign-in. Hosted access protection configured on Vercel is independent from Clerk application authentication; do not disable it without authorization.

## Release verification

Deployment dpl_7wNrnmbGHR6SXJ6iF3GheyxPTQ6L is READY. Hosted checks: /api/config returned 200 with provider clerk, /api/workspace returned 401 without a Clerk session, /signup.html returned 200 with no ChatGPT option, and /favicon.svg returned 200. Local browser tests against the live provisioned services passed email/password login plus device verification, record persistence after reload, separate-account isolation, profile syncing, logout, and mobile signup layout. QA accounts and their financial records were removed.
