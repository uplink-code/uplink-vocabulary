// Generated from schemas/AggregateStat.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const AggregateStatType = 'uplink:AggregateStat/v1' as const

export const AggregateStatDirectionSchema = z.enum(['up', 'down', 'flat'])

export type AggregateStatDirection = z.infer<
  typeof AggregateStatDirectionSchema
>

export const AggregateStatDeltaSchema = z
  .object({
    value: z.number(),
    unit: z.string().optional(),
    direction: AggregateStatDirectionSchema,
    periodLabel: z
      .string()
      .optional()
      .describe("Prior period being compared against (e.g. 'vs. last week')."),
  })
  .describe('Change vs. the comparable prior period. Optional.')

export type AggregateStatDelta = z.infer<typeof AggregateStatDeltaSchema>

export const AggregateStatBreakdownSchema = z.object({
  label: z.string(),
  value: z.union([z.number(), z.string()]),
  unit: z.string().optional(),
})

export type AggregateStatBreakdown = z.infer<
  typeof AggregateStatBreakdownSchema
>

export const AggregateStatSchema = z
  .object({
    label: z
      .string()
      .describe(
        "Human-readable name of the metric (e.g. 'Total distance this week', 'Net pay YTD', 'Watched hours').",
      ),
    value: z
      .union([z.number(), z.string()])
      .describe(
        "The measurement. Numeric if the metric is quantitative; string if it's already pre-formatted with unit (e.g. '$1,240.50', '32.4 mi'). Consumers can pick display style based on type.",
      ),
    unit: z
      .string()
      .optional()
      .describe(
        'Unit for the value when value is a number. Blank if value is already formatted.',
      ),
    periodLabel: z
      .string()
      .optional()
      .describe(
        "Human-friendly time-window (e.g. 'This week', 'Last 30 days', '2026 YTD').",
      ),
    delta: AggregateStatDeltaSchema.optional(),
    breakdown: z
      .array(AggregateStatBreakdownSchema)
      .optional()
      .describe(
        'Optional detail rows for consumers that render the stat with a drill-down (e.g. mileage per activity type).',
      ),
  })
  .describe(
    'A single scalar metric with an optional delta vs. a comparable prior period. Generic — used for weekly-totals, month-to-date, YTD, quarter-over-quarter, etc. across fitness, banking, payroll, and any other quantitative domain.',
  )

export type AggregateStat = z.infer<typeof AggregateStatSchema>
