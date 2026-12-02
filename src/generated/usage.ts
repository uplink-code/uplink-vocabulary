// Generated from schemas/Usage.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const UsageType = 'uplink:Usage/v1' as const

export const UsageSchema = z
  .object({
    subjectId: z
      .string()
      .describe(
        'Provider id of the metered thing (phone number, meter id, account number); matches the Subscription.id or Bill.sourceId it belongs to when there is one.',
      ),
    subjectLabel: z
      .string()
      .optional()
      .describe(
        "Human label for the metered thing (e.g. 'iPhone 15 · (555) 010-1234').",
      ),
    metric: z
      .string()
      .describe(
        "What is measured, free-form (e.g. 'data', 'voice', 'text', 'electricity', 'gas', 'water', 'storage').",
      ),
    description: z
      .string()
      .optional()
      .describe("The provider's label for the meter."),
    used: z.number().describe('Amount used in the period, in `unit`.'),
    limit: z
      .number()
      .optional()
      .describe(
        'Allowance for the period, in `unit`. Absent when there is no cap.',
      ),
    isUnlimited: z
      .boolean()
      .optional()
      .describe('True when the plan sets no cap for this metric.'),
    unit: z
      .string()
      .describe(
        "Unit of `used` and `limit`, free-form (e.g. 'GB', 'MB', 'minutes', 'messages', 'kWh').",
      ),
    periodStart: z
      .string()
      .optional()
      .describe('First day of the period, YYYY-MM-DD.'),
    periodEnd: z
      .string()
      .optional()
      .describe('Last day of the period, YYYY-MM-DD.'),
    isCurrentPeriod: z
      .boolean()
      .optional()
      .describe(
        'True while the period is still open and use is still accruing.',
      ),
  })
  .describe(
    'Metered use of something in one period against its allowance: data on a phone line, electricity on a meter, storage on a plan. Quantities are numeric in `unit`.',
  )

export type Usage = z.infer<typeof UsageSchema>
