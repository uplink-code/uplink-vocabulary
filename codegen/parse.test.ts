import { describe, expect, it } from 'vitest'

import { loadSchemas, parseSchema } from './parse.ts'

const base = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  type: 'object',
}

describe('parseSchema', () => {
  it('names the root after the $id and keeps required + optional fields', () => {
    const model = parseSchema({
      ...base,
      $id: 'uplink:Thing/v1',
      description: 'A thing.',
      required: ['name'],
      properties: {
        name: { type: 'string', description: 'What it is called.' },
        count: { type: 'integer', minimum: 0 },
        score: { type: 'number' },
        open: { type: 'boolean' },
        tags: { type: 'array', items: { type: 'string' } },
        value: { type: ['number', 'string'] },
        when: { type: 'string', format: 'date-time' },
      },
    })

    expect(model.id).toBe('uplink:Thing/v1')
    expect(model.name).toBe('Thing')
    const root = model.decls[model.decls.length - 1]
    expect(root).toMatchObject({
      kind: 'object',
      name: 'Thing',
      description: 'A thing.',
    })
    expect(root.kind === 'object' && root.properties).toEqual([
      {
        name: 'name',
        type: { kind: 'string' },
        required: true,
        description: 'What it is called.',
      },
      { name: 'count', type: { kind: 'integer', minimum: 0 }, required: false },
      { name: 'score', type: { kind: 'number' }, required: false },
      { name: 'open', type: { kind: 'boolean' }, required: false },
      {
        name: 'tags',
        type: { kind: 'array', items: { kind: 'string' } },
        required: false,
      },
      { name: 'value', type: { kind: 'numberOrString' }, required: false },
      { name: 'when', type: { kind: 'string' }, required: false },
    ])
  })

  it('declares titled nested objects, enums and $defs before the root', () => {
    const model = parseSchema({
      ...base,
      $id: 'uplink:Trip/v1',
      required: ['kind'],
      properties: {
        kind: { title: 'TripKind', type: 'string', enum: ['flight', 'hotel'] },
        legs: {
          type: 'array',
          items: {
            title: 'TripLeg',
            type: 'object',
            properties: { from: { type: 'string' } },
          },
        },
        price: { $ref: '#/$defs/money' },
      },
      $defs: {
        money: {
          title: 'Money',
          type: 'object',
          required: ['amount'],
          properties: { amount: { type: 'number' } },
        },
      },
    })

    expect(model.decls.map(d => `${d.kind}:${d.name}`)).toEqual([
      'enum:TripKind',
      'object:TripLeg',
      'object:Money',
      'object:Trip',
    ])
    expect(model.decls[0]).toMatchObject({ values: ['flight', 'hotel'] })
    const root = model.decls[3]
    expect(root.kind === 'object' && root.properties.map(p => p.type)).toEqual([
      { kind: 'named', name: 'TripKind' },
      { kind: 'array', items: { kind: 'named', name: 'TripLeg' } },
      { kind: 'named', name: 'Money' },
    ])
  })

  it('records a cross-schema $ref as an import', () => {
    const model = parseSchema({
      ...base,
      $id: 'uplink:Policy/v1',
      properties: {
        coverages: { type: 'array', items: { $ref: 'uplink:Coverage/v1' } },
      },
    })

    expect(model.imports).toEqual(['Coverage'])
    const root = model.decls[0]
    expect(root.kind === 'object' && root.properties[0].type).toEqual({
      kind: 'array',
      items: { kind: 'named', name: 'Coverage' },
    })
  })

  it('maps a free-form object to json', () => {
    const model = parseSchema({
      ...base,
      $id: 'uplink:Plan/v1',
      properties: { features: { type: 'object', additionalProperties: true } },
    })
    const root = model.decls[0]
    expect(root.kind === 'object' && root.properties[0].type).toEqual({
      kind: 'json',
    })
  })

  it('rejects an untitled nested object', () => {
    expect(() =>
      parseSchema({
        ...base,
        $id: 'uplink:Bad/v1',
        properties: {
          inner: { type: 'object', properties: { a: { type: 'string' } } },
        },
      }),
    ).toThrow(/uplink:Bad\/v1 .*inner.* needs a title/)
  })

  it('rejects an unsupported keyword', () => {
    expect(() =>
      parseSchema({
        ...base,
        $id: 'uplink:Bad/v1',
        properties: {
          either: { oneOf: [{ type: 'string' }, { type: 'number' }] },
        },
      }),
    ).toThrow(/uplink:Bad\/v1 .*either.* unsupported keyword "oneOf"/)
  })
})

describe('parseSchema rejects keywords it would drop', () => {
  const bad =
    (
      properties: Record<string, unknown>,
      extra: Record<string, unknown> = {},
    ) =>
    () =>
      parseSchema({ ...base, $id: 'uplink:Bad/v1', properties, ...extra })

  it('checks $defs entries like inline nodes', () => {
    expect(
      bad(
        { a: { $ref: '#/$defs/x' } },
        { $defs: { x: { title: 'X', oneOf: [] } } },
      ),
    ).toThrow(/unsupported keyword "oneOf"/)
  })

  it('declares a $defs string enum as an enum', () => {
    const model = parseSchema({
      ...base,
      $id: 'uplink:Ok/v1',
      properties: { a: { $ref: '#/$defs/kind' } },
      $defs: { kind: { title: 'Kind', type: 'string', enum: ['x'] } },
    })
    expect(model.decls[0]).toEqual({
      kind: 'enum',
      name: 'Kind',
      values: ['x'],
    })
  })

  it('rejects a recursive $ref', () => {
    expect(
      bad(
        { a: { $ref: '#/$defs/node' } },
        {
          $defs: {
            node: {
              title: 'Node',
              type: 'object',
              properties: { next: { $ref: '#/$defs/node' } },
            },
          },
        },
      ),
    ).toThrow(/recursive \$ref/)
  })

  it('rejects required names that are not properties', () => {
    expect(bad({ a: { type: 'string' } }, { required: ['b'] })).toThrow(
      /required "b" is not a property/,
    )
  })

  it('rejects enum on a non-string', () => {
    expect(bad({ a: { type: 'integer', enum: [1, 2] } })).toThrow(
      /"enum" does not apply to integer/,
    )
  })

  it('rejects $ref siblings other than title and description', () => {
    expect(bad({ a: { $ref: 'uplink:Coverage/v1', type: 'object' } })).toThrow(
      /\$ref allows only title and description beside it/,
    )
  })

  it('rejects a schema-valued additionalProperties', () => {
    expect(
      bad({
        a: {
          type: 'object',
          title: 'A',
          properties: {},
          additionalProperties: { type: 'string' },
        },
      }),
    ).toThrow(/additionalProperties must be true or false/)
  })

  it('rejects type names that shadow Swift, Foundation or Uplink SDK types', () => {
    expect(() =>
      parseSchema({ ...base, $id: 'uplink:Address/v1', properties: {} }),
    ).toThrow(/"Address" is reserved/)
    expect(
      bad({ a: { title: 'Data', type: 'object', properties: {} } }),
    ).toThrow(/"Data" is reserved/)
  })

  it('rejects numeric bounds on a non-number', () => {
    expect(bad({ a: { type: 'string', minimum: 0 } })).toThrow(
      /"minimum" does not apply to string/,
    )
  })
})

describe('loadSchemas', () => {
  it('parses every schema in schemas/ with unique type names', () => {
    const models = loadSchemas()
    expect(models.length).toBeGreaterThan(15)
    const names = models.flatMap(m => m.decls.map(d => d.name))
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([])
  })
})
