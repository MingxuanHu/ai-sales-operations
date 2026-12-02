import { ConflictException } from '@nestjs/common'

// These limits count stored records, including fixtures and historical records.
export const creationLimits = {
  'demo organisations': 3,
  organisations: 5,
  customers: 100,
  products: 100,
  orders: 250,
  memberships: 25,
  invitations: 100,
  'order lines': 25,
} as const

export function requireCreationCapacity(resource: keyof typeof creationLimits, count: number, adding = 1) {
  const limit = creationLimits[resource]
  if (count + adding > limit) {
    throw new ConflictException(`Creation limit reached. Maximum ${limit} ${resource} allowed.`)
  }
}
