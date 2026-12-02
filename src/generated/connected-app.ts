// Generated from schemas/ConnectedApp.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const ConnectedAppType = 'uplink:ConnectedApp/v1' as const

export const ConnectedAppSchema = z
  .object({
    id: z
      .string()
      .optional()
      .describe('Provider id of the authorization or app, when exposed.'),
    name: z.string().describe('App or website name as the provider lists it.'),
    developer: z
      .string()
      .optional()
      .describe('Company or developer that owns the app.'),
    authorizedDate: z
      .string()
      .optional()
      .describe(
        'When the user first authorized the app. ISO 8601 when parseable, otherwise provider-formatted.',
      ),
    status: z
      .string()
      .optional()
      .describe(
        "Authorization state, free-form (e.g. 'active', 'expired', 'revoked'). Absent when the provider doesn't say.",
      ),
    access: z
      .array(z.string())
      .optional()
      .describe(
        "What the app can use, as the provider words it (e.g. 'Name', 'Email'). Absent when not exposed.",
      ),
    sharedEmail: z
      .string()
      .optional()
      .describe(
        'Email address shared with the app, such as a private relay address, when exposed.',
      ),
  })
  .describe(
    'A third-party app or website the user authorized to sign in with, or read data from, their account at this provider (Sign in with Apple, Google third-party access). One record per authorization.',
  )

export type ConnectedApp = z.infer<typeof ConnectedAppSchema>
