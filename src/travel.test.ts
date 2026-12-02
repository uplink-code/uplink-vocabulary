import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { UplinkContext } from './context.ts'
import {
  LoyaltyAccountSchema,
  LoyaltyAccountType,
  ReservationSchema,
  ReservationType,
  PointsActivitySchema,
  PointsActivityType,
  VoucherSchema,
  VoucherType,
} from './index.ts'

function jsonSchema(name: string) {
  return JSON.parse(
    readFileSync(new URL(`../schemas/${name}.json`, import.meta.url), 'utf-8'),
  ) as { $id: string; required: string[]; properties: Record<string, unknown> }
}

describe('uplink:LoyaltyAccount/v1', () => {
  it('accepts a full airline account', () => {
    const acct = LoyaltyAccountSchema.parse({
      program: 'Rapid Rewards',
      memberId: '00012345678',
      tier: 'A-List Preferred',
      tierExpiresOn: '2026-12-31',
      balance: { amount: 44250, unit: 'points' },
      pendingBalance: { amount: 1200, unit: 'points' },
      progress: [
        {
          description: 'Tier qualifying points',
          current: 62100,
          target: 70000,
          unit: 'points',
        },
        {
          description: 'Qualifying flights',
          current: 31,
          target: 40,
          unit: 'flights',
        },
      ],
    })
    expect(acct.balance?.amount).toBe(44250)
  })

  it('needs only program and balance', () => {
    const acct = LoyaltyAccountSchema.parse({
      program: 'Hilton Honors',
      balance: { amount: 0, unit: 'points' },
    })
    expect(acct.tier).toBeUndefined()
    expect(() => LoyaltyAccountSchema.parse({ program: 'x' })).toThrow()
    expect(() =>
      LoyaltyAccountSchema.parse({ balance: { amount: 1, unit: 'points' } }),
    ).toThrow()
  })

  it('rejects string balances and numeric member ids', () => {
    expect(() =>
      LoyaltyAccountSchema.parse({
        program: 'x',
        balance: { amount: '44,250', unit: 'points' },
      }),
    ).toThrow()
    expect(() =>
      LoyaltyAccountSchema.parse({
        program: 'x',
        memberId: 12345,
        balance: { amount: 1, unit: 'points' },
      }),
    ).toThrow()
  })
})

describe('uplink:Reservation/v1', () => {
  it('accepts a flight with segments', () => {
    const res = ReservationSchema.parse({
      confirmationCode: 'XYZ789',
      kind: 'flight',
      status: 'confirmed',
      provider: 'Southwest',
      startDate: '2026-08-14',
      endDate: '2026-08-18',
      travelers: ['Jane Doe'],
      total: '$412.96',
      currency: 'USD',
      segments: [
        {
          carrier: 'WN',
          flightNumber: '1842',
          origin: 'SFO',
          destination: 'AUS',
          departsAt: '2026-08-14T07:15:00-07:00',
          arrivesAt: '2026-08-14T12:40:00-05:00',
          cabin: 'Wanna Get Away',
          seat: '14C',
          status: 'on time',
        },
      ],
      url: 'https://www.southwest.com/air/manage-reservation/',
    })
    expect(res.segments?.[0].origin).toBe('SFO')
  })

  it('accepts a hotel stay', () => {
    const res = ReservationSchema.parse({
      confirmationCode: '1234567890',
      kind: 'hotel',
      provider: 'Hilton',
      startDate: '2026-10-02',
      endDate: '2026-10-05',
      stay: {
        property: 'Hilton Austin',
        address: '500 E 4th St, Austin, TX 78701',
        checkIn: '2026-10-02T16:00',
        checkOut: '2026-10-05T11:00',
        roomType: 'King Guest Room',
        nights: 3,
        rate: '$249.00',
        guests: 2,
      },
    })
    expect(res.stay?.nights).toBe(3)
  })

  it('needs confirmationCode and kind, and rejects unknown kinds', () => {
    expect(
      ReservationSchema.parse({ confirmationCode: 'A', kind: 'car' }),
    ).toEqual({
      confirmationCode: 'A',
      kind: 'car',
    })
    expect(() => ReservationSchema.parse({ kind: 'flight' })).toThrow()
    expect(() =>
      ReservationSchema.parse({ confirmationCode: 'A', kind: 'cruise' }),
    ).toThrow()
  })
})

describe('uplink:PointsActivity/v1', () => {
  it('accepts earn and redemption events', () => {
    const earn = PointsActivitySchema.parse({
      date: '2026-08-14',
      description: 'Flight SFO-AUS',
      amount: 2430,
      unit: 'points',
      category: 'flight',
      reservationConfirmationCode: 'XYZ789',
    })
    const burn = PointsActivitySchema.parse({
      date: '2026-07-01',
      description: 'Award redemption',
      amount: -18000,
      unit: 'points',
      category: 'redemption',
    })
    expect(earn.amount + burn.amount).toBe(-15570)
  })

  it('needs date, description, amount, and unit', () => {
    expect(() =>
      PointsActivitySchema.parse({ date: 'x', description: 'x', amount: 1 }),
    ).toThrow()
    expect(() =>
      PointsActivitySchema.parse({
        date: 'x',
        description: 'x',
        amount: '1',
        unit: 'points',
      }),
    ).toThrow()
  })
})

describe('JSON Schema mirrors and context', () => {
  it.each([
    [
      'LoyaltyAccount',
      LoyaltyAccountSchema,
      LoyaltyAccountType,
      ['program', 'balance'],
    ],
    [
      'Reservation',
      ReservationSchema,
      ReservationType,
      ['confirmationCode', 'kind'],
    ],
    [
      'PointsActivity',
      PointsActivitySchema,
      PointsActivityType,
      ['date', 'description', 'amount', 'unit'],
    ],
    ['Voucher', VoucherSchema, VoucherType, ['id', 'kind', 'description']],
  ] as const)('%s', (name, schema, type, required) => {
    const json = jsonSchema(name)
    expect(json.$id).toBe(type)
    expect(UplinkContext[name]).toBe(type)
    expect(Object.keys(schema.shape).sort()).toEqual(
      Object.keys(json.properties).sort(),
    )
    expect(json.required).toEqual(required)
  })
})

describe('uplink:Voucher/v1', () => {
  it('accepts an airline eCredit', () => {
    const v = VoucherSchema.parse({
      id: '0060000000000',
      kind: 'credit',
      description: 'eCredit',
      status: 'available',
      value: '$153.40',
      originalValue: '$212.60',
      currency: 'USD',
      issuedOn: '2026-06-08',
      expiresOn: '2027-06-08',
      holder: 'JANE DOE',
      reservationConfirmationCode: 'ABC123',
      url: 'https://www.delta.com/my-profile/certificates',
    })
    expect(v.expiresOn).toBe('2027-06-08')
  })

  it('accepts a hotel free-night certificate with no cash value', () => {
    const v = VoucherSchema.parse({
      id: 'FN-00001',
      kind: 'free-night',
      description: 'Free Night Reward',
      value: '1 free night',
      expiresOn: '2027-01-31',
    })
    expect(v.currency).toBeUndefined()
  })

  it('requires id, kind, and description', () => {
    expect(() => VoucherSchema.parse({ kind: 'credit' })).toThrow()
  })
})
