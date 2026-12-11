#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const GREEN = '\x1b[32m'
const RED = '\x1b[31m'
const YELLOW = '\x1b[33m'
const RESET = '\x1b[0m'
const BOLD = '\x1b[1m'

function printStatus(color, symbol, label, hint) {
  console.log(`  ${color}${symbol}${RESET} ${label}${hint ? `\n    → ${hint}` : ''}`)
}

function pass(label) {
  printStatus(GREEN, '✓', label)
}

function fail(label, hint) {
  printStatus(RED, '✗', label, hint)
}

function warn(label, hint) {
  printStatus(YELLOW, '~', label, hint)
}

function loadEnv(filePath) {
  const env = {}
  if (!existsSync(filePath)) return env
  for (const line of readFileSync(filePath, 'utf-8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx === -1) continue
    const key = trimmed.slice(0, idx)
    let value = trimmed.slice(idx + 1)
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith('\'') && value.endsWith('\''))) {
      value = value.slice(1, -1)
    }
    env[key] = value
  }
  return env
}

async function checkNeonApi(projectId, apiKey) {
  const res = await fetch(`https://console.neon.tech/api/v2/projects/${projectId}`, {
    headers: { Authorization: `Bearer ${apiKey}` }
  })
  return res.ok
}

async function main() {
  console.log(`\n${BOLD}Project health check${RESET}\n`)

  const envPath = resolve(process.cwd(), '.env')
  let isHealthy = true

  if (!existsSync(envPath)) {
    fail('.env file not found', 'Run: cp .env.example .env')
    console.log(`\n${RED}Create .env first, then re-run make doctor.${RESET}\n`)
    process.exit(1)
  }
  pass('.env file exists')

  const env = { ...loadEnv(envPath), ...process.env }

  console.log(`\n${BOLD}Required (local dev)${RESET}`)

  const requiredChecks = [
    {
      key: 'DATABASE_URL',
      hint: 'Run `make db-local` for a local PGlite database, or get a Neon string from console.neon.tech → Project → Connection Details',
      validate: v => v.startsWith('postgresql://') || v.startsWith('postgres://') || v.startsWith('prisma+postgres://'),
      validationHint: 'Must start with postgresql://, postgres://, or prisma+postgres://',
      label: () => 'DATABASE_URL'
    },
    {
      key: 'BETTER_AUTH_SECRET',
      hint: 'Generate one with `openssl rand -base64 32`',
      validate: v => v.length >= 32,
      validationHint: 'Must be at least 32 characters',
      label: () => 'BETTER_AUTH_SECRET'
    },
    {
      key: 'NUXT_PUBLIC_TURNSTILE_SITE_KEY',
      hint: 'Copy the Turnstile test key from .env.example, or a real one from the Cloudflare dashboard',
      validate: v => v.length > 0,
      validationHint: 'Must not be empty',
      label: () => 'NUXT_PUBLIC_TURNSTILE_SITE_KEY'
    },
    {
      key: 'TURNSTILE_SECRET_KEY',
      hint: 'Copy the Turnstile test key from .env.example, or a real one from the Cloudflare dashboard',
      validate: v => v.length > 0,
      validationHint: 'Must not be empty',
      label: () => 'TURNSTILE_SECRET_KEY'
    }
  ]

  for (const { key, hint, validate, validationHint, label } of requiredChecks) {
    const value = env[key]
    if (!value) {
      fail(`${key} not set`, hint)
      isHealthy = false
    } else if (!validate(value)) {
      fail(`${key} invalid format`, validationHint)
      isHealthy = false
    } else {
      pass(label(value))
    }
  }

  console.log(`\n${BOLD}Optional (preview databases)${RESET}`)

  const neonProjectId = env.NEON_PROJECT_ID
  const neonApiKey = env.NEON_API_KEY
  const neonPreviewApiKey = env.NEON_PREVIEW_API_KEY
  const neonParentBranch = env.NEON_PARENT_BRANCH || 'development'

  if (!neonProjectId || !neonApiKey) {
    warn(
      'Neon cleanup not configured',
      'Set NEON_PROJECT_ID and NEON_API_KEY so a closed pull request can release its preview database (local dev uses PGlite and needs neither)'
    )
  } else {
    pass(`NEON_PROJECT_ID (${neonProjectId})`)
    pass('NEON_API_KEY')
    pass(`NEON_PARENT_BRANCH (${neonParentBranch})`)

    process.stdout.write(`  Checking Neon API connectivity...`)
    const isNeonReachable = await checkNeonApi(neonProjectId, neonApiKey).catch(() => false)
    if (isNeonReachable) {
      console.log(` ${GREEN}✓${RESET}`)
    } else {
      console.log(` ${RED}✗${RESET}`)
      warn('Neon API unreachable or invalid credentials', 'Verify NEON_PROJECT_ID and NEON_API_KEY at console.neon.tech')
    }
  }

  if (!neonPreviewApiKey) {
    warn(
      'NEON_PREVIEW_API_KEY not set',
      'The Vercel preview build needs a project-scoped Neon API key. Local dev does not.'
    )
  } else {
    pass('NEON_PREVIEW_API_KEY')
  }

  console.log('')
  if (!isHealthy) {
    console.log(`${RED}Some checks failed. Fix the issues above and re-run make doctor.${RESET}\n`)
    process.exit(1)
  } else {
    console.log(`${GREEN}All required checks passed. Run make dev to start.${RESET}\n`)
  }
}

main()
