import { test as setup } from '@playwright/test'
import { AUTH_ROLES, authStatePath, captureSession } from './helpers/auth'

for (const [role, emailAddress] of Object.entries(AUTH_ROLES)) {
  setup(`authenticate as ${role}`, async ({ page }) => {
    await captureSession(page, emailAddress, authStatePath(role as keyof typeof AUTH_ROLES))
  })
}
