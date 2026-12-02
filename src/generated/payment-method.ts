// Generated from schemas/PaymentMethod.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const PaymentMethodType = 'uplink:PaymentMethod/v1' as const

export const PaymentMethodKindSchema = z
  .enum(['card', 'bank', 'wallet'])
  .describe(
    "Kind of payment instrument. 'card' covers credit/debit; 'bank' is direct ACH or SEPA; 'wallet' covers third-party (PayPal, Google Play, Apple Pay, mobile carrier).",
  )

export type PaymentMethodKind = z.infer<typeof PaymentMethodKindSchema>

export const PaymentMethodSchema = z
  .object({
    type: PaymentMethodKindSchema,
    brand: z
      .string()
      .optional()
      .describe(
        "Card network or bank brand ('Visa', 'Mastercard', 'Amex', 'Chase'). Free-form so uncommon providers slot in without a schema bump.",
      ),
    lastFour: z
      .string()
      .optional()
      .describe(
        "Last four digits of the account number, masked for display. Omit if the provider doesn't expose it.",
      ),
    description: z
      .string()
      .optional()
      .describe(
        "Human-formatted summary the provider shows the user (e.g. 'Visa ending in 4242', 'Chase ····5678').",
      ),
    expiry: z
      .string()
      .optional()
      .describe(
        'Card expiry in MM/YY format when applicable. Absent for bank / wallet methods.',
      ),
    partner: z
      .string()
      .optional()
      .describe(
        "Third-party partner brand for wallet methods (e.g. 'PayPal', 'Google Play', 'Verizon'). Omit for card / bank.",
      ),
    isPrimary: z
      .boolean()
      .describe(
        'Whether this is the default payment method the provider will bill next. Exactly one payment method should be primary in a well-formed set; consumers can treat multiple-primary as an error to surface.',
      ),
    heldBy: z
      .string()
      .optional()
      .describe(
        "Who holds the instrument when it isn't the signed-in user (e.g. 'Family organizer'). Absent for the user's own methods.",
      ),
  })
  .describe(
    'A payment instrument attached to an account — card, bank account, or third-party wallet. Vertical-agnostic: applies to subscription services (Netflix, Spotify), insurance, utilities, or anywhere a provider stores a means of billing.',
  )

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>
