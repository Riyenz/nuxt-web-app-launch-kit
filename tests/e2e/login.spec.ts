import { expect, test, type Page } from '@playwright/test'
import { signInAsOwner, signInWithEmail } from './helpers/auth'
import { dashboardGreeting } from './helpers/dashboard'
import { QA_ACCOUNTS } from './helpers/qa-accounts.mjs'

async function signInThroughForm(page: Page, password = QA_ACCOUNTS.owner.password) {
  await page.getByLabel('Email').fill(QA_ACCOUNTS.owner.email)
  await page.getByRole('textbox', { name: 'Password' }).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('authentication', () => {
  test('a signed-in owner reaches the dashboard and stays there once the session loads', async ({ page }) => {
    await signInAsOwner(page)

    await expect(dashboardGreeting(page)).toBeVisible()
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveURL(url => url.pathname === '/app/dashboard')
  })

  test('a signed-in owner on the landing page gets the dashboard buttons without a hydration error', async ({ page }) => {
    const hydrationErrors: string[] = []
    page.on('console', (message) => {
      if (/hydration/i.test(message.text())) hydrationErrors.push(message.text())
    })
    await signInWithEmail(page, QA_ACCOUNTS.owner.email)

    await page.goto('/')

    await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toHaveAttribute('href', '/app/dashboard')
    await expect(page.getByRole('link', { name: 'Open dashboard' }).first()).toHaveAttribute('href', '/app/dashboard')
    await expect(page.getByRole('link', { name: 'Sign in' })).toHaveCount(0)
    await page.waitForLoadState('networkidle')
    expect(hydrationErrors).toEqual([])
  })

  test('the landing page renders for a signed-out visitor', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('link', { name: 'Stockroom', exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Start free trial' }).first()).toHaveAttribute('href', '/auth/sign-up')
  })

  test('a signed-out visit to the dashboard lands on sign-in', async ({ page }) => {
    await page.goto('/app/dashboard')

    await expect(page).toHaveURL(url => url.pathname === '/auth/sign-in' && url.searchParams.get('redirect') === '/app/dashboard')
    await expect(dashboardGreeting(page)).toBeHidden()
  })

  test('app paths are case-sensitive, so no casing skips the guard', async ({ page }) => {
    await page.goto('/APP/dashboard')

    await expect(page.getByRole('heading', { name: '404', level: 1 })).toBeVisible()
    await expect(dashboardGreeting(page)).toBeHidden()
  })

  test('signing in through the form returns to the page that asked', async ({ page }) => {
    await page.goto('/auth/sign-in?redirect=/app/dashboard')
    await signInThroughForm(page)

    await expect(dashboardGreeting(page)).toBeVisible()
  })

  test('a wrong password shows the error and stays on sign-in', async ({ page }) => {
    await page.goto('/auth/sign-in')
    await signInThroughForm(page, 'not-the-password')

    await expect(page.getByText(/invalid email or password/i)).toBeVisible()
    await expect(page).toHaveURL(/\/auth\/sign-in/)
  })

  test('signing out from the menu ends the session in every open tab', async ({ page, context }) => {
    await page.goto('/auth/sign-in?redirect=/app/dashboard')
    await signInThroughForm(page)
    await expect(dashboardGreeting(page)).toBeVisible()

    const otherTab = await context.newPage()
    await otherTab.goto('/app/dashboard')
    await expect(dashboardGreeting(otherTab)).toBeVisible()

    await page.getByRole('button', { name: QA_ACCOUNTS.owner.name }).click()
    await page.getByRole('menuitem', { name: 'Sign out' }).click()
    await expect(page).toHaveURL(/\/auth\/sign-in/)

    await otherTab.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
    await expect(otherTab).toHaveURL(/\/auth\/sign-in/)
  })
})

test.describe('sign-up', () => {
  const password = 'e2e-sign-up-password'

  test('a visitor who passes the bot check signs up and lands on the dashboard', async ({ page }) => {
    await page.goto('/auth/sign-up?redirect=/app/dashboard')
    await page.getByLabel('Name').fill('E2E Sign-up')
    await page.getByLabel('Email').fill(`e2e+sign-up-${Date.now()}@example.com`)
    await page.getByRole('textbox', { name: 'Password' }).fill(password)

    const submit = page.getByRole('button', { name: 'Sign up' })
    await expect(submit).toBeEnabled()
    await submit.click()

    await expect(dashboardGreeting(page)).toBeVisible()
  })

  test('the server refuses a sign-up that skipped the bot check', async ({ request, baseURL }) => {
    const email = `e2e+no-captcha-${Date.now()}@example.com`
    const headers = { origin: new URL(baseURL!).origin }

    const signUp = await request.post('/api/auth/sign-up/email', { data: { email, password, name: 'Bot' }, headers })
    expect(signUp.status()).toBe(400)

    const signIn = await request.post('/api/auth/sign-in/email', { data: { email, password }, headers })
    expect(signIn.status()).toBe(401)
  })
})
