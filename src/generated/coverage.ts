// Generated from schemas/Coverage.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const CoverageType = 'uplink:Coverage/v1' as const

export const CoverageSchema = z
  .object({
    name: z
      .string()
      .describe(
        "Carrier-issued short code for the coverage (e.g. 'BIPD', 'UMUIM', 'COMP', 'DWELLING', 'PERS_PROP'). Stable enough to be used as a lookup key in a per-carrier map.",
      ),
    label: z
      .string()
      .describe(
        "Human-readable name of the coverage (e.g. 'Bodily Injury & Property Damage Liability', 'Comprehensive', 'Dwelling').",
      ),
    category: z
      .string()
      .optional()
      .describe(
        "Optional grouping label (e.g. 'People', 'Property', 'Liability', 'Rewards'). Free-form — carriers group coverages differently.",
      ),
    premium: z
      .string()
      .optional()
      .describe(
        "Human-formatted premium contribution for this coverage line (e.g. '$197.00'). Includes currency. Omit when the carrier doesn't break out per-coverage premiums.",
      ),
    description: z
      .string()
      .optional()
      .describe(
        "Optional longer explanation of what the coverage does or its limits (e.g. '$50,000 per person / $100,000 per accident').",
      ),
    subjectId: z
      .string()
      .optional()
      .describe(
        'Identifier of the insured subject this coverage applies to — matches `Vehicle.id`, `Dwelling.id`, `Insured.id`, etc. depending on `subjectType`. Nil / omitted means the coverage is policy-level (applies to the whole policy, not a specific subject).',
      ),
    subjectType: z
      .string()
      .optional()
      .describe(
        "Discriminator for what kind of subject `subjectId` points at (e.g. 'vehicle', 'dwelling', 'person', 'watercraft', 'pet'). Free-form so new lines of business don't require a schema bump. When absent and `subjectId` is set, consumers infer from context.",
      ),
  })
  .describe(
    'A single coverage line item on an insurance policy. Vertical-agnostic: works for auto (BIPD, comprehensive, collision), homeowners (dwelling, personal property, personal liability), renters, umbrella, life, watercraft, etc. Coverages either apply to the whole policy (roadside, umbrella liability, medical payments to others) or to a specific insured subject — a vehicle, dwelling, insured person, watercraft. `subjectId` carries the join key when the coverage is subject-scoped; nil means policy-level.',
  )

export type Coverage = z.infer<typeof CoverageSchema>
