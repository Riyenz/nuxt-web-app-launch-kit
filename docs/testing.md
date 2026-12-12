# Testing

Two suites, split by what they need to run:

| Suite | Command | Needs | Runs in CI |
|---|---|---|---|
| Unit (Vitest) | `pnpm test:unit` | Nothing | On the develop → master PR |
| E2E (Playwright) | `pnpm test:e2e` | A database, `BETTER_AUTH_SECRET` and the Turnstile keys, a seeded DB | On the develop → master PR, selected specs only |

Both are wrapped by `scripts/quiet.mjs`, so a passing run prints one line and a failing
one replays everything. Add `:verbose` to any command to see the full output regardless.

## Unit tests

Plain node-environment tests for pure logic — no Nuxt runtime, no database. They live in
`tests/unit/` and are configured by `vitest.config.ts`, which maps `~`/`@` to `app/` and
`~~`/`@@` to the repo root.

```bash
pnpm test:unit          # one line on success
pnpm test:unit:watch    # re-run on change
pnpm test:unit:verbose  # full reporter output
```

Anything that needs a browser, a session or a database belongs in the E2E suite instead.

## E2E tests

```bash
pnpm test:e2e:install   # once per machine: download the Chromium build
pnpm exec prisma migrate deploy && pnpm seed && pnpm seed:check
pnpm test:e2e
pnpm test:e2e:ui        # Playwright's interactive runner
```

The suite runs against a dev server it starts itself (`webServer` in
`playwright.config.ts`), and against the production build in CI — the dev server's
on-demand compilation can't sustain concurrent projects without flaky timeouts.
Locally Playwright uses one worker. PGlite puts every connection on one backend
session, so parallel workers die with `08P01`. CI uses four workers against the
Postgres service container. `pnpm seed:check` asserts the three seeded users and
their posts after `pnpm seed`.

### Sign-in happens once, not per test

This is the part worth understanding before adding a spec.

Signing in on every test adds a sign-in request and a database write to each test, so a
slow or failed sign-in fails a test that has nothing to do with sign-in. Instead, a dedicated `setup` project (`tests/e2e/auth.setup.ts`) signs in
**once per role** through `/api/auth/sign-in/email`, saves the Playwright storage state
to `tests/e2e/.auth/<role>.json`, and every other project replays it:

```
setup ──▶ tests/e2e/.auth/owner.json ──▶ read-only project
                                     └─▶ login project
```

In a spec you never sign in directly. You call a wrapper from `tests/e2e/helpers/auth.ts`,
such as `signInAsOwner` or `signInWithEmail`:

```ts
import { signInAsOwner } from './helpers/auth'
import { dashboardGreeting } from './helpers/dashboard'

test('the dashboard renders', async ({ page }) => {
  await signInAsOwner(page)
  await expect(dashboardGreeting(page)).toBeVisible()
})
```

`signInAsOwner` loads the captured storage state, session cookie included, into the
test's browser context. The cookie is first-party. Better Auth runs inside the app
(`server/api/auth/[...all].ts`), so the browser talks only to the app's own origin.

The QA accounts live in `tests/e2e/helpers/qa-accounts.mjs`. When an account does not
exist yet, as in a fresh local or CI database, the setup signs it up using Cloudflare's
dummy Turnstile answer, which only the test secret key accepts, and only when the app is on
localhost. See [Test Accounts](test-accounts.md).

**Adding a role.** Add the account to `helpers/qa-accounts.mjs`, then write a `signInAsX`
wrapper beside `signInAsOwner`. `auth.setup.ts` signs in every QA role, so the new role
gets a captured session with no other change.

**Sign-in and sign-up forms.** `tests/e2e/login.spec.ts` is the one spec that drives them.
Its sign-up tests cover two cases: a visitor who passes the bot check lands on the
dashboard, and the server refuses a sign-up that sends no captcha answer. Rate limits are
off in the test server, because they apply only where `NODE_ENV=production`.

**Running a single spec.** Go through the config so the `setup` dependency still runs:

```bash
pnpm exec playwright test tests/e2e/login.spec.ts   # ✅ setup runs first
```

A bare `playwright test --project=read-only` skips setup and the helpers will tell you
there is no captured session.

### Specs are grouped by the data they touch

`playwright.config.ts` puts specs into projects. Each project runs with `workers: 1`.
In CI the projects run concurrently; locally the whole suite is one worker.
**Two specs that read or write the same seeded row must be in the same project**, or
they will race in CI.

When a new spec owns different data, add a group rather than widening an existing one.

### Cleaning up

`tests/e2e/helpers/test-data.ts` owns the seed constants and the cleanup. Specs that
create rows name them by convention (`e2e:` titles, `e2e+` emails) so
`deleteTestArtifacts()` can remove them without touching seeded data. Global setup runs
that cleanup before the suite, so a run that crashed mid-test doesn't poison the next one.

## Which E2E specs CI runs

The full suite is expensive, so `.github/workflows/e2e.yml` asks
`scripts/ci/select-e2e-tests.mjs` which specs the PR diff can actually affect:

- a file matching a **rule** → that rule's specs
- a file matching **FULL_SUITE_PATTERNS** (schema, `nuxt.config.ts`, the auth helpers, …) → everything
- a **runtime file no rule claims** → everything

That last fallback is the safety net: an incomplete rules table costs extra CI time, never
missing coverage. Files listed in `NO_E2E_COVERAGE_PATTERNS` (docs, CSS, Storybook) are
skipped without triggering it — keep that list honest, since a file listed there that
really does affect a spec turns a red build green.

When the diff selects nothing, the job exits after selection in about 20 seconds. The
selector's own behaviour is covered by `tests/unit/select-e2e-tests.test.ts`.

Try it against any diff locally:

```bash
node scripts/ci/select-e2e-tests.mjs --files app/pages/app/dashboard.vue
```
