// Generated from schemas/Claim.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const ClaimType = 'uplink:Claim/v1' as const

export const ClaimSchema = z
  .object({
    id: z
      .string()
      .describe(
        'Carrier claim number. Stable identifier. Includes the century + year prefix when the carrier presents them as a combined display id.',
      ),
    status: z
      .string()
      .describe(
        "Human-readable claim status (e.g. 'Open', 'Closed', 'In review', 'Payment issued').",
      ),
    isOpen: z
      .boolean()
      .optional()
      .describe('True when the carrier still considers the claim active.'),
    incidentDate: z
      .string()
      .optional()
      .describe('When the incident that triggered the claim occurred.'),
    factsOfLoss: z
      .string()
      .optional()
      .describe(
        "Short human-readable description of what happened (e.g. 'Collision with another vehicle', 'Windshield damage').",
      ),
    policyId: z
      .string()
      .optional()
      .describe('Policy this claim is filed against.'),
    vehicleVin: z
      .string()
      .optional()
      .describe('VIN of the involved vehicle, when applicable.'),
    vehicleDisplayName: z
      .string()
      .optional()
      .describe(
        "Human-friendly vehicle label (e.g. '2021 Chevrolet Silverado').",
      ),
    driverName: z
      .string()
      .optional()
      .describe('Name of the driver involved, when known.'),
    hasPayout: z
      .boolean()
      .optional()
      .describe('True when a payout has been issued on this claim.'),
    totalPayoutAmount: z
      .string()
      .optional()
      .describe(
        'Human-formatted total payout to date, when hasPayout is true.',
      ),
    repairStatus: z
      .string()
      .optional()
      .describe(
        "Repair status label when applicable (e.g. 'Estimating', 'In progress', 'Complete').",
      ),
    billedAmount: z
      .number()
      .optional()
      .describe('Health: total billed by the provider, in plan currency.'),
    memberResponsibility: z
      .number()
      .optional()
      .describe('Health: amount the member owes, in plan currency.'),
    networkIndicator: z
      .string()
      .optional()
      .describe(
        "Health: whether the provider was in network (carrier code, e.g. 'IN', 'OUT').",
      ),
    renderingProviderName: z
      .string()
      .optional()
      .describe('Health: provider or facility that delivered the service.'),
    renderingProviderSpecialtyCodes: z
      .array(z.string())
      .optional()
      .describe('Health: specialty codes for the rendering provider.'),
    serviceCategoryDescriptions: z
      .array(z.string())
      .optional()
      .describe(
        "Health: service categories on the claim (e.g. 'Office Visit').",
      ),
    eobCount: z
      .number()
      .int()
      .min(0)
      .optional()
      .describe('Health: number of explanation-of-benefits documents.'),
  })
  .describe(
    'An insurance claim — open or closed, first-party or third-party. Applies across auto, property, and specialty lines.',
  )

export type Claim = z.infer<typeof ClaimSchema>
