import { clerkMiddleware } from '@clerk/nuxt/server'

const PUBLIC_API_PATHS = new Set<string>([])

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
