import { expect, test } from '@playwright/test'
import { signInAsOwner } from './helpers/auth'

test.describe('authentication', () => {
  test('a signed-in owner reaches the dashboard', async ({ page }) => {
    await signInAsOwner(page)

    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible()
  })

  test('the landing page renders for a signed-out visitor', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('link', { name: 'LaunchKit' }).first()).toBeVisible()
  })

  test('a signed-out visitor is sent from the dashboard back to the landing page', async ({ page }) => {
    await page.goto('/app/dashboard')

    // Waiting for the redirect is what makes this fail when the guard is missing: a bare
    // toBeHidden() passes on the blank page before the client app has rendered anything.
    await page.waitForURL(url => url.pathname === '/')
    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeHidden()
  })
})
