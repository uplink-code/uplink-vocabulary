// Generated from schemas/Transaction.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const TransactionType = 'uplink:Transaction/v1' as const

export const TransactionCategorySchema = z.object({
  primary: z
    .string()
    .describe(
      "Broad category as the institution labels it (e.g. 'Food & Drink').",
    ),
  detailed: z
    .string()
    .optional()
    .describe("Finer category when given (e.g. 'Restaurants')."),
})

export type TransactionCategory = z.infer<typeof TransactionCategorySchema>

export const TransactionPaymentChannelSchema = z
  .enum(['online', 'in store', 'other'])
  .describe('How the transaction was made, when known.')

export type TransactionPaymentChannel = z.infer<
  typeof TransactionPaymentChannelSchema
>

export const TransactionLocationSchema = z.object({
  address: z.string().optional().describe('Street address.'),
  city: z.string().optional().describe('City.'),
  region: z.string().optional().describe('State or region.'),
  postalCode: z.string().optional().describe('Postal code.'),
  country: z.string().optional().describe('ISO 3166-1 alpha-2 country code.'),
})

export type TransactionLocation = z.infer<typeof TransactionLocationSchema>

export const TransactionSchema = z
  .object({
    id: z.string().describe('Provider-stable transaction identifier.'),
    accountId: z
      .string()
      .describe('The FinancialAccount.id this transaction belongs to.'),
    amount: z
      .number()
      .describe(
        "Amount in the transaction's currency. Positive: money out of the account. Negative: money in.",
      ),
    isoCurrencyCode: z
      .string()
      .describe("ISO 4217 currency code (e.g. 'USD')."),
    date: z
      .string()
      .describe(
        'Posted date, or for a pending transaction the date it occurred. YYYY-MM-DD.',
      ),
    authorizedDate: z
      .string()
      .optional()
      .describe(
        'Date the institution authorized it, usually when the purchase happened. Prefer it for display when present. YYYY-MM-DD.',
      ),
    pending: z
      .boolean()
      .describe(
        'True while the transaction has not settled; its amount and description may still change.',
      ),
    pendingTransactionId: z
      .string()
      .optional()
      .describe(
        'On a posted transaction, the id of the pending transaction it replaced, when the institution links them.',
      ),
    description: z
      .string()
      .describe(
        "The institution's description of the transaction, as shown on the statement.",
      ),
    merchantName: z
      .string()
      .optional()
      .describe(
        "Clean merchant name when the institution provides one (e.g. 'Starbucks').",
      ),
    category: TransactionCategorySchema.optional(),
    transactionCode: z
      .string()
      .optional()
      .describe(
        "The institution's kind of transaction, free-form (e.g. 'ach debit', 'atm', 'check', 'fee', 'transfer', 'interest').",
      ),
    paymentChannel: TransactionPaymentChannelSchema.optional(),
    checkNumber: z
      .string()
      .optional()
      .describe('Check number for a check transaction.'),
    runningBalance: z
      .number()
      .optional()
      .describe(
        'Account balance after this transaction, when the institution shows it.',
      ),
    location: TransactionLocationSchema.optional(),
    merchantCategoryCode: z
      .string()
      .optional()
      .describe(
        'Four-digit ISO 18245 merchant category code for a card transaction, when given.',
      ),
    cardMask: z
      .string()
      .optional()
      .describe(
        "Last digits of the card used, when the account has several cards (e.g. an authorized user's).",
      ),
  })
  .describe(
    "A movement of money on a FinancialAccount. Modelled on Plaid's Transaction so it generalizes across institutions. Positive amounts are money leaving the account (purchases, withdrawals, fees); negative amounts are money coming in (deposits, refunds, card payments).",
  )

export type Transaction = z.infer<typeof TransactionSchema>
