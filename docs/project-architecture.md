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
│   ├── middleware/               # auth.global.ts sends signed-out visitors on /app/** to /
│   ├── stores/                   # Pinia stores for state shared across components (auto-imported)
│   ├── assets/css/               # Global CSS styles
│   ├── lib/                      # Shared utilities
│   │   └── prisma.ts             # Prisma Client singleton instance
├── generated/prisma/             # Prisma Client output (generated, do not edit)
├── server/                       # Server-side code
│   ├── middleware/               # clerk.ts answers 401 to signed-out calls on /api/**
│   └── api/                      # API endpoints (file-based routing)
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

- **Modules**: `@nuxt/eslint`, `@nuxt/ui`, `@clerk/nuxt`, `@pinia/nuxt`
- **DevTools**: Enabled
- **Route rules**: Homepage (`/`) is not prerendered (`prerender: false`). `/app/**` renders in the browser only (`ssr: false`)
- **ESLint stylistic rules**: No trailing commas (`commaDangle: 'never'`), 1TBS brace style

### App Config (`app/app.config.ts`)

- **UI Colors**:
  - Primary: blue
  - Secondary: indigo
  - Neutral: slate

### Prisma Schema (`prisma/schema.prisma`)

- **Provider**: PostgreSQL. `app/lib/db-adapter.ts` picks the Neon adapter for `neon.tech` URLs and node-postgres for anything else
- **Client output**: `../generated/prisma`
- **Database URL**: From `DATABASE_URL` environment variable
- **Example models**: `User`, `Post` with relations

## Import Aliases

Nuxt provides these auto-imports and aliases:

- `~/` - The `app/` directory
- `@/` - The `app/` directory (alternative)
- `~~/` and `@@/` - The repo root
- There is no `app/components/`. Pages and layouts compose Nuxt UI components directly, and lint rejects any file in that folder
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
