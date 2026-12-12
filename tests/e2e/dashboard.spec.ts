import { expect, test } from '@playwright/test'
import { signInAsOwner } from './helpers/auth'
import { dashboardGreeting } from './helpers/dashboard'
import { QA_ACCOUNTS } from './helpers/qa-accounts.mjs'

test.describe('dashboard', () => {
  test('greets the owner by first name and shows the shop numbers', async ({ page }) => {
    await signInAsOwner(page)

    await expect(dashboardGreeting(page)).toHaveText(new RegExp(`, ${QA_ACCOUNTS.owner.name.split(' ')[0]}$`))
    await expect(page.getByText('Store visitors')).toBeVisible()
    await expect(page.getByText('Recent orders')).toBeVisible()
  })

  test('the Orders switch redraws the chart by day', async ({ page }) => {
    await signInAsOwner(page)

    await expect(page.getByText('Best day: Dec 6, $2,950')).toBeVisible()
    await page.getByRole('tab', { name: 'Orders' }).click()
    await expect(page.getByText('Best day: Dec 6, 75 orders')).toBeVisible()
  })

  test('the bell opens the notifications panel', async ({ page }) => {
    await signInAsOwner(page)

    await page.getByRole('button', { name: 'Notifications' }).click()
    await expect(page.getByRole('dialog', { name: 'Notifications' })).toBeVisible()
  })
})
