import { describe, expect, it } from 'vitest'

import { emitSwift, emitSwiftRegistry } from './emit-swift.ts'
import { trip } from './fixtures.ts'

describe('emitSwift', () => {
  const out = emitSwift(trip)

  it('declares a tolerant enum as a RawRepresentable struct', () => {
    expect(out).toContain(
      'public struct TripKind: RawRepresentable, Codable, Hashable, Sendable {',
    )
    expect(out).toContain(
      '    public init(rawValue: String) { self.rawValue = rawValue }',
    )
    expect(out).toContain(
      '    public static let flight = TripKind(rawValue: "flight")',
    )
    expect(out).toContain(
      '    public static let w2 = TripKind(rawValue: "W-2")',
    )
  })

  it('declares the root with its vocabulary type id', () => {
    expect(out).toContain('public struct Trip: VocabularyEntity {')
    expect(out).toContain(
      'public struct TripLeg: Codable, Hashable, Sendable {',
    )
    expect(out).toContain(
      '    public static let vocabularyType = "uplink:Trip/v1"',
    )
    expect(out).not.toMatch(/struct TripLeg[^\n]*\n[^\n]*vocabularyType/)
  })

  it('maps each property type, optional when not required', () => {
    expect(out).toContain('    /// Stable id.\n    public let id: String\n')
    expect(out).toContain('    public let kind: TripKind\n')
    expect(out).toContain('    public let nights: Int?\n')
    expect(out).toContain('    public let miles: Double?\n')
    expect(out).toContain('    public let refundable: Bool?\n')
    expect(out).toContain('    public let fare: NumberOrString?\n')
    expect(out).toContain('    public let extras: [String: JSONValue]?\n')
    expect(out).toContain('    public let legs: [TripLeg]?\n')
    expect(out).toContain('    public let coverages: [Coverage]?\n')
  })

  it('gives every struct a public memberwise init defaulting optionals to nil', () => {
    expect(out).toContain(
      '    public init(id: String, kind: TripKind, nights: Int? = nil, miles: Double? = nil, ' +
        'refundable: Bool? = nil, fare: NumberOrString? = nil, extras: [String: JSONValue]? = nil, ' +
        'legs: [TripLeg]? = nil, coverages: [Coverage]? = nil) {',
    )
    expect(out).toContain('        self.id = id\n')
    expect(out).toContain('    public init(from: String) {')
  })

  it('escapes Swift keywords', () => {
    const kw = {
      ...trip,
      decls: [
        {
          kind: 'object' as const,
          name: 'K',
          properties: [
            {
              name: 'default',
              type: { kind: 'string' as const },
              required: true,
            },
          ],
        },
      ],
    }
    expect(emitSwift(kw)).toContain('public let `default`: String')
  })
})

describe('emitSwiftRegistry', () => {
  it('lists every root type', () => {
    expect(emitSwiftRegistry([trip, { ...trip, name: 'Bill' }])).toContain(
      'public let vocabularyEntities: [any VocabularyEntity.Type] = [\n    Trip.self,\n    Bill.self,\n]',
    )
  })
})
