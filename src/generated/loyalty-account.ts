// Generated from schemas/LoyaltyAccount.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const LoyaltyAccountType = 'uplink:LoyaltyAccount/v1' as const

export const PointsAmountSchema = z.object({
  amount: z
    .number()
    .describe('Numeric so consumers can sum and compare across programs.'),
  unit: z
    .string()
    .describe("'points' | 'miles' | provider-specific ('Avios', 'Kicks')."),
})

export type PointsAmount = z.infer<typeof PointsAmountSchema>

export const TierProgressSchema = z.object({
  description: z
    .string()
    .describe(
      "What is being counted ('Tier qualifying points', 'Qualifying flights', 'Nights').",
    ),
  current: z.number().describe('Earned so far.'),
  target: z
    .number()
    .optional()
    .describe('Required to reach the next tier or milestone.'),
  unit: z
    .string()
    .optional()
    .describe(
      "'points' | 'miles' | 'flights' | 'nights' | 'dollars' | provider-specific.",
    ),
  nextTier: z
    .string()
    .optional()
    .describe('Tier this meter unlocks when `target` is reached.'),
})

export type TierProgress = z.infer<typeof TierProgressSchema>

export const LoyaltyAccountSchema = z
  .object({
    program: z
      .string()
      .describe(
        "Program name as the provider brands it ('Rapid Rewards', 'SkyMiles', 'Hilton Honors').",
      ),
    memberId: z
      .string()
      .optional()
      .describe('Member or account number, kept as a string.'),
    tier: z
      .string()
      .optional()
      .describe(
        "Current elite status as the provider words it ('A-List Preferred', 'Gold Medallion', 'Diamond'). Omit when the program has no tiers or the member has none.",
      ),
    tierExpiresOn: z
      .string()
      .optional()
      .describe('Date the current tier is held through, provider-formatted.'),
    balance: PointsAmountSchema.describe('Redeemable balance right now.'),
    pendingBalance: PointsAmountSchema.optional().describe(
      "Earned but not yet posted. Omit when the provider doesn't distinguish.",
    ),
    progress: z
      .array(TierProgressSchema)
      .optional()
      .describe(
        'Progress meters toward the next tier or a milestone. Each entry is one requirement the provider shows.',
      ),
    url: z.string().optional().describe('Account page on the provider.'),
  })
  .describe(
    'One membership in a rewards program — airline miles, hotel points, retail rewards. Captures the balance, the elite tier, and progress toward the next tier so consumers can render a rewards card for any program the same way.',
  )

export type LoyaltyAccount = z.infer<typeof LoyaltyAccountSchema>
