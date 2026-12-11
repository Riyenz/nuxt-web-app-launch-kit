import 'dotenv/config'
import { assertSeedData, deleteTestArtifacts } from './helpers/test-data'

export default async function globalSetup() {
  await assertSeedData()
  await deleteTestArtifacts()
}
