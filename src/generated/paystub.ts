// Generated from schemas/Paystub.json by codegen/main.ts — do not edit.

import { z } from 'zod'
import { FileReferenceSchema } from './file-reference.ts'

export const PaystubType = 'uplink:Paystub/v1' as const

export const DisbursementMethodSchema = z
  .enum(['check', 'deposit'])
  .describe(
    'How the employer disbursed the pay: paper check or direct deposit.',
  )

export type DisbursementMethod = z.infer<typeof DisbursementMethodSchema>

export const EarningLineSchema = z.object({
  label: z
    .string()
    .describe(
      "Provider-supplied earning label (e.g. 'Regular', 'Overtime', 'Sick', 'Holiday').",
    ),
  amount: z
    .string()
    .describe('Amount for this line, human-formatted with currency.'),
  ytdAmount: z
    .string()
    .optional()
    .describe('Year-to-date total for this earning category.'),
  hours: z
    .string()
    .optional()
    .describe(
      'Hours associated with this line (applicable to hourly earnings).',
    ),
  rate: z
    .string()
    .optional()
    .describe("Pay rate for this line (e.g. '$24.50/hr')."),
})

export type EarningLine = z.infer<typeof EarningLineSchema>

export const DeductionCategorySchema = z
  .enum(['taxes', 'benefits', 'retirement', 'other'])
  .describe(
    'Deduction group. Taxes = federal/state/FICA. Benefits = health, dental, vision. Retirement = 401(k), Roth, HSA. Other = garnishments, uniform, misc.',
  )

export type DeductionCategory = z.infer<typeof DeductionCategorySchema>

export const DeductionLineSchema = z.object({
  category: DeductionCategorySchema.optional(),
  label: z
    .string()
    .describe(
      "Provider-supplied deduction label (e.g. 'Federal Income Tax', 'Medical - Blue Cross', '401(k) Pre-Tax').",
    ),
  amount: z
    .string()
    .describe(
      'Deduction amount for this period, human-formatted with currency.',
    ),
  ytdAmount: z
    .string()
    .optional()
    .describe('Year-to-date deduction total for this line.'),
})

export type DeductionLine = z.infer<typeof DeductionLineSchema>

export const PaystubSchema = z
  .object({
    id: z
      .string()
      .describe(
        'Stable identifier from the source system. Combined with an Employment context, uniquely identifies a paystub across refreshes.',
      ),
    payDate: z
      .string()
      .optional()
      .describe(
        'The check / direct-deposit date this statement covers. Optional because some providers occasionally emit paystubs without a settled pay date (e.g. scheduled but unfunded runs).',
      ),
    periodStart: z
      .string()
      .optional()
      .describe('Start of the pay period this statement covers.'),
    periodEnd: z
      .string()
      .optional()
      .describe('End of the pay period this statement covers.'),
    grossAmount: z
      .string()
      .optional()
      .describe(
        "Gross earnings for the period, human-formatted with currency (e.g. '$4,230.00').",
      ),
    netAmount: z
      .string()
      .optional()
      .describe('Take-home pay for the period after deductions + taxes.'),
    ytdGrossAmount: z
      .string()
      .optional()
      .describe('Year-to-date gross earnings as of this statement.'),
    ytdNetAmount: z
      .string()
      .optional()
      .describe('Year-to-date take-home pay as of this statement.'),
    hours: z
      .string()
      .optional()
      .describe(
        "Hours worked in this period, if the source tracks them (typically hourly employees). Free-form string to preserve provider precision (e.g. '80.00', '72.5').",
      ),
    paymentMethod: DisbursementMethodSchema.optional(),
    earnings: z
      .array(EarningLineSchema)
      .optional()
      .describe(
        'Per-line earnings breakdown (regular, overtime, bonus, PTO, etc.). Order matches how the provider surfaces them on the statement.',
      ),
    deductions: z
      .array(DeductionLineSchema)
      .optional()
      .describe(
        'Per-line deductions (taxes, benefits, retirement, garnishments). `category` groups them so consumers can present tax withholdings separately from benefit elections.',
      ),
    file: FileReferenceSchema.optional().describe(
      'The statement as the provider renders it, typically a PDF.',
    ),
  })
  .describe(
    "A single pay statement. Emitted by payroll connectors after normalizing each provider's per-period pay data. Monetary amounts are human-formatted strings (e.g. '$1,240.50') because payroll data typically flows into UIs verbatim and preserving the provider's currency + precision avoids reformatting drift; consumers doing math should parse.",
  )

export type Paystub = z.infer<typeof PaystubSchema>
