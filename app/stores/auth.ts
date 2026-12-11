import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { getAuthClient } from '~/lib/auth-client'

export type AuthUser = {
  id: string
  name: string
  email: string
  image: string | null
}

type SessionUser = { id: string, name: string, email: string, image?: string | null }

type AuthCallResult<T> = { data: T | null, error: { message?: string } | null }

const GENERIC_ERROR = 'Something went wrong. Try again.'

function toAuthUser(user: SessionUser): AuthUser {
  return { id: user.id, name: user.name, email: user.email, image: user.image ?? null }
}

async function settle<T>(call: () => Promise<AuthCallResult<T>>): Promise<{ data: T } | { message: string }> {
  try {
    const { data, error } = await call()
    if (error || !data) return { message: error?.message || GENERIC_ERROR }
    return { data }
  } catch (error) {
    console.error(error)
    return { message: GENERIC_ERROR }
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const isLoaded = ref(false)
  const isSignedIn = computed(() => user.value !== null)
  let latestChange = 0

  function setUser(nextUser: AuthUser | null) {
    latestChange++
    user.value = nextUser
    isLoaded.value = true
  }

  async function refresh() {
    const change = ++latestChange
    try {
      const { data } = await getAuthClient().getSession()
      if (change === latestChange) user.value = data?.user ? toAuthUser(data.user) : null
    } finally {
      isLoaded.value = true
    }
  }

  async function startSession(call: () => Promise<AuthCallResult<{ user: SessionUser }>>) {
    const result = await settle(call)
    if ('message' in result) return result.message

    setUser(toAuthUser(result.data.user))
    return null
  }

  function signIn(email: string, password: string) {
    return startSession(() => getAuthClient().signIn.email({ email, password }))
  }

  function signUp(name: string, email: string, password: string, captchaToken: string) {
    return startSession(() => getAuthClient().signUp.email(
      { name, email, password },
      { headers: { 'x-captcha-response': captchaToken } }
    ))
  }

  async function signOut() {
    const result = await settle(() => getAuthClient().signOut())
    if ('message' in result) return result.message

    setUser(null)
    return null
  }

  return { user, isLoaded, isSignedIn, refresh, signIn, signUp, signOut }
})
