# Project Architecture

**Read this when**: You need to understand the project structure, where to place files, or how different parts of the application are organized.

## Directory Structure

```
.
├── app/                          # Main application code
│   ├── app.vue                   # Root Vue component
│   ├── app.config.ts             # App-level configuration
│   ├── pages/                    # File-based routing pages
│   ├── layouts/                  # Layout components
│   ├── components/inspira/       # Inspira UI copies, the only custom components (<InspiraMarquee>)
│   ├── composables/              # useTurnstile.ts: the Cloudflare bot check on sign-up
│   ├── middleware/               # auth.global.ts sends signed-out visitors on /app/** to /auth/sign-in
│   ├── pages/auth/               # sign-in.vue and sign-up.vue
│   ├── plugins/                  # auth.client.ts loads the session once hydration ends and when the tab is shown
│   ├── stores/                   # Pinia stores for state shared across components (auto-imported), incl. auth.ts
│   ├── assets/css/               # Global CSS styles
│   ├── lib/                      # Shared utilities
│   │   ├── auth-client.ts        # Better Auth browser client (better-auth/client)
│   │   ├── prisma.ts             # Prisma Client singleton instance
│   │   ├── utils.ts              # cn() for the Inspira copies
│   │   └── showcase/             # Demo data and pure logic for the landing and dashboard (landing.ts, dashboard.ts, pricing.ts, chart.ts, format.ts)
├── generated/prisma/             # Prisma Client output (generated, do not edit)
├── server/                       # Server-side code
│   ├── middleware/               # auth.ts answers 401 to signed-out calls on /api/**
│   ├── utils/auth.ts             # Better Auth config, getAuth()
│   └── api/                      # API endpoints (file-based routing)
│       ├── auth/[...all].ts      # Mounts Better Auth
│       └── *.get.ts              # GET endpoints (e.g., users.get.ts)
├── prisma/                       # Database schema and migrations
│   ├── schema.prisma             # Database schema definition
│   ├── migrations/               # Migration history
│   ├── seed.ts                   # Database seed script
│   └── seed-integrity.ts         # Asserts the seed's own invariants
├── public/                       # Static assets
├── docs/                         # Documentation files
├── nuxt.config.ts                # Nuxt configuration
└── prisma.config.ts              # Prisma configuration
```

## Key Configuration Files

### Nuxt Config (`nuxt.config.ts`)

- **Modules**: `@nuxt/eslint`, `@nuxt/ui`, `@pinia/nuxt`
- **DevTools**: Enabled
- **Route rules**: Homepage (`/`) is not prerendered (`prerender: false`). `/app/**` renders in the browser only (`ssr: false`)
- **ESLint stylistic rules**: No trailing commas (`commaDangle: 'never'`), 1TBS brace style

### App Config (`app/app.config.ts`)

- **UI Colors**:
  - Primary: indigo
  - Secondary: indigo
  - Neutral: slate

### Prisma Schema (`prisma/schema.prisma`)

- **Provider**: PostgreSQL. `app/lib/db-adapter.ts` picks the Neon adapter for `neon.tech` URLs and node-postgres for anything else
- **Client output**: `../generated/prisma`
- **Database URL**: From `DATABASE_URL` environment variable
- **Example models**: `User`, `Post` with relations (demo data)
- **Auth models**: `AuthUser`, `AuthSession`, `AuthAccount`, `AuthVerification`, `AuthRateLimit` (tables `auth_user`, …), created by migration `20261211132149_better_auth`

## Import Aliases

Nuxt provides these auto-imports and aliases:

- `~/` - The `app/` directory
- `@/` - The `app/` directory (alternative)
- `~~/` and `@@/` - The repo root
- `app/components/` holds only the Inspira UI copies in `app/components/inspira/`, auto-imported with the folder prefix (`<InspiraMarquee>`). Pages and layouts compose Nuxt UI components and these copies, and lint rejects any other file in `app/components/`
- Composables in `app/composables/` are auto-imported
- Stores in `app/stores/` are auto-imported (`useSidebarStore()`), as are `defineStore` and `storeToRefs`

## API Endpoints

API endpoints are created in `server/api/` using file-based routing:

- `users.get.ts` → `/api/users` (GET request)
- `users.post.ts` → `/api/users` (POST request)
- `users/[id].get.ts` → `/api/users/:id` (GET request)

Example endpoint:

```typescript
import { prisma } from "../../app/lib/prisma";

export default defineEventHandler(async () => {
  const users = await prisma.user.findMany({
    include: { posts: true },
  });
  return users;
});
```

## Database Access Pattern

Always use the singleton instance to prevent multiple Prisma Client instances:

```typescript
import { prisma } from "../../app/lib/prisma";
```

`app/lib/prisma.ts` builds one client on first use and shares it. Use this import path in server-side code (API endpoints, server utilities).
