import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { captcha } from 'better-auth/plugins'
import { prisma } from '../../app/lib/prisma'

function allowedHosts() {
  if (!process.env.VERCEL) return ['localhost:*', '127.0.0.1:*']

  return [
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_URL
  ].filter((host): host is string => Boolean(host))
}

function createAuth() {
  return betterAuth({
    baseURL: { allowedHosts: allowedHosts() },
    database: prismaAdapter(prisma, { provider: 'postgresql' }),
    emailAndPassword: { enabled: true },
    user: { modelName: 'authUser' },
    session: { modelName: 'authSession' },
    account: { modelName: 'authAccount' },
    verification: { modelName: 'authVerification' },
    rateLimit: {
      storage: 'database',
      modelName: 'authRateLimit',
      customRules: {
        '/sign-in/email': { window: 60, max: 10 },
        '/sign-up/email': { window: 60, max: 5 }
      }
    },
    plugins: [
      captcha({
        provider: 'cloudflare-turnstile',
        secretKey: process.env.TURNSTILE_SECRET_KEY ?? '',
        endpoints: ['/sign-up/email']
      })
    ]
  })
}

let auth: ReturnType<typeof createAuth> | undefined

export function getAuth() {
  auth ??= createAuth()
  return auth
}
