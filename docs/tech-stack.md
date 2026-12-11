# Tech Stack

**Read this when**: You need to understand what technologies are used in this project, their versions, or which libraries to use for specific features.

## Core Stack

- **Framework**: Nuxt 4, with `@nuxt/schema` declared alongside it
- **Node**: 22.13 or newer (`engines`), the version CI and Vercel run
- **UI Library**: Nuxt UI (with Tailwind CSS)
- **Authentication**: Clerk (@clerk/nuxt)
- **Client State**: Pinia (@pinia/nuxt)
- **Database ORM**: Prisma with PostgreSQL (Neon adapter when deployed, node-postgres locally)
- **Package Manager**: pnpm
- **Linting**: ESLint with Nuxt ESLint module
- **Type Checking**: TypeScript with vue-tsc

Exact package versions live in `package.json`.

### Why `@nuxt/schema` is a direct dependency

`@nuxt/ui` and `@clerk/nuxt` each depend on an exact `@nuxt/schema` of their own. `.npmrc`
sets `shamefully-hoist=true`, so only one copy can sit in the
top-level `node_modules`, and pnpm was hoisting theirs instead of the one Nuxt ships with.
The module types Nuxt generates in `.nuxt/` then augment the wrong copy, and
`nuxt.config.ts` fails with `TS2349: This expression is not callable. Type
'DefineNuxtConfig' has no call signatures`.

A direct dependency always wins the top-level slot, so declaring `@nuxt/schema` pins it to
Nuxt's own version and keeps every config key type-checked. **Bump the two together** — move
`nuxt` without `@nuxt/schema` and the error comes back on the next install.

## When to Use Each Technology

### UI Components

Use **Nuxt UI** components for all UI elements. It's built on Tailwind CSS with the app-level color scheme configured as:

- Primary: blue
- Secondary: indigo
- Neutral: slate

### Authentication

Use **Clerk** for all authentication and user management features. Configuration requires environment variables for Clerk keys.

### Client State

Use **Pinia** for state that more than one component reads or changes. Each store is a
setup store in `app/stores/<name>.ts`, exported as `use<Name>Store`, and Nuxt auto-imports
it. State that only one component uses stays a local `ref` in that component. Data from
`useFetch` stays in the page that fetched it until a second component needs it.

```ts
// app/stores/sidebar.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSidebarStore = defineStore('sidebar', () => {
  const isCollapsed = ref(false)

  function toggle() {
    isCollapsed.value = !isCollapsed.value
  }

  return { isCollapsed, toggle }
})
```

In a component, read state through `storeToRefs()` so it stays reactive, and call actions
on the store itself:

```ts
const sidebar = useSidebarStore()
const { isCollapsed } = storeToRefs(sidebar)

sidebar.toggle()
```

Store files import `defineStore`, `ref` and `computed` by hand instead of relying on
auto-imports, so a unit test can load them without Nuxt.
`tests/unit/notifications-store.test.ts` shows how to test a store.

### Database Operations

Use **Prisma** ORM for all database operations. The project uses PostgreSQL, through the Neon adapter for `neon.tech` URLs and node-postgres for anything else. Access Prisma client via the singleton instance in `app/lib/prisma.ts`.

### API Endpoints

Use **Nuxt server routes** in `server/api/` directory. File-based routing automatically creates endpoints:

- `*.get.ts` for GET requests
- `*.post.ts` for POST requests
- `[id].get.ts` for dynamic routes

### Styling

Use **Tailwind CSS** utility classes. Nuxt UI components are pre-styled and customizable through Tailwind.
