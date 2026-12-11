# Developer Workflow

**Read this when**: Setting up the project for the first time or onboarding new developers.

## Prerequisites

Before starting, ensure you have:

1. **pnpm v10 or higher** - Install from [pnpm.io](https://pnpm.io)
2. **Node.js v22.13 or higher** - Install from [nodejs.org](https://nodejs.org)
3. **PostgreSQL Database** - Local installation or cloud database (Neon, Supabase, Railway, etc.)
4. **Neon Account** (optional) - Only for Neon database branches and preview databases, with the Neon CLI (`neon`)
5. **Git** - For cloning the repository

## Installation Guide

### Step 1: Install pnpm

**Using npm:**

```bash
npm install -g pnpm
```

**Using Corepack (recommended):**

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

**Verify installation:**

```bash
pnpm --version
```

### Step 2: Clone the Repository

```bash
git clone <repository-url>
cd nuxt-web-app-launch-kit
```

### Step 3: Set Up Environment Variables

Create a `.env` file in the project root and add:

```bash
# Database Connection (PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"

# Better Auth (runs inside the app)
BETTER_AUTH_SECRET="..."

# Cloudflare Turnstile, the bot check on sign-up (these are Cloudflare's always-pass test keys)
NUXT_PUBLIC_TURNSTILE_SITE_KEY="1x00000000000000000000AA"
TURNSTILE_SECRET_KEY="1x0000000000000000000000000000000AA"
```

**Getting the auth values:**

1. Generate the secret with `openssl rand -base64 32` and paste it as `BETTER_AUTH_SECRET`. It must be at least 32 characters
2. Keep the Turnstile test keys for local work. Production and preview need a real widget's keys from the Cloudflare dashboard → Turnstile

**Database Connection String:**

- **Local PostgreSQL**: `postgresql://username:password@localhost:5432/database_name?schema=public`
- **Cloud databases**: Get connection string from your provider's dashboard

### Step 4: Install Dependencies

```bash
pnpm install
```

### Step 5: Set Up Database

**Generate Prisma Client:**

```bash
pnpm exec prisma generate
```

**Run Database Migrations:**

```bash
pnpm exec prisma migrate dev
```

**Optional: Seed the Database:**

```bash
pnpm run seed
```

### Step 6: Start Development Server

```bash
pnpm run dev
```

Or using Make:

```bash
make dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Quick Setup (Using Make)

For a single-command setup:

```bash
make init
```

This will:

1. Create `.env` from `.env.example` if `.env` is missing, then stop so you can set `BETTER_AUTH_SECRET`
2. On the next run, install dependencies and generate Prisma Client (`pnpm bootstrap`)

`make init` keeps an existing `.env`. To rebuild `.env` from `.env.example`, delete `.env` first.

**Note**: `make init` does not run migrations. Start the local database with `make db-local`, then run `make db-local-setup` in a second terminal.
