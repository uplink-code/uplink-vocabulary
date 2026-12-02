// Render a SchemaModel as a zod module. Output is unformatted; main.ts
// runs it through prettier.

import type { Decl, SchemaModel, TypeRef } from './model.ts'

export function zodFileName(name: string): string {
  return `${name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}.ts`
}

export function emitZod(model: SchemaModel): string {
  const local = new Map(model.decls.map(d => [d.name, d]))
  const lines = [
    `// Generated from schemas/${model.file} by codegen/main.ts — do not edit.`,
    '',
    `import { z } from 'zod'`,
    ...model.imports.map(
      name =>
        `import { ${name}Schema } from './${zodFileName(name).replace(/\.ts$/, '')}.ts'`,
    ),
    '',
    `export const ${model.name}Type = ${lit(model.id)} as const`,
  ]
  for (const decl of model.decls) {
    lines.push(
      '',
      `export const ${decl.name}Schema = ${declExpr(decl, local)}`,
      '',
    )
    lines.push(`export type ${decl.name} = z.infer<typeof ${decl.name}Schema>`)
  }
  return lines.join('\n') + '\n'
}

function declExpr(decl: Decl, local: Map<string, Decl>): string {
  const body =
    decl.kind === 'enum'
      ? `z.enum([${decl.values.map(lit).join(', ')}])`
      : `z.object({\n${decl.properties
          .map(p => {
            let expr = typeExpr(p.type)
            if (!p.required) expr += '.optional()'
            const inherited =
              p.type.kind === 'named' &&
              local.get(p.type.name)?.description === p.description
            if (p.description && !inherited)
              expr += `.describe(${lit(p.description)})`
            return `  ${p.name}: ${expr},`
          })
          .join('\n')}\n})`
  return decl.description ? `${body}.describe(${lit(decl.description)})` : body
}

function typeExpr(t: TypeRef): string {
  switch (t.kind) {
    case 'string':
      return 'z.string()'
    case 'number':
    case 'integer':
      return (
        'z.number()' +
        (t.kind === 'integer' ? '.int()' : '') +
        (t.minimum !== undefined ? `.min(${t.minimum})` : '') +
        (t.maximum !== undefined ? `.max(${t.maximum})` : '')
      )
    case 'boolean':
      return 'z.boolean()'
    case 'numberOrString':
      return 'z.union([z.number(), z.string()])'
    case 'json':
      return 'z.record(z.string(), z.unknown())'
    case 'array':
      return `z.array(${typeExpr(t.items)})`
    case 'named':
      return `${t.name}Schema`
  }
}

function lit(s: string): string {
  return `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
}
