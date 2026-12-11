import { PrismaNeon } from '@prisma/adapter-neon'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import { retryPreparedStatementRace } from './prepared-statement-race'

function isNeonUrl(url: string) {
  return /neon\.tech/i.test(url)
}

function resolvePostgresUrl(url: string) {
  if (!url.startsWith('prisma+postgres:')) {
    return url
  }

  const apiKey = new URL(url).searchParams.get('api_key')
  let databaseUrl: unknown

  if (apiKey) {
    try {
      databaseUrl = JSON.parse(Buffer.from(apiKey, 'base64url').toString('utf-8')).databaseUrl
    } catch {
      databaseUrl = undefined
    }
  }

  if (typeof databaseUrl !== 'string') {
    throw new Error(
      'DATABASE_URL is a prisma+postgres:// URL with no embedded Postgres connection string. '
      + 'For a local server, use the TCP URL that `prisma dev` prints (postgres://...); '
      + 'hosted Prisma Postgres is not supported by this adapter.'
    )
  }

  const parsed = new URL(databaseUrl)
  parsed.search = 'sslmode=disable'
  return parsed.toString()
}

function withPreparedStatementRetry(pool: pg.Pool) {
  const originalQuery = pool.query.bind(pool) as (...args: unknown[]) => Promise<unknown>

  pool.query = function queryWithRetry(...args: unknown[]) {
    if (typeof args[args.length - 1] === 'function') {
      return originalQuery(...args)
    }

    return retryPreparedStatementRace(function runQuery() {
      return originalQuery(...args)
    })
  } as typeof pool.query

  return pool
}

export function createDbAdapter(connectionString: string | undefined = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set')
  }

  if (isNeonUrl(connectionString)) {
    return new PrismaNeon({ connectionString })
  }

  const max = process.env.DB_POOL_MAX ? Number(process.env.DB_POOL_MAX) : 1
  const pool = withPreparedStatementRetry(new pg.Pool({
    connectionString: resolvePostgresUrl(connectionString),
    max
  }))
  const adapterPool = pool as unknown as ConstructorParameters<typeof PrismaPg>[0]
  return new PrismaPg(adapterPool, { disposeExternalPool: true })
}
