// Generated from schemas/Discount.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const DiscountType = 'uplink:Discount/v1' as const

export const DiscountSchema = z
  .object({
    description: z
      .string()
      .describe(
        "Discount name as the provider shows it (e.g. 'Auto Pay and Paper-Free Billing Discount').",
      ),
    amount: z
      .string()
      .optional()
      .describe(
        "Savings per `period`, human-formatted with currency (e.g. '$10.00').",
      ),
    period: z
      .string()
      .optional()
      .describe(
        "How often the savings apply, free-form (e.g. 'monthly', 'annual', 'per bill').",
      ),
    isApplied: z
      .boolean()
      .describe('Whether the account receives the discount now.'),
    isEligible: z
      .boolean()
      .optional()
      .describe(
        'Whether the account qualifies for a discount it does not receive yet.',
      ),
    requirement: z
      .string()
      .optional()
      .describe(
        "What the account must do to get it (e.g. 'Enroll in autopay').",
      ),
    actionUrl: z
      .string()
      .optional()
      .describe('Provider page where the user can act on it.'),
    subjectId: z
      .string()
      .optional()
      .describe(
        'The line, meter or policy it applies to. Absent when it applies to the whole account.',
      ),
  })
  .describe(
    'A discount on an account: one it receives now or one it qualifies for, such as autopay, paperless billing, loyalty or bundle savings.',
  )

export type Discount = z.infer<typeof DiscountSchema>
