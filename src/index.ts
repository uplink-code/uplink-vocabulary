// Barrel for the uplink semantic vocabulary. The zod schemas + inferred
// types under ./generated are generated from ../schemas/*.json by
// ../codegen (npm run generate).

export * from './generated/index.ts'

export {
  UplinkContext,
  UplinkVocabBase,
  SchemaOrgBase,
  type UplinkContextType,
} from './context.ts'
export { annotate, type Annotated } from './ld.ts'
