// Generated from schemas/TaxForm.json by codegen/main.ts — do not edit.

import { z } from 'zod'
import { FileReferenceSchema } from './file-reference.ts'

export const TaxFormType = 'uplink:TaxForm/v1' as const

export const TaxFormKindSchema = z
  .enum(['W-2'])
  .describe(
    'IRS form type. Grows as connectors add more (1099-NEC, W-2c, ...).',
  )

export type TaxFormKind = z.infer<typeof TaxFormKindSchema>

export const TaxFormSchema = z
  .object({
    id: z
      .string()
      .describe(
        'Stable identifier from the source system. Uniquely identifies the form across refreshes.',
      ),
    formType: TaxFormKindSchema,
    taxYear: z
      .number()
      .int()
      .optional()
      .describe('Tax year the form reports on (e.g. 2025).'),
    file: FileReferenceSchema.describe('The form as issued, typically a PDF.'),
  })
  .describe(
    'A tax form issued to the user (W-2 today), as the original document. Emitted by payroll connectors; box values are not parsed out.',
  )

export type TaxForm = z.infer<typeof TaxFormSchema>
