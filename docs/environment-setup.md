# Environment Setup

**Read this when**: Setting up the project for the first time, configuring environment variables, or troubleshooting environment-related issues.

## Prerequisites

Before setting up, ensure you have:

- **Node.js v22.13+** — Install from [nodejs.org](https://nodejs.org)
- **pnpm v10+** — Install via `npm install -g pnpm` or [Corepack](https://pnpm.io/installation#using-corepack): `corepack enable && corepack prepare pnpm@latest --activate`
- **A Neon account and the Neon CLI** (`neon`) — optional, for Neon database branches and
  preview databases only. Sign up free at [neon.tech](https://neon.tech). Install the CLI
  with `npm install -g neon@latest`, then run `neon login`. If you already use the CLI
  for another Neon account, keep it separate: `neon login --profile <name>` and pass
  `--profile <name>` to each command.

No Neon database is needed for local development — Prisma's bundled PGlite
server provides Postgres locally, and sign-in runs inside the app against it, so signing
in needs no network. The only outside call is the Cloudflare Turnstile script on the
sign-up page.

## Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

```bash
cp .env.example .env
```

### 1. Database — `DATABASE_URL`

**For local development, keep the default.** `.env.example` ships the connection
string of the local PGlite Postgres that `make db-local` starts. Do not blank it. The
app stops at startup without it (`server/plugins/env-check.ts`), and `prisma generate`
needs it too. In a Paseo worktree, `.paseo/setup.sh` writes the
worktree's own `DATABASE_URL`, `DIRECT_URL`, and `SHADOW_DATABASE_URL` for you —
re-run `node ./.paseo/local-db.mjs setup` if the server isn't running (after a
reboot, say), since its ports change between runs.

Set `DATABASE_URL` only when you want to point the app at **Neon PostgreSQL** (or
any other Postgres) instead:

```bash
DATABASE_URL="postgresql://<user>:<password>@<host>/<database>?sslmode=require"
```

**How to get your Neon connection string:**

1. Go to [console.neon.tech](https://console.neon.tech) and sign in
2. Click **"New Project"** (or select an existing project)
3. Choose a project name (e.g., `nuxt-launch-kit`) and your preferred region
4. Once the project is created, you'll see the **Connection Details** panel on the dashboard
5. Make sure **"Connection string"** is selected (not individual fields)
6. Copy the full connection string — it looks like:
   ```
   postgresql://neondb_owner:abc123xyz@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
7. Paste it as the `DATABASE_URL` value in your `.env` file

> **Tip**: You can always find your connection string by going to your project dashboard → **Connection Details** in the Neon console.

### 2. Auth secret — `BETTER_AUTH_SECRET`

This project runs **Better Auth** inside the Nuxt app. `server/utils/auth.ts` configures
it and `server/api/auth/[...all].ts` mounts it. Users and sessions live in the app's own
database, in the `auth_user`, `auth_session`, `auth_account`, `auth_verification` and
`auth_rate_limit` tables (Prisma models `AuthUser`, `AuthSession`, `AuthAccount`,
`AuthVerification` and `AuthRateLimit`). Migration `20261211132149_better_auth` creates
them, and it is applied like every other migration. The demo `User` and `Post` models are
separate sample data.

```bash
BETTER_AUTH_SECRET="..."
```

It signs session cookies. Generate it yourself:

```bash
openssl rand -base64 32
```

It must be at least 32 characters. Use a different value in each environment.
`.env.example` leaves it empty, so set it before the first start.

### 3. Bot check — `NUXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY`

Sign-up is guarded by Cloudflare Turnstile. The widget is
rendered by `app/composables/useTurnstile.ts`, used by `app/pages/auth/sign-up.vue`, and the server
checks the answer with Cloudflare before it creates the account. Sign-in has no widget.

```bash
NUXT_PUBLIC_TURNSTILE_SITE_KEY="1x00000000000000000000AA"
TURNSTILE_SECRET_KEY="1x0000000000000000000000000000000AA"
```

Those two are Cloudflare's test keys. They always pass, and `.env.example` already has
them. Local development and CI use them.

Production and preview need a real widget's keys. In the Cloudflare dashboard → Turnstile,
create a widget, add the production domain and your preview hostnames to its hostname
list, and copy its site key and secret key.

### Protection on deployed apps

Where `NODE_ENV=production`, which is every Vercel deployment, Better Auth rate-limits by
visitor address: 10 sign-ins and 5 sign-ups per minute. The counts live in the database.
Local development and the CI test server run without rate limits.

Email verification and password reset are not set up. Both need an email sender, for
example Resend, which this project does not have.

### Summary

| Variable | Required | Starts with | Where to get |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes. Keep the local PGlite default from `.env.example` | `postgres://` or `postgresql://` | The default, or [Neon Console](https://console.neon.tech) → Project → Connection Details |
| `BETTER_AUTH_SECRET` | Yes | — (32+ characters) | Generate: `openssl rand -base64 32` |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | Yes | — | `.env.example` (test key), or Cloudflare dashboard → Turnstile |
| `TURNSTILE_SECRET_KEY` | Yes | — | `.env.example` (test key), or Cloudflare dashboard → Turnstile |

## Initial Setup Steps

1. **Clone the repository and enter the project directory**:
   ```bash
   git clone <repository-url>
   cd nuxt-web-app-launch-kit
   ```

2. **Set up environment variables** (follow the instructions above):
   ```bash
   cp .env.example .env
   # Then set BETTER_AUTH_SECRET in .env: openssl rand -base64 32
   ```

   `make init` keeps an existing `.env`. To rebuild `.env` from `.env.example`, delete
   `.env` first.

3. **Install dependencies and generate the Prisma client**:
   ```bash
   make init
   ```

4. **Start the local database** and leave this terminal running:
   ```bash
   make db-local
   ```

   `prisma generate` is deliberately **not** part of `postinstall`: it reads
   `DATABASE_URL`, which does not exist yet the first time `pnpm install` runs. Re-run it
   yourself after pulling schema changes.

5. **Initialize the database** in a second terminal (first run only):
   ```bash
   make db-local-setup
   ```

6. **Start development server**:
   ```bash
   make dev-local
   ```

The app will be available at [http://localhost:3000](http://localhost:3000).

### In a Paseo worktree

Steps 2-5 already ran during worktree setup, so start with:

```bash
make dev     # the worktree's .env already points at its own database
```

`.paseo/setup.sh` copies `.env` from the source checkout when it can, so
`BETTER_AUTH_SECRET` comes along. If the setup prints a note that it is not set, add it
and run `make doctor`.

## Running Without a Neon Database

`pnpm dev:local` runs the whole app against a local Postgres — no Neon database, no
Docker. Sign-in runs inside the app against that database, so it needs no network and
no Neon values. It is backed by Prisma 7's bundled
PGlite server (`prisma dev`), which is real Postgres compiled to WebAssembly, so enums, JSON, Decimal, triggers and advisory locks
all behave the way they do in production.

```bash
pnpm db:local          # terminal 1: start the local database, leave it running
pnpm db:local:setup    # terminal 2: migrate, generate the client, seed
pnpm dev:local         # terminal 2: run the app against it
pnpm db:local:studio   # optional: Prisma Studio pointed at the local database
```

`scripts/pglite.mjs` injects `DATABASE_URL` / `DIRECT_URL` / `SHADOW_DATABASE_URL` into
the command it runs, so your `.env` is never touched. Plain `pnpm dev` uses the
`DATABASE_URL` in `.env` instead.

`app/lib/db-adapter.ts` is what makes this work: a `neon.tech` URL goes through Neon's
serverless driver, anything else through node-postgres. It also caps the local pool at one
connection, because `prisma dev` multiplexes every TCP connection onto a single PGlite
session and a real pool there corrupts concurrent queries. CI sets `DB_POOL_MAX` to opt
out against a real Postgres.

## Sharing Env Values Across Checkouts

Optional, and worth turning on once the project has real secrets and more than one
working copy (git worktrees, a second machine, a teammate).

The idea: commit `.env.example` as **encrypted** ciphertext via
[dotenvx](https://dotenvx.com), and decode it into a gitignored `.env` on each machine.
Everyone gets the same values without anyone pasting secrets into chat.

```bash
pnpm bootstrap    # pnpm install && pnpm setup:env && pnpm exec prisma generate
```

The order matters: `setup:env` needs the `dotenvx` binary from `install`, and
`prisma generate` needs the decoded `.env`.

**Turning it on the first time.** With real values in `.env`:

```bash
cp .env .env.example
pnpm exec dotenvx encrypt -f .env.example   # mints a keypair, writes .env.keys
```

Commit `.env.example`. Never commit `.env` or `.env.keys`. Each machine exports the
private key once (`DOTENV_PRIVATE_KEY_EXAMPLE`, value from `.env.keys`) in `~/.zshrc`.

**Adding or changing a secret.** Edit the real `.env`, then:

```bash
pnpm env:sync    # re-encrypts .env.example, reusing the existing keypair
```

Commit `.env.example`. The `pre-commit` hook runs `pnpm env:check`, which warns (without
blocking) when `.env` has a variable `.env.example` is missing.

**Rotating the keypair.** `pnpm exec dotenvx rotate -f .env.example` regenerates it and
writes the new key to `.env.keys`. Then update the export in each machine's `~/.zshrc`
**and rotate the underlying secrets at their providers** — a leaked key means the
committed ciphertext was decryptable, so the values themselves are compromised.

> Vercel is unaffected: it uses its own dashboard env and runs a vanilla build — no
> dotenvx, no private key.

`pnpm setup:env` writes `.env` only when `.env` is missing, so it never overwrites your
values. To pick up a changed `.env.example`, delete `.env` and run `pnpm setup:env` again.
Until you turn encryption on, `.env.example` is plain text and `pnpm setup:env` copies it,
so `pnpm bootstrap` works either way.

## Environment Variable Best Practices

- **Never commit** `.env` or `.env.keys` to version control
- **Always update** `.env.example` when adding new environment variables
- **Use NUXT_PUBLIC_** prefix for variables that need to be exposed to the client
- **Keep secret keys** (like `BETTER_AUTH_SECRET` and `TURNSTILE_SECRET_KEY`) server-side only. The Turnstile site key is public by design, which is why it has the `NUXT_PUBLIC_` prefix

## Troubleshooting

### Database connection errors
- Local development: make sure `make db-local` is running in another terminal
- Paseo worktree: re-run `node ./.paseo/local-db.mjs setup` — the PGlite server's ports change between runs, and `.env` is rewritten to match
- Neon: check that `DATABASE_URL` is a valid connection string and includes `sslmode=require`
- Run `pnpm exec prisma generate` to regenerate the client

### Sign-in errors
- Run `make doctor`. It checks that `BETTER_AUTH_SECRET`, `NUXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are set
- Ensure `BETTER_AUTH_SECRET` is at least 32 characters
- Auth tables missing: apply migrations (`pnpm db:local:setup` locally, `make prisma-deploy` against another database)
- Sign-up fails on a deployed app: the widget needs real keys, and the app's hostname on the widget's hostname list in the Cloudflare dashboard
- "Too many requests" on a deployed app: the limit is 10 sign-ins and 5 sign-ups per minute per address
- A deployed host is accepted only if it is in `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_BRANCH_URL` or `VERCEL_URL`. Off Vercel, only localhost is accepted
