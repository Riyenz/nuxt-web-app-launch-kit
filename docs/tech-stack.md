# Tech Stack

**Read this when**: You need to understand what technologies are used in this project, their versions, or which libraries to use for specific features.

## Core Stack

- **Framework**: Nuxt 4, with `@nuxt/schema` declared alongside it
- **Node**: 22.13 or newer (`engines`), the version CI and Vercel run
- **UI Library**: Nuxt UI (with Tailwind CSS)
- **Authentication**: Better Auth (`better-auth`), self-hosted inside the Nuxt app, with Cloudflare Turnstile as the bot check on sign-up
- **Client State**: Pinia (@pinia/nuxt)
- **Database ORM**: Prisma with PostgreSQL (Neon adapter when deployed, node-postgres locally)
- **Package Manager**: pnpm
- **Linting**: ESLint with Nuxt ESLint module
- **Type Checking**: TypeScript with vue-tsc

Exact package versions live in `package.json`.

### Why `@nuxt/schema` is a direct dependency

`@nuxt/ui` depends on an exact `@nuxt/schema` of its own. `.npmrc`
sets `shamefully-hoist=true`, so only one copy can sit in the
top-level `node_modules`, and pnpm was hoisting that copy instead of the one Nuxt ships with.

The module types Nuxt generates in `.nuxt/` then augment the wrong copy, and
`nuxt.config.ts` fails with `TS2349: This expression is not callable. Type
'DefineNuxtConfig' has no call signatures`.

A direct dependency always wins the top-level slot, so declaring `@nuxt/schema` pins it to
Nuxt's own version and keeps every config key type-checked. **Bump the two together** — move
`nuxt` without `@nuxt/schema` and the error comes back on the next install.

## When to Use Each Technology

### UI Components

Build every UI element from **Nuxt UI** components. Never hand-build buttons, cards or badges, and don't add custom components. The one exception is the Inspira UI copies in `app/components/inspira/`. See [Building UI](coding-scenarios/component-development.md). The app-level color scheme is:

- Primary: indigo
- Secondary: indigo
- Neutral: slate

### Authentication

Use **Better Auth** for all authentication. It runs inside the app: `server/utils/auth.ts` configures it (`getAuth()`) and `server/api/auth/[...all].ts` mounts it. The browser client is `app/lib/auth-client.ts`. Signed-in state lives in the Pinia store `app/stores/auth.ts`. In components and pages, call `useAuthStore()` (`user`, `isLoaded`, `isSignedIn`, `refresh`, `signIn`, `signUp`, `signOut`); do not call the client directly. `app/plugins/auth.client.ts` loads the session once hydration ends (`app:suspense:resolve`) and again when the tab becomes visible. Until then the store reads signed out, so every page hydrates against the same markup the server sent and then switches to the signed-in buttons. Read `isSignedIn` from the store directly; a page needs no hydration guard of its own. Users and sessions are Prisma models in the app's own database (`AuthUser`, `AuthSession`, `AuthAccount`, `AuthVerification`, `AuthRateLimit`).

Sign-up is guarded by Cloudflare Turnstile (rendered by `app/composables/useTurnstile.ts`, used by `app/pages/auth/sign-up.vue`; the server's captcha plugin checks the `x-captcha-response` header on `/sign-up/email`). Configuration requires the `BETTER_AUTH_SECRET`, `NUXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` environment variables. Email verification and password reset are not set up; both need an email sender.

### Client State

Use **Pinia** for state that more than one component reads or changes. Each store is a
setup store in `app/stores/<name>.ts`, exported as `use<Name>Store`, and Nuxt auto-imports
it. State that only one component uses stays a local `ref` in that component. Data from
`useFetch` stays in the page that fetched it until a second component needs it.

`app/stores/notifications.ts`, without its sample data:

```ts
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useNotificationsStore = defineStore('notifications', () => {
  const items = ref<AppNotification[]>([])

  const unreadCount = computed(() => items.value.filter(n => n.isUnread).length)

  function markAllRead() {
    items.value = items.value.map(n => ({ ...n, isUnread: false }))
  }

  return { items, unreadCount, markAllRead }
})
```

In a component, read state through `storeToRefs()` so it stays reactive, and call actions
on the store itself:

```ts
const notificationsStore = useNotificationsStore()
const { items, unreadCount } = storeToRefs(notificationsStore)

notificationsStore.markAllRead()
```

Lint enforces this in `app/`. It rejects `useState`, `defineStore` outside `app/stores/`,
an options store, and a module-level `ref` or `reactive` in a `.ts` file, which is a
hand-rolled store.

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

Use **Tailwind CSS** utility classes for layout and spacing. A component's look lives in `app/app.config.ts`, not in classes on one use of it.
