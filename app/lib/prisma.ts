import { PrismaClient } from '../../generated/prisma/client'
import { createDbAdapter } from './db-adapter'

let client: PrismaClient | undefined

function getClient() {
  if (!client) {
    client = new PrismaClient({ adapter: createDbAdapter() })
  }

  return client
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const instance = getClient()
    const value = Reflect.get(instance, property)

    return typeof value === 'function' ? value.bind(instance) : value
  },
  has(_target, property) {
    return Reflect.has(getClient(), property)
  }
})
