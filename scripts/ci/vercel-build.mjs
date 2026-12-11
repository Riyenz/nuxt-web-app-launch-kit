// The whole Vercel build, in one process.
//
// A preview build creates its own Neon branch before anything reads DATABASE_URL, so the
// database always exists before the build that uses it. There is no second system to race:
// the process that needs the database is the process that makes it. Environment does not
// survive between `&&` steps in a shell build command, which is why generate, migrate and
// build are spawned from here rather than chained in vercel.json.

import { spawnSync } from 'node:child_process'
// A push to develop deploys the shared development database on purpose (SHARED_DATABASE_REFS).
// It is also the only writer of that database now that migrations run inside this build.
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

  // prisma.config.ts reads these on load, and migrate deploy runs against DIRECT_URL when it
  // is set. Outside production it must follow the database this build resolved: a stored
  // DIRECT_URL shared across environments would otherwise send a preview's migrations to it.
  process.env.DATABASE_URL = databaseUrl

  if (process.env.VERCEL_ENV !== 'production') {
    process.env.DIRECT_URL = databaseUrl.replace('-pooler', '')
  }

  // Only a branch this build created is baked into the deployment. Production and the `develop`
  // preview keep their stored variable, so the production password never enters the build output
  // and stays rotatable without a rebuild. See nuxt.config.ts runtimeConfig.databaseUrl.
  if (isOwnBranch) {
    process.env.PREVIEW_DATABASE_URL = databaseUrl
  }

  // Build before migrating: a build that fails must leave the database on the schema the
  // live deployment still expects.
  run('prisma', ['generate'])
  run('nuxt', ['build'])
  run('node', ['scripts/ci/deploy-migrate.mjs'])
}

main().catch((error) => {
  console.error(`\n${error.message}`)
  process.exit(1)
})
