// Generated from schemas/SubscriptionMembers.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const SubscriptionMembersType = 'uplink:SubscriptionMembers/v1' as const

export const SubscriptionMemberSchema = z.object({
  name: z.string().describe('Display name.'),
  username: z.string().optional().describe('Provider username, when exposed.'),
})

export type SubscriptionMember = z.infer<typeof SubscriptionMemberSchema>

export const SubscriptionMembersSchema = z
  .object({
    memberCount: z.number().int().min(0),
    maxCapacity: z.number().int().min(0).describe('Seats the plan allows.'),
    members: z.array(SubscriptionMemberSchema),
  })
  .describe(
    'Seats and members on a shared subscription plan (family, duo). Empty members with maxCapacity 0 for individual plans.',
  )

export type SubscriptionMembers = z.infer<typeof SubscriptionMembersSchema>
