import { clerkMiddleware } from '@clerk/nuxt/server'

// Every API route needs a signed-in user unless it is listed here, so a new route cannot
// ship public by accident. Add a path here, e.g. '/api/health', to make it public.
const PUBLIC_API_PATHS = new Set<string>([])

// The router matches the raw path, while a proxy in front of it may resolve `..` first. So a
// request is read both ways, slashes collapsed, decoded and lower-cased, and it is an API
// request if either reading is: `/api/..`, `/x/../api/users`, `//API/users` and
// `/%61pi/users` are all guarded. A path that will not decode is guarded too.
function getApiPaths(requestPath: string) {
  const rawPath = requestPath.split('?')[0]!.replace(/[/\\]+/g, '/')
  const resolvedPath = new URL(rawPath, 'http://localhost').pathname
  const paths = new Set<string>()

  for (const path of [rawPath, resolvedPath]) {
    let decoded: string

    try {
      decoded = decodeURIComponent(path).toLowerCase()
    } catch {
      decoded = '/api/'
    }

    if (/^\/api(?:\/|$)/.test(decoded)) {
      paths.add(decoded)
    }
  }

  return [...paths]
}

// Registered here rather than by the Clerk module (skipServerMiddleware in nuxt.config.ts)
// so the session is resolved before the check below runs.
export default clerkMiddleware((event) => {
  const apiPaths = getApiPaths(event.path)

  if (apiPaths.length === 0 || apiPaths.every(path => PUBLIC_API_PATHS.has(path))) {
    return
  }

  const { userId } = event.context.auth()

  if (!userId) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
})
