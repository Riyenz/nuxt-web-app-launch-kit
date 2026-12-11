import { spawnSync } from 'node:child_process'
import { SHARED_DATABASE_REFS, getConnectionString, resolvePreviewBranch } from './preview-branch.mjs'

function getRequiredEnv(name) {
  const value = process.env[name]

  if (!value) {
    throw new Error(`${name} is required`)
  }

  return value
}

function run(command, args) {
  console.log(`\n> ${command} ${args.join(' ')}`)
  const result = spawnSync(command, args, { stdio: 'inherit', env: process.env })

  if (result.error) {
    throw result.error
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

async function resolveDatabaseUrl() {
  const environment = process.env.VERCEL_ENV
  const gitRef = process.env.VERCEL_GIT_COMMIT_REF

  if (environment === 'production') {
    console.log('Production build: using the stored DATABASE_URL')
    return { databaseUrl: getRequiredEnv('DATABASE_URL'), isOwnBranch: false }
  }

  if (!gitRef) {
    console.log('No VERCEL_GIT_COMMIT_REF: using the stored DATABASE_URL')
    return { databaseUrl: getRequiredEnv('DATABASE_URL'), isOwnBranch: false }
  }

  if (SHARED_DATABASE_REFS.includes(gitRef)) {
    console.log(`Branch "${gitRef}": using the shared development database`)
    return { databaseUrl: getRequiredEnv('DATABASE_URL'), isOwnBranch: false }
  }

  const projectId = getRequiredEnv('NEON_PROJECT_ID')
  const apiKey = getRequiredEnv('NEON_PREVIEW_API_KEY')
  const parentBranch = process.env.NEON_PARENT_BRANCH || 'development'

  console.log(`Preview build: resolving the Neon branch for "${gitRef}"`)
  const { branch, isCreated } = await resolvePreviewBranch(projectId, apiKey, gitRef, parentBranch)
  console.log(`${isCreated ? 'Created' : 'Reusing'} Neon branch "${branch.name}" (${branch.id})`)

  return { databaseUrl: await getConnectionString(projectId, apiKey, branch.id), isOwnBranch: true }
}

async function main() {
  const { databaseUrl, isOwnBranch } = await resolveDatabaseUrl()

  if (!databaseUrl) {
    throw new Error('Could not resolve a DATABASE_URL for this build')
  }

  process.env.DATABASE_URL = databaseUrl

  if (process.env.VERCEL_ENV !== 'production') {
    process.env.DIRECT_URL = databaseUrl.replace('-pooler', '')
  }

  if (isOwnBranch) {
    process.env.PREVIEW_DATABASE_URL = databaseUrl
  }

  run('prisma', ['generate'])
  run('nuxt', ['build'])
  run('node', ['scripts/ci/deploy-migrate.mjs'])
}

main().catch((error) => {
  console.error(`\n${error.message}`)
  process.exit(1)
})
