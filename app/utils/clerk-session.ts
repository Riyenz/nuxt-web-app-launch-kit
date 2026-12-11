import { useClerk } from '@clerk/vue'

// Clerk resolves the session in the browser a moment after the app boots. A guard that
// lets a navigation through while the session is still loading never gets a second look,
// so it has to wait for Clerk before it decides.
const CLERK_TIMEOUT_MS = 10_000
const CLERK_HANDLE_POLL_MS = 100

type ClerkStatus = 'loading' | 'ready' | 'degraded' | 'error'

export interface ClerkSessionHandle {
  loaded?: boolean
  isSignedIn?: boolean
  user?: unknown
  on?: (event: 'status', handler: (status: ClerkStatus) => void) => void
  off?: (event: 'status', handler: (status: ClerkStatus) => void) => void
  openSignIn?: () => void
}

// `useAuth()` refs are only wired to live Clerk state when a component resolved them. A
// navigation started from a plugin watcher (the redirect out of the sign-in modal) sees
// them frozen at "not loaded". The Clerk instance on window carries the same facts and is
// always live.
function readClerkSession(clerkRef: ReturnType<typeof useClerk>): ClerkSessionHandle | null {
  const fromWindow = (window as unknown as { Clerk?: ClerkSessionHandle }).Clerk
  return fromWindow ?? (clerkRef.value as ClerkSessionHandle | null | undefined) ?? null
}

export async function waitForClerkHandle() {
  // useClerk() reads the Vue app's injection context, which is gone after the first await.
  const clerkRef = useClerk()
  const startedAt = Date.now()

  while (Date.now() - startedAt < CLERK_TIMEOUT_MS) {
    const clerk = readClerkSession(clerkRef)
    if (clerk) {
      return clerk
    }

    await new Promise(function wait(resolve) {
      setTimeout(resolve, CLERK_HANDLE_POLL_MS)
    })
  }

  return null
}

export function waitForClerkLoad(clerk: ClerkSessionHandle) {
  if (clerk.loaded) {
    return Promise.resolve()
  }

  return new Promise<void>(function waitForStatus(resolve) {
    // If Clerk never answers, stop waiting: the caller treats the visitor as signed out.
    const timer = setTimeout(finish, CLERK_TIMEOUT_MS)
    clerk.on?.('status', onStatus)

    function onStatus(status: ClerkStatus) {
      if (status !== 'loading') {
        finish()
      }
    }

    function finish() {
      clerk.off?.('status', onStatus)
      clearTimeout(timer)
      resolve()
    }
  })
}

export function isClerkSignedIn(clerk: ClerkSessionHandle) {
  return clerk.isSignedIn ?? Boolean(clerk.user)
}
