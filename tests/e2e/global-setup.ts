import 'dotenv/config'
import { clerkSetup } from '@clerk/testing/playwright'
import { assertSeedData, deleteTestArtifacts } from './helpers/test-data'

export default async function globalSetup() {
  process.env.CLERK_PUBLISHABLE_KEY = process.env.CLERK_PUBLISHABLE_KEY
    || process.env.NUXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  process.env.CLERK_SECRET_KEY = process.env.CLERK_SECRET_KEY
    || process.env.NUXT_CLERK_SECRET_KEY

  await clerkSetup()
  await assertSeedData()
  await deleteTestArtifacts()
}
