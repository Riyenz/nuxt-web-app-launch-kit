import type { Page } from '@playwright/test'

export function dashboardGreeting(page: Page) {
  return page.getByRole('heading', { level: 1, name: /^Good (morning|afternoon|evening), / })
}
