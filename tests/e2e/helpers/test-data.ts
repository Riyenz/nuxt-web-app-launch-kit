import { PrismaClient } from '../../../generated/prisma/client'
import { createDbAdapter } from '../../../app/lib/db-adapter'

const adapter = createDbAdapter()
const prisma = new PrismaClient({ adapter })

export const SEED_USER_EMAIL = 'alice@example.com'
export const SEED_USER_NAME = 'Alice Johnson'
export const SEED_USER_COUNT = 3

export async function assertSeedData() {
  const count = await prisma.user.count()

  if (count < SEED_USER_COUNT) {
    throw new Error(
      `Expected at least ${SEED_USER_COUNT} seeded users, found ${count}. Run \`pnpm seed\` before the e2e suite.`
    )
  }
}

export async function deleteTestArtifacts() {
  await prisma.post.deleteMany({ where: { title: { startsWith: 'e2e:' } } })
  await prisma.user.deleteMany({ where: { email: { startsWith: 'e2e+' } } })
  await prisma.authUser.deleteMany({ where: { email: { startsWith: 'e2e+' } } })
}

export { prisma }
