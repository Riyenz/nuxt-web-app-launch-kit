# Test Accounts

Accounts used for manual QA, `pnpm shot`, and the E2E suite.

| Role | Name | Email | Password |
|------|------|-------|----------|
| `owner` | QA Owner | qa-owner@example.com | launchkit-qa-owner |

These live only in the local or CI database the app runs on. Nobody creates them by hand.
The first time E2E setup or `pnpm shot` signs in as a role, it signs up the account if
sign-in finds none, and only when the app is on localhost. The sign-up uses Cloudflare's
dummy Turnstile answer, which only the test secret key in `.env.example` accepts, so it
cannot create an account on an app with real keys. Email verification is not set up, so no
mailbox is needed.

`tests/e2e/helpers/qa-accounts.mjs` is the single source of truth for QA accounts. The E2E
helpers and `scripts/shot.mjs` both read it. It refuses to run when
`NEON_BRANCH=production`, so the public QA password can never be created on production.

## Seed data

`prisma/seed.ts` creates three users with posts. Specs assert against these rather than
creating their own, so a read-only spec costs nothing to set up:

| Email | Name | Posts |
|---|---|---|
| alice@example.com | Alice Johnson | 2 (one published, one draft) |
| bob@example.com | Bob Smith | 1 published |
| charlie@example.com | Charlie Brown | none |

The constants are exported from `tests/e2e/helpers/test-data.ts` — import them instead of
retyping the strings, so a seed change breaks the build rather than the suite.
`pnpm seed:check` asserts the same rows after seeding.

Rows a spec creates itself are named by convention (`e2e:` post titles, `e2e+` emails) so
`deleteTestArtifacts()` can clean them up without touching seeded data.

## Adding an account

1. Add the account to `tests/e2e/helpers/qa-accounts.mjs`: email, password, name and role.
   The E2E setup and `pnpm shot --as <role>` pick it up from there.
2. Write a `signInAsX` wrapper in `tests/e2e/helpers/auth.ts`.
3. Add the row to the table above.

The first sign-in creates the account in whichever local or CI database the app runs on.
Do not create it anywhere else.

## Signing in by hand

Open `/auth/sign-in` on the dev server and use an account from the table. On a fresh
local database the account may not exist yet. Run `pnpm shot dashboard` once to create
it, or sign up at `/auth/sign-up` with the same name, email and password. The sign-up page
needs the Turnstile test keys from `.env.example`.
