import { describe, expect, it } from 'vitest'

import { loadSchemas } from '../codegen/parse.ts'
import * as vocabulary from './index.ts'

describe('@uplink-code/vocabulary', () => {
  const exports = vocabulary as Record<string, unknown>

  it('exports a type id and a schema for every declaration in schemas/', () => {
    for (const model of loadSchemas()) {
      expect(exports[`${model.name}Type`]).toBe(model.id)
      expect(
        vocabulary.UplinkContext[
          model.name as keyof typeof vocabulary.UplinkContext
        ],
      ).toBe(model.id)
      for (const decl of model.decls) {
        expect(exports[`${decl.name}Schema`], decl.name).toBeDefined()
      }
    }
  })
})
