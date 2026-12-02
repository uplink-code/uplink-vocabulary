// Render a SchemaModel as Swift Codable types for the UplinkVocabulary
// package. Enums are RawRepresentable structs so an unknown value decodes
// instead of failing the whole payload.

import type { EnumDecl, ObjectDecl, SchemaModel, TypeRef } from './model.ts'

const KEYWORDS = new Set([
  'associatedtype',
  'class',
  'deinit',
  'enum',
  'extension',
  'fileprivate',
  'func',
  'import',
  'init',
  'inout',
  'internal',
  'let',
  'open',
  'operator',
  'private',
  'protocol',
  'public',
  'rethrows',
  'static',
  'struct',
  'subscript',
  'typealias',
  'var',
  'break',
  'case',
  'continue',
  'default',
  'defer',
  'do',
  'else',
  'fallthrough',
  'for',
  'guard',
  'if',
  'in',
  'repeat',
  'return',
  'switch',
  'where',
  'while',
  'as',
  'catch',
  'false',
  'is',
  'nil',
  'self',
  'Self',
  'super',
  'throw',
  'throws',
  'true',
  'try',
  'Type',
])

export function emitSwift(model: SchemaModel): string {
  const blocks = model.decls.map(decl =>
    decl.kind === 'enum'
      ? enumDecl(decl)
      : objectDecl(decl, decl.name === model.name ? model.id : undefined),
  )
  return (
    [
      `// Generated from vocabulary/schemas/${model.file} by vocabulary/codegen — do not edit.`,
      ...blocks,
    ].join('\n\n') + '\n'
  )
}

export function emitSwiftRegistry(models: SchemaModel[]): string {
  return [
    '// Generated from vocabulary/schemas by vocabulary/codegen — do not edit.',
    '',
    '/// Every top-level vocabulary type.',
    'public let vocabularyEntities: [any VocabularyEntity.Type] = [',
    ...models.map(m => `    ${m.name}.self,`),
    ']',
    '',
  ].join('\n')
}

function enumDecl(decl: EnumDecl): string {
  return [
    ...doc(decl.description, ''),
    `public struct ${decl.name}: RawRepresentable, Codable, Hashable, Sendable {`,
    '    public let rawValue: String',
    '    public init(rawValue: String) { self.rawValue = rawValue }',
    '',
    ...decl.values.map(
      v =>
        `    public static let ${ident(caseName(v))} = ${decl.name}(rawValue: ${JSON.stringify(v)})`,
    ),
    '}',
  ].join('\n')
}

function objectDecl(decl: ObjectDecl, vocabularyType?: string): string {
  const props = decl.properties.map(p => ({
    ...p,
    swiftName: ident(p.name),
    swiftType: swiftType(p.type) + (p.required ? '' : '?'),
  }))
  const params = props
    .map(p => `${p.swiftName}: ${p.swiftType}${p.required ? '' : ' = nil'}`)
    .join(', ')
  return [
    ...doc(decl.description, ''),
    `public struct ${decl.name}: ${vocabularyType ? 'VocabularyEntity' : 'Codable, Hashable, Sendable'} {`,
    ...(vocabularyType
      ? [
          `    public static let vocabularyType = ${JSON.stringify(vocabularyType)}`,
          '',
        ]
      : []),
    ...props.flatMap(p => [
      ...doc(p.description, '    '),
      `    public let ${p.swiftName}: ${p.swiftType}`,
    ]),
    '',
    `    public init(${params}) {`,
    ...props.map(p => `        self.${p.swiftName} = ${p.swiftName}`),
    '    }',
    '}',
  ].join('\n')
}

function swiftType(t: TypeRef): string {
  switch (t.kind) {
    case 'string':
      return 'String'
    case 'number':
      return 'Double'
    case 'integer':
      return 'Int'
    case 'boolean':
      return 'Bool'
    case 'numberOrString':
      return 'NumberOrString'
    case 'json':
      return '[String: JSONValue]'
    case 'array':
      return `[${swiftType(t.items)}]`
    case 'named':
      return t.name
  }
}

function doc(text: string | undefined, indent: string): string[] {
  return text
    ? text.split('\n').map(line => `${indent}/// ${line}`.trimEnd())
    : []
}

function caseName(value: string): string {
  const words = value.split(/[^A-Za-z0-9]+/).filter(Boolean)
  const name = words
    .map((w, i) =>
      i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase(),
    )
    .join('')
  return /^[0-9]/.test(name) ? `_${name}` : name
}

function ident(name: string): string {
  return KEYWORDS.has(name) ? `\`${name}\`` : name
}
