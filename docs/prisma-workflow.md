# Prisma Database Workflow

**Read this when**: Working with the database schema, running migrations, accessing the database, or setting up Prisma Client.

## Overview

This project uses **Prisma 7** with the new `prisma.config.ts` configuration system. The Prisma Client is generated to `generated/prisma/` at the repo root (not the default location).

## Common Commands

```bash
# Generate Prisma Client after schema changes
pnpm exec prisma generate

# Create and apply migrations
pnpm exec prisma migrate dev --name <migration_name>

# Apply migrations in production
pnpm exec prisma migrate deploy

# Open Prisma Studio
pnpm exec prisma studio

# Reset database (dev only)
pnpm exec prisma migrate reset
```

## Important Workflow Rules

1. **After any `schema.prisma` changes**: Run `pnpm exec prisma generate` to regenerate the client in `generated/prisma/`
2. **Configuration**: Managed in `prisma.config.ts` (Prisma 7 feature)
3. **Client location**: Generated to `generated/prisma/` at the repo root (custom output path)

## Database Access in Code

Import the named `prisma` export from `app/lib/prisma.ts`. It is server-only. Use it in `server/` and in scripts, never in code that runs in the browser.

```typescript
// Recommended: the shared instance (path from server/api/)
import { prisma } from '../../app/lib/prisma'

// Alternative: the generated PrismaClient class
import { PrismaClient } from '../../generated/prisma/client'
```

`app/lib/prisma.ts` builds one client on first use, not on import, so a preview build's `DATABASE_URL` is in place before the client connects.

## Schema Details

- **Provider**: PostgreSQL (`datasource.provider = "postgresql"`). Local PGlite in development, Neon when deployed
- **Client output**: `../generated/prisma`
- **Database URL**: From `DATABASE_URL` environment variable
- **Example models**: `User`, `Post` with relations

## File Locations

- Schema: `prisma/schema.prisma`
- Configuration: `prisma.config.ts`
- Migrations: `prisma/migrations/`
- Generated client: `generated/prisma/` (do not edit)
- Singleton instance: `app/lib/prisma.ts`
