// Generated from schemas/Voucher.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const VoucherType = 'uplink:Voucher/v1' as const

export const VoucherSchema = z
  .object({
    id: z
      .string()
      .describe(
        'Certificate, voucher, or ticket number as the provider shows it. Kept as a string.',
      ),
    kind: z
      .string()
      .describe(
        "'credit' (cash-value travel credit or eCredit) | 'free-night' | 'companion' | 'upgrade' | 'gift-card' | 'coupon' | provider-specific. Free-form.",
      ),
    description: z
      .string()
      .describe(
        "Provider label ('eCredit', 'Travel Fund', 'Free Night Reward', 'Companion Certificate').",
      ),
    status: z
      .string()
      .optional()
      .describe(
        "'available' | 'partially used' | 'used' | 'expired' | 'pending' | provider-specific. Free-form.",
      ),
    value: z
      .string()
      .optional()
      .describe(
        "Remaining value, human-formatted ('$153.40', '1 free night', '1 upgrade'). Omit when the provider shows none.",
      ),
    originalValue: z
      .string()
      .optional()
      .describe(
        'Value when issued, human-formatted, when it differs from `value`.',
      ),
    currency: z
      .string()
      .optional()
      .describe("ISO 4217 code when `value` is money ('USD')."),
    issuedOn: z
      .string()
      .optional()
      .describe('Date issued, provider-formatted.'),
    expiresOn: z
      .string()
      .optional()
      .describe(
        'Last date it can be used, provider-formatted. The field consumers watch.',
      ),
    holder: z
      .string()
      .optional()
      .describe('Name the voucher is issued to, when it is name-locked.'),
    reservationConfirmationCode: z
      .string()
      .optional()
      .describe(
        'Confirmation code of the Reservation it came from (a cancelled or changed booking), when shown.',
      ),
    restrictions: z
      .string()
      .optional()
      .describe(
        "Usage rules as the provider words them ('Valid on Delta-marketed flights only').",
      ),
    url: z
      .string()
      .optional()
      .describe(
        'Page on the provider where the voucher can be viewed or applied.',
      ),
  })
  .describe(
    'A stored credit or entitlement the customer holds with a provider — airline eCredit or travel fund, hotel free-night certificate, companion certificate, upgrade certificate, gift card. Captures what it is worth, who can use it, and when it expires.',
  )

export type Voucher = z.infer<typeof VoucherSchema>
