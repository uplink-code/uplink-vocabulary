import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { TaxFormSchema, TaxFormType } from './index.ts'
import { UplinkContext } from './context.ts'

const jsonSchema = JSON.parse(
  readFileSync(new URL('../schemas/TaxForm.json', import.meta.url), 'utf-8'),
) as {
  $id: string
  required: string[]
  properties: Record<string, unknown>
}

const file = {
  filename: 'gusto-w2-2025.pdf',
  contentType: 'application/pdf',
  flowId: '0000002a',
  bytes: 48213,
}

describe('uplink:TaxForm/v1', () => {
  it('accepts a W-2 with its PDF', () => {
    const form = TaxFormSchema.parse({
      id: '12345678',
      formType: 'W-2',
      taxYear: 2025,
      file,
    })
    expect(form.taxYear).toBe(2025)
  })

  it('needs id, formType, and file', () => {
    expect(() => TaxFormSchema.parse({ id: '1', formType: 'W-2' })).toThrow()
    expect(() => TaxFormSchema.parse({ id: '1', file })).toThrow()
    expect(() =>
      TaxFormSchema.parse({ id: '1', formType: '1040', file }),
    ).toThrow()
  })

  it('mirrors the JSON Schema and is registered in the context', () => {
    expect(jsonSchema.$id).toBe(TaxFormType)
    expect(UplinkContext.TaxForm).toBe(TaxFormType)
    expect(Object.keys(TaxFormSchema.shape).sort()).toEqual(
      Object.keys(jsonSchema.properties).sort(),
    )
    expect(jsonSchema.required).toEqual(['id', 'formType', 'file'])
  })
})
