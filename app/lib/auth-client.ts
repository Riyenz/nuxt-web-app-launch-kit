import { createAuthClient } from 'better-auth/client'

function createClient() {
  return createAuthClient({ baseURL: window.location.origin })
}

let client: ReturnType<typeof createClient> | undefined

export function getAuthClient() {
  client ??= createClient()
  return client
}
