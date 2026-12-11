export default defineNitroPlugin(() => {
  const checks = [
    {
      key: 'DATABASE_URL',
      hint: 'Run `make db-local` for a local PGlite database, or get a Neon string from console.neon.tech → Project → Connection Details',
      validate: (v: string) => v.startsWith('postgresql://') || v.startsWith('postgres://') || v.startsWith('prisma+postgres://'),
      validationHint: 'Must start with postgresql://, postgres://, or prisma+postgres://'
    },
    {
      key: 'BETTER_AUTH_SECRET',
      hint: 'Generate one with `openssl rand -base64 32`',
      validate: (v: string) => v.length >= 32,
      validationHint: 'Must be at least 32 characters'
    },
    {
      key: 'NUXT_PUBLIC_TURNSTILE_SITE_KEY',
      hint: 'Cloudflare dashboard → Turnstile → your widget. Local and CI use the test key in .env.example',
      validate: (v: string) => v.length > 0,
      validationHint: 'Must not be empty'
    },
    {
      key: 'TURNSTILE_SECRET_KEY',
      hint: 'Cloudflare dashboard → Turnstile → your widget. Local and CI use the test key in .env.example',
      validate: (v: string) => v.length > 0,
      validationHint: 'Must not be empty'
    }
  ]

  const errors: string[] = []

  for (const { key, hint, validate, validationHint } of checks) {
    const value = process.env[key]
    if (!value) {
      errors.push(`  Missing ${key}\n    → ${hint}`)
    } else if (!validate(value)) {
      errors.push(`  Invalid ${key}: ${validationHint}\n    → ${hint}`)
    }
  }

  if (errors.length === 0) return

  const lines = [
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '  Environment configuration errors:',
    ...errors,
    '',
    '  Copy .env.example to .env and fill in the values.',
    '  See docs/environment-setup.md for detailed instructions.',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    ''
  ]

  console.error(lines.join('\n'))
  process.exit(1)
})
