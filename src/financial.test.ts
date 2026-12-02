import { describe, it, expect } from 'vitest'
import { FinancialAccountSchema, TransactionSchema } from './index.ts'
import { UplinkContext } from './context.ts'

describe('uplink:FinancialAccount/v1', () => {
  it('accepts a credit card with numeric balances', () => {
    const account = FinancialAccountSchema.parse({
      id: '1234567890',
      name: 'Sapphire Preferred',
      mask: '4321',
      type: 'credit',
      subtype: 'credit card',
      status: 'open',
      balances: {
        current: 1250.37,
        available: 8749.63,
        limit: 10000,
        isoCurrencyCode: 'USD',
      },
    })
    expect(account.balances?.limit).toBe(10000)
  })

  it('rejects a display-string balance', () => {
    expect(() =>
      FinancialAccountSchema.parse({
        id: '1',
        name: 'TOTAL CHECKING',
        type: 'depository',
        balances: { current: '$1,250.37', isoCurrencyCode: 'USD' },
      }),
    ).toThrow()
  })

  it('is in the JSON-LD context', () => {
    expect(UplinkContext.FinancialAccount).toBe('uplink:FinancialAccount/v1')
  })
})

describe('uplink:Transaction/v1', () => {
  it('accepts a pending card purchase with its card details', () => {
    const result = TransactionSchema.safeParse({
      id: 'txn-1',
      accountId: '1234567890',
      amount: 4.5,
      isoCurrencyCode: 'USD',
      date: '2026-11-09',
      authorizedDate: '2026-11-09',
      pending: true,
      description: 'STARBUCKS STORE 12345',
      merchantName: 'Starbucks',
      category: { primary: 'Food & Drink', detailed: 'Coffee' },
      paymentChannel: 'in store',
      merchantCategoryCode: '5814',
      location: { city: 'Columbus', region: 'OH', country: 'US' },
    })
    expect(result.success).toBe(true)
  })

  it('accepts a posted deposit with its running balance', () => {
    const result = TransactionSchema.safeParse({
      id: 'txn-2',
      accountId: '9876543210',
      amount: -2500,
      isoCurrencyCode: 'USD',
      date: '2026-11-01',
      pending: false,
      description: 'PAYROLL DIRECT DEP',
      transactionCode: 'ach credit',
      runningBalance: 4120.55,
    })
    expect(result.success).toBe(true)
  })

  it('rejects a display-string amount', () => {
    expect(() =>
      TransactionSchema.parse({
        id: 'txn-3',
        accountId: '1',
        amount: '$4.50',
        isoCurrencyCode: 'USD',
        date: '2026-11-09',
        pending: false,
        description: 'STARBUCKS',
      }),
    ).toThrow()
  })
})
