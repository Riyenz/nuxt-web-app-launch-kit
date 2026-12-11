export default defineNitroPlugin(() => {
  const { databaseUrl } = useRuntimeConfig()

  if (databaseUrl) {
    process.env.DATABASE_URL = databaseUrl
  }
})
