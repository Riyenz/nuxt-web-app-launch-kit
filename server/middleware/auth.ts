import { getAuth } from '../utils/auth'

const PUBLIC_API_PREFIXES = ['/api/auth/', '/api/_nuxt_icon/']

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

function isPublicApiPath(path: string) {
  return PUBLIC_API_PREFIXES.some(prefix => path.startsWith(prefix))
}

export default defineEventHandler(async (event) => {
  const apiPaths = getApiPaths(event.path)

  if (apiPaths.length === 0 || apiPaths.every(isPublicApiPath)) {
    return
  }

  const session = await getAuth().api.getSession({ headers: event.headers })

  if (!session) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
})
