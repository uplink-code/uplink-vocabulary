// Generated from schemas/Bill.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const BillType = 'uplink:Bill/v1' as const

export const BillPaymentSchema = z.object({
  date: z.string().describe('Date the charge cleared. Provider-formatted.'),
  amount: z.string().describe('Charge amount, human-formatted with currency.'),
  status: z
    .string()
    .optional()
    .describe(
      "Optional per-line status ('paid', 'refunded', 'declined'). Absent means paid.",
    ),
})

export type BillPayment = z.infer<typeof BillPaymentSchema>

export const BillItemSchema = z.object({
  description: z
    .string()
    .describe(
      "Human-readable label for the line item (e.g. 'Premium plan', 'Family add-on', 'Netflix — Standard with ads').",
    ),
  amount: z
    .string()
    .describe('Line item amount, human-formatted with currency.'),
})

export type BillItem = z.infer<typeof BillItemSchema>

export const BillGroupChargeSchema = z.object({
  description: z.string().describe('Charge label.'),
  amount: z.string().describe('Charge amount, human-formatted with currency.'),
  category: z
    .string()
    .optional()
    .describe(
      "Section the charge sits in (e.g. 'Plan', 'Devices', 'Taxes and fees').",
    ),
  detailUrl: z
    .string()
    .optional()
    .describe('Provider page explaining the charge.'),
})

export type BillGroupCharge = z.infer<typeof BillGroupChargeSchema>

export const BillGroupSchema = z.object({
  subjectId: z
    .string()
    .optional()
    .describe(
      'Id of the line, meter or service (e.g. a phone number). Absent for shared or account-level charges.',
    ),
  title: z
    .string()
    .describe("Group label (e.g. 'Jane · (555) 010-1234', 'Account charges')."),
  subtitle: z.string().optional().describe('Device, model or service name.'),
  amount: z
    .string()
    .optional()
    .describe('Group subtotal, human-formatted with currency.'),
  charges: z.array(BillGroupChargeSchema),
})

export type BillGroup = z.infer<typeof BillGroupSchema>

export const BillSchema = z
  .object({
    sourceId: z
      .string()
      .describe(
        'Provider-scoped account identifier this bill belongs to (username, member id, account number). Stable across billing cycles; used to correlate multiple Bill snapshots for the same account over time.',
      ),
    autopayEnabled: z
      .boolean()
      .optional()
      .describe(
        "Whether the provider will automatically charge the primary PaymentMethod on the due date. Omit when the provider doesn't distinguish.",
      ),
    nextBillDate: z
      .string()
      .optional()
      .describe(
        "Due date of the next scheduled bill. Provider-formatted string (e.g. 'YYYY-MM-DD' or 'M/D/YYYY') — parse defensively.",
      ),
    nextBillAmount: z
      .string()
      .optional()
      .describe(
        "Amount that will be charged on `nextBillDate`. Human-formatted with currency (e.g. '$15.99').",
      ),
    paymentHistory: z
      .array(BillPaymentSchema)
      .optional()
      .describe(
        'Prior payments, most-recent first. Each entry is a completed charge — carriers include partial refunds and adjustments here at their discretion.',
      ),
    currentPeriodItems: z
      .array(BillItemSchema)
      .optional()
      .describe(
        'Line items composing the CURRENT (next-due) bill. Empty when the provider only exposes a total. Useful for bill breakdown UI.',
      ),
    currentPeriodGroups: z
      .array(BillGroupSchema)
      .optional()
      .describe(
        'The current bill itemized by line, meter or service, with a group for account-level or shared charges. Complements currentPeriodItems for providers that group their statements.',
      ),
  })
  .describe(
    'Recurring billing snapshot for an account. Captures the next-due amount, historical payments, and the line items on the current period. Applies broadly beyond streaming (subscriptions, utilities, telecom, insurance premium schedules).',
  )

export type Bill = z.infer<typeof BillSchema>
