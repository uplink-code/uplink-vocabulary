import type { SchemaModel } from './model.ts'
import { parseSchema } from './parse.ts'

// A schema touching every TypeRef kind, shared by the emitter tests.
export const trip: SchemaModel = parseSchema(
  {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: 'uplink:Trip/v1',
    type: 'object',
    description: 'A trip.',
    required: ['id', 'kind'],
    properties: {
      id: { type: 'string', description: 'Stable id.' },
      kind: {
        title: 'TripKind',
        type: 'string',
        enum: ['flight', 'W-2'],
        description: 'What sort of trip.',
      },
      nights: { type: 'integer', minimum: 0 },
      miles: { type: 'number', minimum: 0, maximum: 10 },
      refundable: { type: 'boolean' },
      fare: { type: ['number', 'string'] },
      extras: { type: 'object', additionalProperties: true },
      legs: {
        type: 'array',
        items: {
          title: 'TripLeg',
          type: 'object',
          required: ['from'],
          properties: { from: { type: 'string' } },
        },
      },
      coverages: { type: 'array', items: { $ref: 'uplink:Coverage/v1' } },
    },
  },
  'Trip.json',
)
