if (!process.env.NUXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
  process.env.NUXT_PUBLIC_CLERK_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
}

if (!process.env.NUXT_CLERK_SECRET_KEY && process.env.CLERK_SECRET_KEY) {
  process.env.NUXT_CLERK_SECRET_KEY = process.env.CLERK_SECRET_KEY
}

const contentSecurityPolicyReportOnly = [
  'default-src \'self\'',
  'base-uri \'self\'',
  'object-src \'none\'',
  'frame-ancestors \'none\'',
  'form-action \'self\'',
  'script-src \'self\' \'unsafe-inline\' \'unsafe-eval\' https://*.clerk.accounts.dev https://*.clerk.com https://challenges.cloudflare.com',
  'style-src \'self\' \'unsafe-inline\'',
  'img-src \'self\' data: blob: https://img.clerk.com https://*.clerk.com',
  'font-src \'self\' data:',
  'connect-src \'self\' https://*.clerk.accounts.dev https://*.clerk.com',
  'worker-src \'self\' blob:',
  'frame-src \'self\' https://challenges.cloudflare.com https://*.clerk.accounts.dev https://*.clerk.com'
].join('; ')

const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': 'frame-ancestors \'none\'',
  'Content-Security-Policy-Report-Only': contentSecurityPolicyReportOnly,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Robots-Tag': 'noindex, nofollow'
}

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@clerk/nuxt',
    '@pinia/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'light',
    fallback: 'light'
  },

  ui: {
    fonts: process.env.STORYBOOK_DISABLE_NUXT_FONTS !== '1'
  },

  runtimeConfig: {
    databaseUrl: process.env.PREVIEW_DATABASE_URL || ''
  },

  routeRules: {
    '/': { prerender: false },
    '/app/**': { ssr: false, prerender: false, headers: securityHeaders }
  },

  compatibilityDate: '2025-01-15',

  clerk: {
    skipServerMiddleware: true
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
