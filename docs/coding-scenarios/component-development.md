# Building UI

Every piece of UI is a Nuxt UI component, so the whole app looks the same and its look is set in one place.

## Rules

- Use a Nuxt UI component for anything a user sees or clicks: `UButton`, `UCard`, `UBadge`, `UAvatar`, `UFieldGroup`, `UInput`, `UTable`, `UDropdownMenu`, `UModal`. The full list is at <https://ui.nuxt.com/components>.
- Plain elements are for layout and text only: a `<div>` with flex, grid, gap or padding classes, headings and paragraphs.
- Don't create custom components in `app/components/`. Compose Nuxt UI components in the page.
- The one exception is Inspira UI. Copy an Inspira component from <https://inspira-ui.com> into `app/components/inspira/`, import `cn` from `~/lib/utils`, and use it with the folder prefix: `<InspiraMarquee>`. Copy only the components a page uses.
- A copy is owned code, so make it fit the app once instead of patching each call. Delete hard-coded colours so it takes the theme's, delete props no page passes, stop its animations under `prefers-reduced-motion`, and name boolean props with `is` like any other boolean (`isPathShown`, not upstream's `path`).
- Don't restyle one use of a component with classes. Change its look for the whole app in `app/app.config.ts`.
- If no Nuxt UI component fits, stop and ask before building one.

Lint enforces these rules in `app/`. It rejects raw `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`, `<form>`, `<label>`, `<table>`, `<hr>`, `<progress>`, `<kbd>` and `<dialog>` elements, any `class`, `style`, `:class`, `:style` or `:ui` on a Nuxt UI component other than `UIcon`, and any file in `app/components/` outside `inspira/`. Files in `app/components/inspira/` may use native elements and classes, but the comment and Tailwind rules still apply there. The rules live in `eslint.config.mjs`.

The app shell in `app/layouts/app.vue` shows the pattern: `UDashboardGroup` holds a `UDashboardSidebar` with `UNavigationMenu`s and a `UDashboardPanel` whose `UDashboardNavbar` is the top bar. Each page under `app/pages/app/` fills the panel's body.

## Workflow

1. Find the Nuxt UI component for the job.
2. Compose it in the page under `app/pages/`.
3. If every use needs a different look, change it in `app/app.config.ts`.
4. Validate: `pnpm run lint` and `pnpm run typecheck`.
5. Look at it: `pnpm shot <screen>`. See [App Screenshots](../screenshots.md).

## Example

`app/pages/app/dashboard.vue` builds its panels from `UCard`, its order list from `UTable`, `UAvatar` and `UBadge`, and its Revenue/Orders switch from `UTabs`. The card variant `flush` and the switch's look are set once in `app/app.config.ts`.

## Fetching Data

`useFetch` returns `status`, not `isPending`. Show each state with a Nuxt UI component:

```vue
<template>
  <USkeleton
    v-if="status === 'pending'"
    class="h-24"
  />
  <UAlert
    v-else-if="error"
    color="error"
    :title="error.message"
  />
  <div
    v-else
    class="grid gap-4"
  >
    <UCard
      v-for="user in users"
      :key="user.id"
    >
      <UUser
        :name="user.name ?? user.email"
        :description="user.email"
      />
    </UCard>
  </div>
</template>

<script lang="ts" setup>
const { data: users, status, error } = await useFetch('/api/users')
</script>
```
