// Generated from schemas/PointsActivity.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const PointsActivityType = 'uplink:PointsActivity/v1' as const

export const PointsActivitySchema = z
  .object({
    date: z.string().describe('Date the activity posted, provider-formatted.'),
    description: z
      .string()
      .describe(
        "Provider label for the activity ('Flight SFO-AUS', 'Award redemption', 'Partner bonus').",
      ),
    amount: z
      .number()
      .describe(
        'Signed change to the balance. Negative for redemptions and expirations.',
      ),
    unit: z
      .string()
      .describe(
        "'points' | 'miles' | provider-specific. Matches the LoyaltyAccount balance unit.",
      ),
    category: z
      .string()
      .optional()
      .describe(
        "'flight' | 'hotel' | 'partner' | 'bonus' | 'redemption' | 'expiration' | 'adjustment' | provider-specific. Free-form.",
      ),
    reservationConfirmationCode: z
      .string()
      .optional()
      .describe(
        'Confirmation code of the Reservation this activity came from, when shown.',
      ),
    balanceAfter: z
      .number()
      .optional()
      .describe(
        'Running balance after this activity, when the provider shows it.',
      ),
  })
  .describe(
    'One earn, redemption, or adjustment on a rewards balance. Positive amounts add to the balance; negative amounts spend it. Links back to the booking that produced it when the provider says which.',
  )

export type PointsActivity = z.infer<typeof PointsActivitySchema>
