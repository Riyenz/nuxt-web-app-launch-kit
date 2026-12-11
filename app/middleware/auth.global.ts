export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server || !to.path.startsWith('/app')) return

  const authStore = useAuthStore()
  if (!authStore.isLoaded) await authStore.refresh().catch(() => {})

  if (!authStore.isSignedIn) {
    return navigateTo({ path: '/auth/sign-in', query: { redirect: to.fullPath } })
  }
})
