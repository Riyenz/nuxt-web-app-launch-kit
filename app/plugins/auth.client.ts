export default defineNuxtPlugin((nuxtApp) => {
  const authStore = useAuthStore()

  function refreshSession() {
    authStore.refresh().catch((error: unknown) => {
      console.error('Could not load the session.', error)
    })
  }

  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    if (!authStore.isLoaded) refreshSession()
  })

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshSession()
  })
})
