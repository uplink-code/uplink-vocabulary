// Generated from schemas/HealthMember.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const HealthMemberType = 'uplink:HealthMember/v1' as const

export const HealthMemberSchema = z
  .object({
    memberIdentifier: z
      .string()
      .describe('Carrier-issued member id. Stable across refreshes.'),
    firstName: z.string(),
    lastName: z.string(),
    dateOfBirth: z.string().optional().describe('ISO 8601 date (YYYY-MM-DD).'),
    gender: z
      .string()
      .optional()
      .describe("Carrier-reported gender code (e.g. 'F', 'M')."),
    isSubscriber: z
      .boolean()
      .describe('True for the plan subscriber; false for dependents.'),
    relationshipCode: z
      .string()
      .optional()
      .describe(
        "Carrier code for the member's coverage or relationship to the subscriber (e.g. 'MEDICAL', 'SPOUSE').",
      ),
  })
  .describe('A person covered by a health plan: the subscriber or a dependent.')

export type HealthMember = z.infer<typeof HealthMemberSchema>
