export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()

  function refreshSession() {
    authStore.refresh().catch((error: unknown) => {
      console.error('Could not load the session.', error)
    })
  }

  if (!authStore.isLoaded) refreshSession()

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshSession()
  })
})
