// In-memory stand-in for the backend.
//
// Treat this file as "the server": read it to learn the contract, but you should not need to
// change it. Every call is logged to the browser console so you can see what the page requests.

import * as db from './db'
import {
  ApiError,
  type Address,
  type Budget,
  type CartItem,
  type NewAddress,
  type Order,
  type OrderRequest,
  type Portal,
  type Promo,
  type ShippingRate,
  type TaxResult
} from './types'

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const log = (method: string, path: string, note = '') => {
  console.log(`[api] ${method} ${path}${note ? ` ${note}` : ''}`)
}

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

const toCents = (amount: number) => Math.round(amount * 100)

const findAddress = (addressId: string): Address => {
  const address = db.addresses.find(a => a.id === addressId)
  if (!address) throw new ApiError('NOT_FOUND', `Unknown address ${addressId}`)
  return address
}

export const api = {
  async getPortal(portalId: string): Promise<Portal> {
    log('GET', `/portals/${portalId}`)
    await wait(150)
    const portal = db.portals.find(p => p.id === portalId)
    if (!portal) throw new ApiError('NOT_FOUND', `Unknown portal ${portalId}`)
    return clone(portal)
  },

  async getCart(): Promise<CartItem[]> {
    log('GET', '/cart')
    await wait(350)
    return clone(db.cart)
  },

  async updateCartItem(itemId: string, quantity: number): Promise<CartItem> {
    log('PATCH', `/cart/items/${itemId}`, `quantity=${quantity}`)
    await wait(200)
    const item = db.cart.find(i => i.id === itemId)
    if (!item) throw new ApiError('NOT_FOUND', `Unknown cart item ${itemId}`)
    item.quantity = quantity
    return clone(item)
  },

  async removeCartItem(itemId: string): Promise<void> {
    log('DELETE', `/cart/items/${itemId}`)
    await wait(200)
    const index = db.cart.findIndex(i => i.id === itemId)
    if (index >= 0) db.cart.splice(index, 1)
  },

  async getAddresses(): Promise<Address[]> {
    log('GET', '/addresses')
    await wait(500)
    return clone(db.addresses)
  },

  // Saves a new address for the signed-in employee. Not used by the checkout page yet.
  // Rejects with a VALIDATION error whose details.fields maps field name to message.
  async createAddress(input: NewAddress): Promise<Address> {
    log('POST', '/addresses')
    await wait(600)

    const fields: Record<string, string> = {}
    if (!input.recipient?.trim()) fields.recipient = 'Recipient is required'
    if (!input.line1?.trim()) fields.line1 = 'Street address is required'
    if (!input.city?.trim()) fields.city = 'City is required'
    if (!/^[A-Z]{2}$/.test(input.state ?? '')) fields.state = 'Use the two-letter state code'
    if (!/^\d{5}$/.test(input.zip ?? '')) fields.zip = 'Enter a 5-digit ZIP code'
    if (Object.keys(fields).length > 0) {
      throw new ApiError('VALIDATION', 'Please fix the highlighted fields', { fields })
    }

    const address: Address = {
      id: `addr_${db.addresses.length + 1}`,
      label: input.label?.trim() || input.city.trim(),
      recipient: input.recipient.trim(),
      line1: input.line1.trim(),
      city: input.city.trim(),
      state: input.state,
      zip: input.zip
    }
    db.addresses.push(address)
    log('POST', '/addresses', `-> created ${address.id}`)
    return clone(address)
  },

  // Rates depend on the destination and on the total weight of the items being shipped.
  async getShippingRates(addressId: string, items: { quantity: number; weightLbs: number }[]): Promise<ShippingRate[]> {
    log('GET', `/shipping-rates?address=${addressId}`)
    const address = findAddress(addressId)
    const zone = db.zones[address.state] ?? 2
    await wait(zone === 3 ? 1800 : 450)

    const weight = items.reduce((sum, item) => sum + item.quantity * item.weightLbs, 0)
    const weightCents = Math.round(weight * 55)
    const zoneCents = (zone - 1) * 425
    const price = (baseCents: number, multiplier: number) =>
      (baseCents + Math.round((weightCents + zoneCents) * multiplier)) / 100

    return [
      {
        id: `${addressId}:ground`,
        carrier: 'UPS',
        service: 'Ground',
        price: price(695, 1),
        estimate: zone === 3 ? '7-10 business days' : '3-5 business days'
      },
      {
        id: `${addressId}:2day`,
        carrier: 'UPS',
        service: '2nd Day Air',
        price: price(1495, 1.6),
        estimate: '2 business days'
      },
      {
        id: `${addressId}:overnight`,
        carrier: 'FedEx',
        service: 'Standard Overnight',
        price: price(2995, 2.4),
        estimate: 'Next business day'
      }
    ]
  },

  // Returns the promo's rules. The client is responsible for applying them to the cart.
  async validatePromo(code: string): Promise<Promo> {
    log('GET', `/promos/${code}`)
    await wait(400)
    const promo = db.promos.find(p => p.code === code)
    if (!promo) throw new ApiError('INVALID_PROMO', `"${code}" is not a valid promo code`)
    return clone(promo)
  },

  // taxableAmount is merchandise less discounts, plus shipping.
  async calculateTax(addressId: string, taxableAmount: number): Promise<TaxResult> {
    log('POST', '/tax', `address=${addressId} taxable=${taxableAmount}`)
    const address = findAddress(addressId)
    await wait(300)
    const rate = db.taxRates[address.state] ?? db.defaultTaxRate
    return { rate, amount: toCents(taxableAmount * rate) / 100 }
  },

  // The signed-in employee's spending budget. Not used by the checkout page yet.
  async getBudget(): Promise<Budget> {
    log('GET', '/budget')
    await wait(300)
    return clone(db.budget)
  },

  // Charges request.card for request.total and creates the order.
  async placeOrder(request: OrderRequest): Promise<Order> {
    log('POST', '/orders', `total=${request.total} card=${JSON.stringify(request.card)}`)
    await wait(1400)

    for (const line of request.items) {
      const available = db.stock[line.id] ?? 0
      if (line.quantity > available) {
        const item = db.cart.find(i => i.id === line.id)
        throw new ApiError('OUT_OF_STOCK', `Only ${available} left of ${item?.name ?? line.id}`, {
          itemId: line.id,
          available
        })
      }
    }

    const order: Order = {
      orderNumber: `SS-${1000 + db.orders.length + 1}`,
      total: request.total,
      placedAt: new Date().toISOString()
    }
    db.orders.push(order)
    if (request.budgetApplied) db.budget.balance -= request.budgetApplied
    log('POST', '/orders', `-> created ${order.orderNumber} (${db.orders.length} order(s) placed this session)`)
    return clone(order)
  }
}
