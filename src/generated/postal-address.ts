// Generated from schemas/PostalAddress.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const PostalAddressType = 'uplink:PostalAddress/v1' as const

export const PostalAddressSchema = z
  .object({
    line1: z.string().optional().describe('Street address.'),
    line2: z.string().optional().describe('Apartment, suite, unit.'),
    city: z.string().optional(),
    state: z
      .string()
      .optional()
      .describe("State, province or region code (e.g. 'CA')."),
    postalCode: z.string().optional(),
    country: z
      .string()
      .optional()
      .describe("Country code or name (e.g. 'US')."),
  })
  .describe('A postal address. Free-form strings so non-US formats fit.')

export type PostalAddress = z.infer<typeof PostalAddressSchema>
