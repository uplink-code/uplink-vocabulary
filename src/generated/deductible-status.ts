// Generated from schemas/DeductibleStatus.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const DeductibleStatusType = 'uplink:DeductibleStatus/v1' as const

export const DeductibleLineSchema = z
  .object({
    met: z.number(),
    target: z.number(),
    remaining: z.number(),
    isMet: z.boolean(),
  })
  .describe('One accumulator: amount met toward a target, in plan currency.')

export type DeductibleLine = z.infer<typeof DeductibleLineSchema>

export const DeductibleBucketSchema = z
  .object({
    deductible: DeductibleLineSchema.optional(),
    outOfPocketMax: DeductibleLineSchema.optional(),
  })
  .describe(
    'Deductible and out-of-pocket maximum for one scope (individual or family).',
  )

export type DeductibleBucket = z.infer<typeof DeductibleBucketSchema>

export const DeductibleStatusSchema = z
  .object({
    memberId: z.string().describe('Matches HealthMember.memberIdentifier.'),
    memberName: z.string(),
    networkCategory: z
      .string()
      .describe(
        "Network tier the accumulators apply to (e.g. 'In-Network', 'Out-of-Network').",
      ),
    periodBeginDate: z.string().optional(),
    periodEndDate: z.string().optional(),
    individual: DeductibleBucketSchema,
    family: DeductibleBucketSchema,
  })
  .describe(
    "One member's deductible and out-of-pocket accumulators for a benefit period, individual and family.",
  )

export type DeductibleStatus = z.infer<typeof DeductibleStatusSchema>
