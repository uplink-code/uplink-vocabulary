// Generated from schemas/AccountIdentity.json by codegen/main.ts — do not edit.

import { z } from 'zod'
import { PostalAddressSchema } from './postal-address.ts'

export const AccountIdentityType = 'uplink:AccountIdentity/v1' as const

export const AccountIdentitySchema = z
  .object({
    accountId: z
      .string()
      .optional()
      .describe(
        'Provider id of the account (customer number, Google account id).',
      ),
    email: z.string().optional().describe('Email address on the account.'),
    displayName: z
      .string()
      .optional()
      .describe('Name as the provider displays it.'),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    phone: z
      .string()
      .optional()
      .describe('Phone number on the account, as the provider formats it.'),
    address: PostalAddressSchema.optional().describe(
      'Postal or service address on the account.',
    ),
  })
  .describe(
    'The profile of the signed-in account at a provider: who the account belongs to, as the provider shows it. Any field may be absent.',
  )

export type AccountIdentity = z.infer<typeof AccountIdentitySchema>
