// Generated from schemas/FinancialAccount.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const FinancialAccountType = 'uplink:FinancialAccount/v1' as const

export const FinancialAccountTypeSchema = z
  .enum(['depository', 'credit', 'loan', 'investment', 'other'])
  .describe(
    'Broad account category: depository (checking, savings), credit (cards), loan (mortgage, auto, student), investment (brokerage, retirement), or other.',
  )

export type FinancialAccountType = z.infer<typeof FinancialAccountTypeSchema>

export const FinancialAccountBalancesSchema = z.object({
  current: z
    .number()
    .optional()
    .describe(
      'Total funds in the account, or the amount owed on a credit or loan account (positive means owed).',
    ),
  available: z
    .number()
    .optional()
    .describe(
      'Funds available to spend or withdraw, or remaining credit, as the institution reports it.',
    ),
  limit: z
    .number()
    .optional()
    .describe(
      'Credit limit on a credit account; overdraft limit on a deposit account when given.',
    ),
  isoCurrencyCode: z
    .string()
    .describe("ISO 4217 currency code of the balances (e.g. 'USD')."),
  asOf: z
    .string()
    .optional()
    .describe('When the institution last updated the balances, when it says.'),
})

export type FinancialAccountBalances = z.infer<
  typeof FinancialAccountBalancesSchema
>

export const FinancialAccountHolderCategorySchema = z
  .enum(['personal', 'business'])
  .describe(
    'Whether the account is held personally or by a business, when the institution says.',
  )

export type FinancialAccountHolderCategory = z.infer<
  typeof FinancialAccountHolderCategorySchema
>

export const FinancialAccountSchema = z
  .object({
    id: z
      .string()
      .describe(
        'Provider-stable account identifier. Stable across refreshes; transactions reference it as accountId.',
      ),
    name: z
      .string()
      .describe(
        "Account name the institution or the user gave it (e.g. 'TOTAL CHECKING', 'Sapphire Preferred').",
      ),
    officialName: z
      .string()
      .optional()
      .describe(
        "The institution's official product name, when it differs from name.",
      ),
    mask: z
      .string()
      .optional()
      .describe(
        "Last 2-4 characters of the account number as the institution displays it (e.g. '1234').",
      ),
    type: FinancialAccountTypeSchema,
    subtype: z
      .string()
      .optional()
      .describe(
        "Specific kind within type, free-form (e.g. 'checking', 'savings', 'credit card', 'mortgage', 'auto', '401k').",
      ),
    balances: FinancialAccountBalancesSchema.optional(),
    holderCategory: FinancialAccountHolderCategorySchema.optional(),
    status: z
      .string()
      .optional()
      .describe(
        "Account state as the institution reports it, free-form (e.g. 'open', 'closed', 'restricted'). Absent when not shown.",
      ),
  })
  .describe(
    "An account held at a financial institution: a bank deposit account, credit card, loan or investment account. Modelled on Plaid's Account so it generalizes across institutions. Money is numeric with an ISO 4217 currency code.",
  )

export type FinancialAccount = z.infer<typeof FinancialAccountSchema>
