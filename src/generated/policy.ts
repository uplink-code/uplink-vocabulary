// Generated from schemas/Policy.json by codegen/main.ts — do not edit.

import { z } from 'zod'
import { CoverageSchema } from './coverage.ts'
import { PostalAddressSchema } from './postal-address.ts'

export const PolicyType = 'uplink:Policy/v1' as const

export const DriverSchema = z.object({
  id: z.string().optional().describe('Carrier-issued driver id.'),
  fullName: z.string(),
  description: z
    .string()
    .optional()
    .describe(
      "Carrier's role label (e.g. 'Named insured', 'Excluded driver').",
    ),
  status: z.string().optional(),
  licenseState: z.string().optional(),
  addDate: z
    .string()
    .optional()
    .describe('When the driver was added to the policy. Provider-formatted.'),
})

export type Driver = z.infer<typeof DriverSchema>

export const PolicyLoyaltySchema = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
  })
  .describe(
    "Carrier loyalty tier for the policyholder (e.g. Progressive's 'Diamond').",
  )

export type PolicyLoyalty = z.infer<typeof PolicyLoyaltySchema>

export const DeductibleSavingsBankSchema = z
  .object({
    balance: z
      .string()
      .optional()
      .describe('Banked amount, human-formatted with currency.'),
    deductible: z
      .string()
      .optional()
      .describe(
        'Deductible the balance applies to, human-formatted with currency.',
      ),
    eligible: z.boolean().optional(),
    enrolled: z.boolean().optional(),
  })
  .describe(
    'Safe-driver deductible reduction program state, when the carrier offers one.',
  )

export type DeductibleSavingsBank = z.infer<typeof DeductibleSavingsBankSchema>

export const PolicySchema = z
  .object({
    id: z.string().describe('Carrier-issued policy number. Stable identifier.'),
    kind: z
      .string()
      .describe(
        "Line of business (e.g. 'Auto', 'Home', 'Renters', 'Umbrella'). Free-form — carriers name lines differently.",
      ),
    status: z
      .string()
      .describe(
        "Human-readable policy status (e.g. 'Active', 'Cancelled', 'Pending renewal').",
      ),
    premium: z
      .string()
      .optional()
      .describe(
        "Human-formatted total policy premium for the current term (e.g. '$734.00'). Includes currency.",
      ),
    effectiveDate: z
      .string()
      .optional()
      .describe('Start of the current policy term.'),
    expirationDate: z
      .string()
      .optional()
      .describe(
        'End of the current policy term. Auto-renewal typically kicks in around this date.',
      ),
    url: z
      .string()
      .optional()
      .describe(
        "Canonical policy management URL on the carrier's site, if applicable.",
      ),
    coverages: z
      .array(CoverageSchema)
      .optional()
      .describe(
        'Coverage line items on this policy. Includes both policy-level items (roadside, umbrella liability) and subject-scoped items (per-vehicle collision, per-dwelling dwelling coverage). Distinguish via `Coverage.subjectId`: nil means policy-level.',
      ),
    drivers: z
      .array(DriverSchema)
      .optional()
      .describe('Drivers listed on the policy (auto lines).'),
    address: PostalAddressSchema.optional().describe(
      'Mailing or risk address on the policy.',
    ),
    loyalty: PolicyLoyaltySchema.optional(),
    deductibleSavingsBank: DeductibleSavingsBankSchema.optional(),
  })
  .describe(
    'A single insurance policy on a customer account. Vertical-agnostic: works for auto, home, renters, life, umbrella, boat, RV, etc. The `kind` field carries the line of business.',
  )

export type Policy = z.infer<typeof PolicySchema>
