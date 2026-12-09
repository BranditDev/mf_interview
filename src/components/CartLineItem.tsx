import { useState } from 'react'
import type { CartItem } from '../api/types'
import { formatMoney } from '../utils/money'

interface Props {
  item: CartItem
  index: number
  onQuantityChange: (id: string, quantity: number) => void
  onRemove: (index: number) => void
}

export default function CartLineItem({ item, index, onQuantityChange, onRemove }: Props) {
  const [qty, setQty] = useState(item.quantity)

  const changeQuantity = (next: number) => {
    setQty(next)
    onQuantityChange(item.id, next)
  }

  return (
    <div className="line-item">
      <div className="thumb">{item.name.charAt(0)}</div>
      <div className="line-info">
        <div className="line-name">{item.name}</div>
        <div className="line-variant">
          {item.variant} · {item.sku}
        </div>
        <div className="line-price">{formatMoney(item.unitPrice)} each</div>
      </div>
      <div className="qty">
        <button disabled={qty <= 1} onClick={() => changeQuantity(qty - 1)}>
          −
        </button>
        <span className="qty-value">{qty}</span>
        <button onClick={() => changeQuantity(qty + 1)}>+</button>
      </div>
      <div className="line-total">{formatMoney(item.unitPrice * qty)}</div>
      <div className="remove" onClick={() => onRemove(index)}>
        ✕
      </div>
    </div>
  )
}
