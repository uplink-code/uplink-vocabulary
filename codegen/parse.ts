// Parse the vocabulary's JSON Schema subset into the codegen model.
// Anything outside the subset is an error, so a schema can't use a
// keyword the generated types would silently ignore.

import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import type { Decl, Property, SchemaModel, TypeRef } from './model.ts'

export const SCHEMAS_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'schemas',
)

type Node = Record<string, unknown>

const ALLOWED = new Set([
  '$schema',
  '$id',
  '$defs',
  '$ref',
  'title',
  'description',
  'type',
  'properties',
  'required',
  'additionalProperties',
  'items',
  'enum',
  'format',
  'contentEncoding',
  'minimum',
  'maximum',
])

// Generated type names that would shadow Swift, Foundation or Uplink iOS
// SDK types in apps importing UplinkVocabulary alongside them.
const RESERVED = new Set([
  'Address',
  'Array',
  'Bool',
  'Codable',
  'Data',
  'Date',
  'Decimal',
  'Dictionary',
  'Double',
  'Error',
  'Int',
  'JSONValue',
  'NumberOrString',
  'Optional',
  'Result',
  'Set',
  'String',
  'URL',
  'UUID',
  'VocabularyEntity',
  'Worker',
])

// Keywords that only mean something for one JSON type.
const APPLIES_TO: Record<string, string[]> = {
  enum: ['string'],
  format: ['string'],
  contentEncoding: ['string'],
  minimum: ['number', 'integer'],
  maximum: ['number', 'integer'],
  items: ['array'],
  properties: ['object'],
  required: ['object'],
  additionalProperties: ['object'],
}

export function loadSchemas(dir: string = SCHEMAS_DIR): SchemaModel[] {
  return readdirSync(dir)
    .filter(f => f.endsWith('.json'))
    .sort()
    .map(f => {
      const raw = JSON.parse(readFileSync(join(dir, f), 'utf-8')) as Node
      return parseSchema(raw, f)
    })
}

export function parseSchema(schema: Node, file = ''): SchemaModel {
  const id = schema.$id
  if (typeof id !== 'string' || !/^uplink:[A-Za-z]+\/v\d+$/.test(id)) {
    throw new Error(`${file}: $id must look like uplink:Name/v1`)
  }
  const name = typeNameOf(id)
  const decls: Decl[] = []
  const imports = new Set<string>()
  const defs = (schema.$defs ?? {}) as Record<string, Node>
  const resolvedDefs = new Map<string, TypeRef>()
  const resolvingDefs = new Set<string>()

  const fail = (path: string, message: string): never => {
    throw new Error(`${id} ${path}: ${message}`)
  }

  const declare = (decl: Decl, path: string) => {
    if (RESERVED.has(decl.name))
      fail(path, `type name "${decl.name}" is reserved`)
    const existing = decls.find(d => d.name === decl.name)
    if (existing) {
      if (JSON.stringify(existing) !== JSON.stringify(decl)) {
        fail(path, `title "${decl.name}" is used for two different shapes`)
      }
      return
    }
    decls.push(decl)
  }

  const check = (node: Node, path: string) => {
    for (const key of Object.keys(node)) {
      if (!ALLOWED.has(key)) fail(path, `unsupported keyword "${key}"`)
    }
  }

  const objectDecl = (node: Node, declName: string, path: string): Decl => {
    const required = new Set((node.required as string[] | undefined) ?? [])
    for (const r of required) {
      if (!Object.hasOwn(node.properties ?? {}, r)) {
        fail(path, `required "${r}" is not a property`)
      }
    }
    if (
      node.additionalProperties !== undefined &&
      typeof node.additionalProperties !== 'boolean'
    ) {
      fail(path, 'additionalProperties must be true or false')
    }
    const properties: Property[] = Object.entries(
      (node.properties ?? {}) as Record<string, Node>,
    ).map(([prop, child]) => {
      const p: Property = {
        name: prop,
        type: typeOf(child, `${path}.${prop}`),
        required: required.has(prop),
      }
      if (typeof child.description === 'string')
        p.description = child.description
      return p
    })
    const decl: Decl = { kind: 'object', name: declName, properties }
    if (typeof node.description === 'string')
      decl.description = node.description
    return decl
  }

  const typeOf = (node: Node, path: string): TypeRef => {
    check(node, path)
    const ref = node.$ref
    if (typeof ref === 'string') {
      for (const key of Object.keys(node)) {
        if (!['$ref', 'title', 'description'].includes(key)) {
          fail(path, '$ref allows only title and description beside it')
        }
      }
      if (ref.startsWith('#/$defs/')) {
        const key = ref.slice('#/$defs/'.length)
        const def = defs[key] ?? fail(path, `unknown $defs entry "${key}"`)
        if (typeof def.title !== 'string')
          fail(path, `$defs.${key} needs a title`)
        const resolved = resolvedDefs.get(key)
        if (resolved) return resolved
        if (resolvingDefs.has(key)) fail(path, `recursive $ref "${ref}"`)
        resolvingDefs.add(key)
        const t = typeOf(def, `$defs.${key}`)
        resolvingDefs.delete(key)
        resolvedDefs.set(key, t)
        return t
      }
      if (ref.startsWith('uplink:')) {
        const other = typeNameOf(ref)
        imports.add(other)
        return { kind: 'named', name: other }
      }
      return fail(path, `unsupported $ref "${ref}"`)
    }
    const type = node.type
    for (const [keyword, types] of Object.entries(APPLIES_TO)) {
      if (node[keyword] !== undefined && !types.includes(String(type))) {
        fail(path, `"${keyword}" does not apply to ${[type].flat().join('|')}`)
      }
    }
    if (Array.isArray(type)) {
      if (
        type.length === 2 &&
        type.includes('number') &&
        type.includes('string')
      ) {
        return { kind: 'numberOrString' }
      }
      return fail(path, `unsupported type union ${JSON.stringify(type)}`)
    }
    switch (type) {
      case 'string': {
        if (Array.isArray(node.enum)) {
          const title = node.title
          if (typeof title !== 'string') fail(path, 'enum needs a title')
          const decl: Decl = {
            kind: 'enum',
            name: title as string,
            values: node.enum as string[],
          }
          if (typeof node.description === 'string')
            decl.description = node.description
          declare(decl, path)
          return { kind: 'named', name: title as string }
        }
        return { kind: 'string' }
      }
      case 'number':
      case 'integer': {
        const t: Extract<TypeRef, { kind: 'number' | 'integer' }> = {
          kind: type,
        }
        if (typeof node.minimum === 'number') t.minimum = node.minimum
        if (typeof node.maximum === 'number') t.maximum = node.maximum
        return t
      }
      case 'boolean':
        return { kind: 'boolean' }
      case 'array':
        if (!node.items) fail(path, 'array needs items')
        return { kind: 'array', items: typeOf(node.items as Node, `${path}[]`) }
      case 'object': {
        if (!node.properties) {
          if (node.additionalProperties === true) return { kind: 'json' }
          fail(path, 'object needs properties or additionalProperties: true')
        }
        const title = node.title
        if (typeof title !== 'string') fail(path, 'nested object needs a title')
        declare(objectDecl(node, title as string, path), path)
        return { kind: 'named', name: title as string }
      }
      default:
        return fail(path, `unsupported type ${JSON.stringify(type)}`)
    }
  }

  check(schema, '(root)')
  if (schema.type !== 'object') fail('(root)', 'root must be an object')
  declare(objectDecl(schema, name, '(root)'), '(root)')
  imports.delete(name)
  return { id, name, file, decls, imports: [...imports].sort() }
}

function typeNameOf(id: string): string {
  return id.slice('uplink:'.length).split('/')[0]
}
