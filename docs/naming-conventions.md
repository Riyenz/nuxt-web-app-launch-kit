# Naming Conventions

**Read this when**: You're writing new code and need to name variables, functions, or follow the project's code style.

## Boolean Variables

**IMPORTANT**: Always use the `is` prefix for boolean variables, never use `has`.

```typescript
// ✅ Correct
const isLoading = true;
const isAuthenticated = false;
const isVisible = ref(false);

// ❌ Incorrect
const hasLoading = true;
const hasAuthenticated = false;
const loading = true; // Missing prefix
```

## Functions

**IMPORTANT**: Always use function declarations instead of arrow functions.

```typescript
// ✅ Correct
function doSomething() {
  return "something";
}

// ❌ Incorrect
const doSomething = () => "something";
```

## Icons

**IMPORTANT**: Always use the `hugeicons:iconname` format for icon references, never use the `i-hugeicons-iconname` format.

```vue
<!-- ✅ Correct -->
<UButton icon="hugeicons:arrow-right" />
<UIcon name="hugeicons:database" />
:icon="'hugeicons:lock-password'"

<!-- ❌ Incorrect -->
<UButton icon="i-hugeicons-arrow-right" />
<UIcon name="i-hugeicons-database" />
:icon="'i-hugeicons-lock-password'"
```

## Comments

**IMPORTANT**: Don't write comments in code. A name, a type or a test says it instead, and none of them go stale.

```typescript
// ❌ Incorrect
// Retry because PGlite shares one session between connections
const max = 1

// ✅ Correct
const PGLITE_SHARED_SESSION_POOL_MAX = 1
```

Only directives that a tool reads stay: `// @ts-check`, `eslint-disable` and `@ts-expect-error`. The `launch-kit/no-comments` lint rule (`eslint-rules/no-comments.mjs`) rejects every other comment in JavaScript, TypeScript and Vue files, and `pnpm lint --fix` deletes them.

See [agent-workflow.md](agent-workflow.md) for the complete validation workflow.
