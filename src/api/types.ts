export interface Portal {
  id: string
  name: string
  accentColor: string
  supportEmail: string
}

export interface CartItem {
  id: string
  sku: string
  name: string
  variant: string
  unitPrice: number
  quantity: number
  weightLbs: number
}

export interface Address {
  id: string
  label: string
  recipient: string
  line1: string
  city: string
  state: string
  zip: string
}

export interface NewAddress {
  label?: string
  recipient: string
  line1: string
  city: string
  state: string
  zip: string
}

export interface ShippingRate {
  id: string
  carrier: string
  service: string
  price: number
  estimate: string
}

export interface Promo {
  code: string
  description: string
  type: 'percent' | 'fixed'
  value: number
  minSubtotal: number
}

export interface TaxResult {
  rate: number
  amount: number
}

export interface Budget {
  label: string
  balance: number
}

export interface CardDetails {
  name: string
  number: string
  expiry: string
  cvc: string
}

export interface OrderRequest {
  items: { id: string; quantity: number }[]
  addressId: string
  shippingRateId: string
  promoCode?: string
  poNumber?: string
  budgetApplied?: number
  card: CardDetails
  total: number
}

export interface Order {
  orderNumber: string
  total: number
  placedAt: string
}

export type ApiErrorCode = 'NOT_FOUND' | 'INVALID_PROMO' | 'OUT_OF_STOCK' | 'VALIDATION'

export class ApiError extends Error {
  code: ApiErrorCode
  details?: Record<string, unknown>

  constructor(code: ApiErrorCode, message: string, details?: Record<string, unknown>) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.details = details
  }
}
