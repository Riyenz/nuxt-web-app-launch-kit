const contentSecurityPolicyReportOnly = [
  'default-src \'self\'',
  'base-uri \'self\'',
  'object-src \'none\'',
  'frame-ancestors \'none\'',
  'form-action \'self\'',
  'script-src \'self\' \'unsafe-inline\' \'unsafe-eval\' https://challenges.cloudflare.com',
  'style-src \'self\' \'unsafe-inline\'',
  'img-src \'self\' data: blob:',
  'font-src \'self\' data:',
  'connect-src \'self\'',
  'worker-src \'self\' blob:',
  'frame-src \'self\' https://challenges.cloudflare.com'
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
    databaseUrl: process.env.PREVIEW_DATABASE_URL || '',
    public: {
      turnstileSiteKey: ''
    }
  },

  routeRules: {
    '/': { prerender: false },
    '/app/**': { ssr: false, prerender: false, headers: securityHeaders },
    '/auth/**': { ssr: false, prerender: false, headers: securityHeaders }
  },

  compatibilityDate: '2025-01-15',

  vite: {
    optimizeDeps: {
      include: [
        'better-auth/client',
        '@vue/devtools-core',
        '@vue/devtools-kit'
      ]
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  icon: {
    fallbackToApi: false
  }
})
