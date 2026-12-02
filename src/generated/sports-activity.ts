// Generated from schemas/SportsActivity.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const SportsActivityType = 'uplink:SportsActivity/v1' as const

export const SportsActivityKindSchema = z
  .enum(['run', 'ride', 'walk', 'swim', 'hike', 'workout', 'other'])
  .describe(
    "Activity kind. Free-form 'other' for anything outside the canonical list.",
  )

export type SportsActivityKind = z.infer<typeof SportsActivityKindSchema>

export const SportsActivitySchema = z
  .object({
    id: z.string().describe('Stable identifier from the source platform.'),
    type: SportsActivityKindSchema,
    name: z
      .string()
      .optional()
      .describe("User-supplied title (e.g. 'Morning Run')."),
    startedAt: z.string().describe('Activity start timestamp (ISO 8601).'),
    durationSeconds: z
      .number()
      .int()
      .min(0)
      .describe('Elapsed time in seconds.'),
    distanceMeters: z
      .number()
      .min(0)
      .optional()
      .describe(
        'Total distance in meters. Omit for non-distance activities (yoga, strength).',
      ),
    elevationGainMeters: z
      .number()
      .min(0)
      .optional()
      .describe('Total elevation gain in meters.'),
    averageHeartRate: z
      .number()
      .optional()
      .describe('Average heart rate in BPM, if the source captures it.'),
    calories: z.number().min(0).optional(),
    url: z
      .string()
      .optional()
      .describe('Canonical URL of the activity on the source platform.'),
  })
  .describe('A single completed sports activity — run, ride, workout, etc.')

export type SportsActivity = z.infer<typeof SportsActivitySchema>
