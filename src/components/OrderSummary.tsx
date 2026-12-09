import { useMemo } from 'react'
import type { CartItem } from '../api/types'
import { formatMoney } from '../utils/money'
import PromoCode from './PromoCode'

interface Props {
  portalId: string
  poNumber: string
  cartItems: CartItem[]
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
  selectedRateId: string
  promoInput: string
  setPromoInput: (value: string) => void
  promoCode: string
  promoError: string
  promoLoading: boolean
  onApplyPromo: () => void
  onRemovePromo: () => void
  placing: boolean
  onPlaceOrder: () => void
  supportEmail: string
}

export default function OrderSummary(props: Props) {
  const { portalId, poNumber, cartItems, subtotal, discount, shipping, tax, total, selectedRateId, placing, onPlaceOrder } =
    props

  const itemCount = useMemo(() => {
    let count = 0
    for (let i = 0; i < cartItems.length; i++) {
      count = count + cartItems[i].quantity
    }
    return count
  }, [cartItems])

  const sortedItems = cartItems.sort((a, b) => a.name.localeCompare(b.name))

  return (
    <div className="panel summary">
      <h2>Order summary ({itemCount} items)</h2>

      <ul className="summary-items">
        {sortedItems.map((item, index) => (
          <li key={index}>
            <span>
              {item.quantity} × {item.name}
            </span>
            <span>{formatMoney(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>

      {/* Harborview does not run promotions */}
      {portalId !== 'harbor' && (
        <PromoCode
          promoInput={props.promoInput}
          setPromoInput={props.setPromoInput}
          promoCode={props.promoCode}
          promoError={props.promoError}
          promoLoading={props.promoLoading}
          onApplyPromo={props.onApplyPromo}
          onRemovePromo={props.onRemovePromo}
        />
      )}

      <div className="totals">
        <div className="totals-row">
          <span>Subtotal</span>
          <span>{formatMoney(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="totals-row discount">
            <span>Discount</span>
            <span>-{'$' + discount.toFixed(2)}</span>
          </div>
        )}
        <div className="totals-row">
          <span>Shipping</span>
          <span>{shipping ? formatMoney(shipping) : '—'}</span>
        </div>
        <div className="totals-row">
          <span>Tax</span>
          <span>{tax ? formatMoney(tax) : 'Calculating…'}</span>
        </div>
        <div className="totals-row grand-total">
          <span>Total</span>
          <span>{formatMoney(total)}</span>
        </div>
      </div>

      <button
        className="place-order"
        disabled={!selectedRateId || !tax || (portalId === 'harbor' && poNumber === '')}
        onClick={onPlaceOrder}
      >
        {placing ? 'Placing order…' : 'Place order'}
      </button>

      <p className="help">
        Questions about your order? <a href={'mailto:' + props.supportEmail}>{props.supportEmail}</a>
      </p>
    </div>
  )
}
