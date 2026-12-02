import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { OrderSchema, OrderType } from './index.ts'
import { UplinkContext } from './context.ts'

const jsonSchema = JSON.parse(
  readFileSync(new URL('../schemas/Order.json', import.meta.url), 'utf-8'),
) as {
  $id: string
  required: string[]
  properties: Record<string, unknown>
}

describe('uplink:Order/v1', () => {
  it('accepts a full merchant order', () => {
    const order = OrderSchema.parse({
      sourceId: '111-0000000-0000000',
      merchant: 'Amazon',
      orderDate: 'September 19, 2025',
      status: 'delivered',
      fulfillment: 'shipped',
      isRecurring: false,
      total: '$52.15',
      currency: 'USD',
      charges: [
        { description: 'Item(s) Subtotal', amount: '$48.44' },
        { description: 'Estimated tax to be collected', amount: '$3.71' },
      ],
      items: [
        {
          sourceId: 'B0C4DLQZ6Y',
          description: 'PUREBURG Replacement Filter',
          quantity: 1,
          unitPrice: '$48.44',
          imageUrl: 'https://m.media-amazon.com/images/I/61EwD3fqLmL.jpg',
          url: 'https://www.amazon.com/dp/B0C4DLQZ6Y',
          returnBy: 'October 22, 2025',
        },
      ],
      paymentMethod: {
        description: 'Visa ending in 1234',
        brand: 'Visa',
        lastFour: '1234',
      },
      paymentHistory: [{ date: '2025-10-01', amount: '$52.15' }],
      url: 'https://www.amazon.com/your-orders/order-details?orderID=111-0000000-0000000',
    })
    expect(order.items?.[0].quantity).toBe(1)
  })

  it('needs only sourceId', () => {
    expect(OrderSchema.parse({ sourceId: 'D01-1' })).toEqual({
      sourceId: 'D01-1',
    })
    expect(() => OrderSchema.parse({ merchant: 'Amazon' })).toThrow()
  })

  it('rejects numeric ids and amounts', () => {
    expect(() => OrderSchema.parse({ sourceId: 123 })).toThrow()
    expect(() => OrderSchema.parse({ sourceId: 'x', total: 52.15 })).toThrow()
  })

  it('mirrors the JSON Schema and is registered in the context', () => {
    expect(jsonSchema.$id).toBe(OrderType)
    expect(UplinkContext.Order).toBe(OrderType)
    expect(Object.keys(OrderSchema.shape).sort()).toEqual(
      Object.keys(jsonSchema.properties).sort(),
    )
    expect(jsonSchema.required).toEqual(['sourceId'])
  })
})
