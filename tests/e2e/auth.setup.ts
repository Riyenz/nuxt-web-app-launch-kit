import { test as setup } from '@playwright/test'
import { AUTH_ROLES, captureSession } from './helpers/auth'

for (const role of AUTH_ROLES) {
  setup(`authenticate as ${role}`, async ({ page, baseURL }) => {
    await captureSession(page, role, baseURL!)
  })
}
