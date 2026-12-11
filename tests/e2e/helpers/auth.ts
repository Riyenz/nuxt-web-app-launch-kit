import fs from 'node:fs'
import path from 'node:path'
import { clerk } from '@clerk/testing/playwright'
import { expect, type BrowserContext, type Page } from '@playwright/test'
import { OWNER_EMAIL } from './test-data'

export const AUTH_ROLES = {
  owner: OWNER_EMAIL
} as const

export type AuthRole = keyof typeof AUTH_ROLES

const authDir = path.join(process.cwd(), 'tests', 'e2e', '.auth')

export function authStatePath(role: AuthRole) {
  return path.join(authDir, `${role}.json`)
}

const emailToRole = new Map<string, AuthRole>(
  Object.entries(AUTH_ROLES).map(([role, email]) => [email, role as AuthRole])
)

interface StoredState {
  cookies?: Parameters<BrowserContext['addCookies']>[0]
  origins?: Array<{ localStorage?: Array<{ name: string, value: string }> }>
}

export async function captureSession(page: Page, emailAddress: string, statePath: string) {
  await page.goto('/', { waitUntil: 'commit' })
  await clerk.loaded({ page })
  await clerk.signIn({ page, emailAddress })
  await page.goto('/', { waitUntil: 'commit' })
  await clerk.loaded({ page })
  fs.mkdirSync(path.dirname(statePath), { recursive: true })
  await page.context().storageState({ path: statePath })
}

async function applyStoredSession(page: Page, role: AuthRole) {
  const statePath = authStatePath(role)

  if (!fs.existsSync(statePath)) {
    throw new Error(
      `No captured session at ${statePath}. The 'setup' project mints it — run the suite through playwright.config.ts rather than a bare \`playwright test <file>\`.`
    )
  }

  const state = JSON.parse(fs.readFileSync(statePath, 'utf8')) as StoredState

  if (state.cookies?.length) {
    await page.context().addCookies(state.cookies)
  }

  const entries = state.origins?.flatMap(origin => origin.localStorage ?? []) ?? []
  if (entries.length) {
    await page.addInitScript((items) => {
      for (const { name, value } of items) {
        try {
          window.localStorage.setItem(name, value)
        } catch {}
      }
    }, entries)
  }
}

export async function signInWithEmail(page: Page, emailAddress: string) {
  const role = emailToRole.get(emailAddress)
  if (!role) {
    throw new Error(`No captured session for ${emailAddress}. Add it to AUTH_ROLES.`)
  }

  await applyStoredSession(page, role)
  await page.goto('/', { waitUntil: 'commit' })
  await clerk.loaded({ page })
}

async function signIn(page: Page, emailAddress: string, destination: string | RegExp) {
  await signInWithEmail(page, emailAddress)
  await page.goto(typeof destination === 'string' ? destination : '/app/dashboard', {
    waitUntil: 'commit'
  })
  await expect(page).toHaveURL(destination)
}

export async function signInAsOwner(page: Page) {
  await signIn(page, OWNER_EMAIL, /\/app\/dashboard/)
}
