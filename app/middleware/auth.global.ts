import { useAuth } from '@clerk/vue'

export default defineNuxtRouteMiddleware(async (to) => {
  if (!to.path.startsWith('/app')) {
    return
  }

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

  clerk?.openSignIn?.()

  return navigateTo('/')
})
