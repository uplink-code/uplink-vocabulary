// Optional JSON-LD annotation helper. Wrapping a converted payload
// with annotate() stamps @context + @type on the object so downstream
// consumers can identify the type without side-channel metadata (e.g.
// after being stored to disk, forwarded to a webhook, or fed to an
// LLM). Non-JSON-LD consumers ignore the two extra keys.

import { UplinkContext, type UplinkContextType } from './context.ts'

export type Annotated<T> = T & {
  '@context': UplinkContextType
  '@type': string
}

export function annotate<T extends object>(
  data: T,
  type: string,
): Annotated<T> {
  return {
    '@context': UplinkContext,
    '@type': type,
    ...data,
  }
}
