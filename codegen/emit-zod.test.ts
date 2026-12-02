import { describe, expect, it } from 'vitest'

import { emitZod, zodFileName } from './emit-zod.ts'
import { trip } from './fixtures.ts'

describe('emitZod', () => {
  const out = emitZod(trip)

  it('names the file in kebab case', () => {
    expect(zodFileName('AggregateStat')).toBe('aggregate-stat.ts')
  })

  it('imports zod and cross-schema references', () => {
    expect(out).toContain(`import { z } from 'zod'`)
    expect(out).toContain(`import { CoverageSchema } from './coverage.ts'`)
  })

  it('exports the type id, a schema and an inferred type per declaration', () => {
    expect(out).toContain(`export const TripType = 'uplink:Trip/v1' as const`)
    for (const name of ['TripKind', 'TripLeg', 'Trip']) {
      expect(out).toContain(`export const ${name}Schema = `)
      expect(out).toContain(
        `export type ${name} = z.infer<typeof ${name}Schema>`,
      )
    }
    expect(out.indexOf('TripLegSchema =')).toBeLessThan(
      out.indexOf('TripSchema ='),
    )
  })

  it('renders each property type, optionality and description', () => {
    expect(out).toContain(`id: z.string().describe('Stable id.'),`)
    expect(out).toContain(`kind: TripKindSchema,`)
    expect(out).toContain(`nights: z.number().int().min(0).optional(),`)
    expect(out).toContain(`miles: z.number().min(0).max(10).optional(),`)
    expect(out).toContain(`refundable: z.boolean().optional(),`)
    expect(out).toContain(`fare: z.union([z.number(), z.string()]).optional(),`)
    expect(out).toContain(
      `extras: z.record(z.string(), z.unknown()).optional(),`,
    )
    expect(out).toContain(`legs: z.array(TripLegSchema).optional(),`)
    expect(out).toContain(`coverages: z.array(CoverageSchema).optional(),`)
    expect(out).toContain(
      `z.enum(['flight', 'W-2']).describe('What sort of trip.')`,
    )
    expect(out).toContain(`}).describe('A trip.')`)
  })
})
