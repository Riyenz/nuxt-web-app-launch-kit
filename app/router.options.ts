import type { RouterConfig } from '@nuxt/schema'

// Case-sensitive routes. Vue Router matches case-insensitively by default, while Nitro's route
// rules and app/middleware/auth.global.ts compare exactly, so `/APP/dashboard` would render
// the dashboard on the server with no sign-in check and no /app/** headers. It is a 404 now.
export default {
  sensitive: true
} satisfies RouterConfig
