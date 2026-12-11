#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs'

const ENV = '.env'
const EXAMPLE = '.env.example'
const IGNORE = new Set([
  'DOTENV_PUBLIC_KEY_EXAMPLE',
  'DOTENV_PRIVATE_KEY_EXAMPLE',
  'SHADOW_DATABASE_URL'
])

if (!existsSync(ENV) || !existsSync(EXAMPLE)) process.exit(0)

function keyNames(path) {
  return new Set(
    readFileSync(path, 'utf8')
      .split('\n')
      .map(line => line.match(/^([A-Za-z_][A-Za-z0-9_]*)=/)?.[1])
      .filter(key => key && !IGNORE.has(key))
  )
}

const envKeys = keyNames(ENV)
const exampleKeys = keyNames(EXAMPLE)
const missing = [...envKeys].filter(key => !exampleKeys.has(key))

if (missing.length > 0) {
  console.warn('\n⚠️  .env has variables not in .env.example:')
  for (const key of missing) console.warn(`     - ${key}`)
  console.warn('   Run `pnpm env:sync` and commit .env.example so other machines get them.\n')
}

process.exit(0)
