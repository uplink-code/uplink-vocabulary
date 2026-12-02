// Generated from schemas/FileReference.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const FileReferenceType = 'uplink:FileReference/v1' as const

export const FileReferenceSchema = z
  .object({
    filename: z
      .string()
      .describe("Suggested filename for saving (e.g. 'gusto-w2-2025.pdf')."),
    contentType: z
      .string()
      .describe("Media type of the content (e.g. 'application/pdf')."),
    flowId: z
      .string()
      .describe(
        'The relay flow whose response body is the file, as eight hex digits, the way the Console and session history spell it.',
      ),
    bytes: z
      .number()
      .int()
      .min(0)
      .optional()
      .describe('Size of the file in bytes.'),
  })
  .describe(
    "A file the connector downloaded during the run, kept in the session's history rather than copied into the output. The bytes travelled through the relay as a `page.request` response; `flowId` names that flow, and the invocation's session id locates it.",
  )

export type FileReference = z.infer<typeof FileReferenceSchema>
