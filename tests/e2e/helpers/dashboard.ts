import type { Page } from '@playwright/test'
import { GREETINGS } from '../../../app/lib/showcase/dashboard'

export function dashboardGreeting(page: Page) {
  return page.getByRole('heading', { level: 1, name: new RegExp(`^(${GREETINGS.join('|')}), `) })
}
