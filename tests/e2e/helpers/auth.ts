import fs from 'node:fs'
import path from 'node:path'
import { expect, type BrowserContext, type Page } from '@playwright/test'
import { QA_ACCOUNTS, signInQaAccount } from './qa-accounts.mjs'

export type AuthRole = keyof typeof QA_ACCOUNTS

export const AUTH_ROLES = Object.keys(QA_ACCOUNTS) as AuthRole[]

const authDir = path.join(process.cwd(), 'tests', 'e2e', '.auth')

export function authStatePath(role: AuthRole) {
  return path.join(authDir, `${role}.json`)
}

const emailToRole = new Map<string, AuthRole>(
  AUTH_ROLES.map(role => [QA_ACCOUNTS[role].email, role])
)

interface StoredState {
  cookies?: Parameters<BrowserContext['addCookies']>[0]
}

export async function captureSession(page: Page, role: AuthRole, baseURL: string) {
  await signInQaAccount(page.context().request, baseURL, QA_ACCOUNTS[role])
  const statePath = authStatePath(role)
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
}

export async function signInWithEmail(page: Page, emailAddress: string) {
  const role = emailToRole.get(emailAddress)
  if (!role) {
    throw new Error(`No captured session for ${emailAddress}. Add it to QA_ACCOUNTS.`)
  }

  await applyStoredSession(page, role)
}

async function signIn(page: Page, emailAddress: string, destination: string | RegExp) {
  await signInWithEmail(page, emailAddress)
  await page.goto(typeof destination === 'string' ? destination : '/app/dashboard', {
    waitUntil: 'commit'
  })
  await expect(page).toHaveURL(destination)
}

export async function signInAsOwner(page: Page) {
  await signIn(page, QA_ACCOUNTS.owner.email, /\/app\/dashboard/)
}
