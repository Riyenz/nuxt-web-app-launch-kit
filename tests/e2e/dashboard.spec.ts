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

    await expect(page.getByText('Revenue by day')).toBeVisible()
    await expect(page.getByText('Dec 6 · $2,950')).toBeVisible()
    await page.getByRole('tab', { name: 'Orders' }).click()
    await expect(page.getByText('Orders by day')).toBeVisible()
    await expect(page.getByText('Dec 6 · 75 orders')).toBeVisible()
    await expect(page.getByText('Best day: Dec 6, 75 orders')).toBeVisible()
  })

  test('the bell says how many notifications are unread and opens the panel', async ({ page }) => {
    await signInAsOwner(page)

    await page.getByRole('button', { name: 'Notifications, 2 unread' }).click()
    const panel = page.getByRole('dialog', { name: 'Notifications' })
    await expect(panel).toBeVisible()
    await panel.getByRole('button', { name: 'Mark all read' }).click()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Notifications', exact: true })).toBeVisible()
  })
})
