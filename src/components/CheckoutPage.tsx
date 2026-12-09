import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Address, CardDetails, CartItem, Portal } from '../api/types'
import { formatMoney } from '../utils/money'
import AddressSelector from './AddressSelector'
import CartLineItem from './CartLineItem'
import OrderConfirmation from './OrderConfirmation'
import OrderSummary from './OrderSummary'
import PaymentForm from './PaymentForm'
import ShippingRates from './ShippingRates'

interface Props {
  portalId: string
}

export default function CheckoutPage({ portalId }: Props) {
  const [portal, setPortal] = useState<Portal | null>(null)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)

  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [rates, setRates] = useState<any[]>([])
  const [ratesLoading, setRatesLoading] = useState(false)
  const [selectedRateId, setSelectedRateId] = useState('')

  const [promoInput, setPromoInput] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const [promoError, setPromoError] = useState('')
  const [promoLoading, setPromoLoading] = useState(false)

  const [subtotal, setSubtotal] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [shipping, setShipping] = useState(0)
  const [tax, setTax] = useState(0)
  const [total, setTotal] = useState(0)

  const [poNumber, setPoNumber] = useState('')
  const [card, setCard] = useState<CardDetails>({ name: '', number: '', expiry: '', cvc: '' })
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<any>(null)

  // Initial data
  useEffect(() => {
    api.getPortal(portalId).then(result => {
      setPortal(result)
    })
  }, [portalId])

  useEffect(() => {
    api.getCart().then(result => {
      setCartItems(result)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    api.getAddresses().then(result => {
      setAddresses(result)
      setSelectedAddressId(result[0].id)
    })
  }, [])

  useEffect(() => {
    if (portal) {
      document.title = `${portal.name} - Checkout`
    }
  }, [portal])

  // Subtotal
  useEffect(() => {
    let sum = 0
    cartItems.forEach(item => {
      sum = sum + item.unitPrice * item.quantity
    })
    setSubtotal(sum)
  }, [cartItems])

  // Shipping rates
  useEffect(() => {
    if (!selectedAddressId) return
    setRatesLoading(true)
    api.getShippingRates(selectedAddressId, cartItems).then(result => {
      setRates(result)
      setRatesLoading(false)
    })
  }, [selectedAddressId])

  // Default to the cheapest rate
  useEffect(() => {
    if (rates.length > 0) {
      setSelectedRateId(rates[0].id)
    }
  }, [rates])

  useEffect(() => {
    const rate = rates.find(r => r.id === selectedRateId)
    if (rate) {
      setShipping(rate.price)
    } else {
      setShipping(0)
    }
  }, [selectedRateId, rates])

  // Tax
  useEffect(() => {
    if (!selectedAddressId) return
    api.calculateTax(selectedAddressId, subtotal - discount + shipping).then(result => {
      setTax(result.amount)
    })
  }, [selectedAddressId, subtotal, discount, shipping])

  // Grand total
  useEffect(() => {
    setTotal(subtotal - discount + shipping + tax)
  }, [subtotal, discount, shipping, tax])

  const handleQuantityChange = (id: string, quantity: number) => {
    const next = cartItems.map(item => {
      if (item.id === id) {
        return { ...item, quantity: quantity }
      }
      return item
    })
    setCartItems(next)
    api.updateCartItem(id, quantity)
  }

  const handleRemove = (index: number) => {
    const removed = cartItems[index]
    const next = [...cartItems]
    next.splice(index, 1)
    setCartItems(next)
    api.removeCartItem(removed.id)
  }

  const handleApplyPromo = async () => {
    setPromoError('')
    setPromoLoading(true)
    try {
      const promo = await api.validatePromo(promoInput)
      if (subtotal < promo.minSubtotal) {
        setPromoError('Spend ' + formatMoney(promo.minSubtotal) + ' or more to use this code')
        setPromoLoading(false)
        return
      }
      if (promo.type === 'percent') {
        setDiscount(subtotal * (promo.value / 100))
      } else {
        setDiscount(promo.value)
      }
      setPromoCode(promo.code)
      setPromoLoading(false)
    } catch (e: any) {
      setPromoError(e.message)
      setPromoLoading(false)
    }
  }

  const handleRemovePromo = () => {
    setPromoCode('')
    setPromoInput('')
    setDiscount(0)
  }

  const handlePlaceOrder = async () => {
    setPlacing(true)
    try {
      const result = await api.placeOrder({
        items: cartItems.map(item => ({ id: item.id, quantity: item.quantity })),
        addressId: selectedAddressId,
        shippingRateId: selectedRateId,
        promoCode: promoCode,
        poNumber: poNumber,
        card: card,
        total: total
      })
      setOrder(result)
      setPlacing(false)
    } catch (e) {
      console.log(e)
    }
  }

  if (loading || !portal) {
    return <div className="page-loading">Loading checkout…</div>
  }

  if (order) {
    return <OrderConfirmation order={order} portal={portal} />
  }

  return (
    <div className="page" style={{ '--accent': portal.accentColor } as React.CSSProperties}>
      <header className="page-header">
        <div className="store-name">{portal.name}</div>
        <h1>Checkout</h1>
      </header>

      <div className="layout">
        <main className="main-column">
          <section className="panel">
            <h2>1. Review items</h2>
            {cartItems.length === 0 && <p className="muted">Your cart is empty.</p>}
            {cartItems.map((item, index) => (
              <CartLineItem
                key={index}
                item={item}
                index={index}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemove}
              />
            ))}
          </section>

          <section className="panel">
            <h2>2. Ship to</h2>
            <AddressSelector addresses={addresses} selectedId={selectedAddressId} onSelect={setSelectedAddressId} />
          </section>

          <section className="panel">
            <h2>3. Shipping method</h2>
            <ShippingRates
              portalId={portal.id}
              rates={rates}
              loading={ratesLoading}
              selectedRateId={selectedRateId}
              onSelect={setSelectedRateId}
            />
          </section>

          <section className="panel">
            <h2>4. Payment</h2>
            <PaymentForm card={card} onChange={setCard} />
          </section>

          {portal.id === 'harbor' && (
            <section className="panel">
              <h2>5. Purchase order</h2>
              <input
                className="po-input"
                placeholder="PO number"
                value={poNumber}
                onChange={e => setPoNumber(e.target.value)}
              />
              <p className="muted po-note">Harborview requires a PO number on every order.</p>
            </section>
          )}
        </main>

        <aside className="side-column">
          <OrderSummary
            portalId={portal.id}
            poNumber={poNumber}
            cartItems={cartItems}
            subtotal={subtotal}
            discount={discount}
            shipping={shipping}
            tax={tax}
            total={total}
            selectedRateId={selectedRateId}
            promoInput={promoInput}
            setPromoInput={setPromoInput}
            promoCode={promoCode}
            promoError={promoError}
            promoLoading={promoLoading}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={handleRemovePromo}
            placing={placing}
            onPlaceOrder={handlePlaceOrder}
            supportEmail={portal.supportEmail}
          />
        </aside>
      </div>
    </div>
  )
}
