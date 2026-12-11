import { defineConfig, devices } from '@playwright/test'

const playwrightPort = process.env.PLAYWRIGHT_PORT || '3000'
const playwrightBaseURL = `http://localhost:${playwrightPort}`
const isCI = !!process.env.CI

const READ_ONLY_GROUP = [
  'dashboard.spec.ts',
  'users-api.spec.ts'
]
const LOGIN_GROUP = ['login.spec.ts']

export default defineConfig({
  testDir: './tests/e2e',
  globalSetup: './tests/e2e/global-setup.ts',
  workers: isCI ? 4 : 1,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['html'], ['list']] : 'list',
  expect: { timeout: 15_000 },
  use: {
    baseURL: playwrightBaseURL,
    trace: 'on-first-retry'
  },
  webServer: {
    command: isCI
      ? 'node .output/server/index.mjs'
      : `pnpm dev --port ${playwrightPort}`,
    url: playwrightBaseURL,
    reuseExistingServer: !isCI,
    timeout: 180_000,
    env: {
      NODE_OPTIONS: '--max-old-space-size=8192',
      PORT: playwrightPort
    }
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      timeout: 120_000,
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'read-only',
      testMatch: READ_ONLY_GROUP,
      workers: 1,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'login',
      testMatch: LOGIN_GROUP,
      workers: 1,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'] }
    }
  ]
})
