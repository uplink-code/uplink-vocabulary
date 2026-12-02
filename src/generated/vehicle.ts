// Generated from schemas/Vehicle.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const VehicleType = 'uplink:Vehicle/v1' as const

export const VehicleSchema = z
  .object({
    id: z
      .string()
      .describe(
        'Stable identifier from the source system. VIN when available, otherwise carrier-issued vehicle id.',
      ),
    vin: z
      .string()
      .optional()
      .describe(
        'Vehicle Identification Number when present. 17 characters for post-1981 US vehicles.',
      ),
    year: z.number().int().describe('Model year.'),
    make: z.string().describe("Manufacturer (e.g. 'CHEVROLET', 'TOYOTA')."),
    model: z
      .string()
      .describe("Model name (e.g. 'SILVERADO C1500K1500', 'SIENNA')."),
    bodyStyle: z
      .string()
      .optional()
      .describe(
        "Optional body style label from the source (e.g. 'CREW PICKUP', 'SEDAN').",
      ),
    primaryUse: z
      .string()
      .optional()
      .describe(
        "Reported primary use (e.g. 'Commute', 'Pleasure', 'Business').",
      ),
    policyId: z
      .string()
      .optional()
      .describe(
        'Policy this vehicle is listed under. Cross-links to uplink:Policy.id.',
      ),
    premium: z
      .string()
      .optional()
      .describe(
        'Per-vehicle premium contribution to the policy, when the source provides it.',
      ),
  })
  .describe(
    'A vehicle listed on an insurance policy or account. Covers cars, trucks, SUVs, motorcycles, boats, RVs.',
  )

export type Vehicle = z.infer<typeof VehicleSchema>
