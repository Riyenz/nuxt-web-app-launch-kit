import { useAuth } from '@clerk/vue'

// Global rather than named: middleware listed in a layout's `definePageMeta` never runs,
// because that macro only works in page components. Every route under /app needs a
// signed-in user. API routes are guarded separately in server/middleware/clerk.ts.
export default defineNuxtRouteMiddleware(async (to) => {
  if (!to.path.startsWith('/app')) {
    return
  }

  // /app/** is client-rendered (routeRules), so this branch only matters if that changes.
  // On the server Clerk reads the session from the request, so there is nothing to wait for.
  if (import.meta.server) {
    const { isSignedIn } = useAuth()
    return isSignedIn.value ? undefined : navigateTo('/')
  }

  const clerk = await waitForClerkHandle()

  if (clerk) {
    await waitForClerkLoad(clerk)

    if (isClerkSignedIn(clerk)) {
      return
    }
  }

  // Signing in is a Clerk modal on the landing page, not a route of its own, so send the
  // visitor there with the modal already open.
  clerk?.openSignIn?.()

  return navigateTo('/')
})
