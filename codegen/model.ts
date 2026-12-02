// Language-neutral model of one vocabulary schema — what the zod and
// Swift emitters render from.

export type TypeRef =
  | { kind: 'string' }
  | { kind: 'number'; minimum?: number; maximum?: number }
  | { kind: 'integer'; minimum?: number; maximum?: number }
  | { kind: 'boolean' }
  | { kind: 'numberOrString' }
  /** Free-form object (`additionalProperties: true`, no properties). */
  | { kind: 'json' }
  | { kind: 'array'; items: TypeRef }
  /** A titled object or enum, declared in this schema or another one. */
  | { kind: 'named'; name: string }

export type Property = {
  name: string
  type: TypeRef
  required: boolean
  description?: string
}

export type ObjectDecl = {
  kind: 'object'
  name: string
  description?: string
  properties: Property[]
}

export type EnumDecl = {
  kind: 'enum'
  name: string
  description?: string
  values: string[]
}

export type Decl = ObjectDecl | EnumDecl

export type SchemaModel = {
  /** `uplink:LoyaltyAccount/v1` */
  id: string
  /** `LoyaltyAccount` — the root declaration's name. */
  name: string
  /** Source file name, for the generated header. */
  file: string
  /** Dependencies first; the root declaration is last. */
  decls: Decl[]
  /** Root names of other schemas this one references. */
  imports: string[]
}
