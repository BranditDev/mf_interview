interface Props {
  promoInput: string
  setPromoInput: (value: string) => void
  promoCode: string
  promoError: string
  promoLoading: boolean
  onApplyPromo: () => void
  onRemovePromo: () => void
}

export default function PromoCode({
  promoInput,
  setPromoInput,
  promoCode,
  promoError,
  promoLoading,
  onApplyPromo,
  onRemovePromo
}: Props) {
  if (promoCode) {
    return (
      <div className="promo-applied">
        <span>
          <strong>{promoCode}</strong> applied
        </span>
        <span className="link" onClick={onRemovePromo}>
          Remove
        </span>
      </div>
    )
  }

  return (
    <div className="promo">
      <div className="promo-row">
        <input placeholder="Promo code" value={promoInput} onChange={e => setPromoInput(e.target.value)} />
        <button onClick={onApplyPromo} disabled={promoLoading}>
          {promoLoading ? 'Checking…' : 'Apply'}
        </button>
      </div>
      {promoError && <p className="error">{promoError}</p>}
    </div>
  )
}
