import { formatMoney } from '../utils/money'

interface Props {
  portalId: string
  rates: any[]
  loading: boolean
  selectedRateId: string
  onSelect: (id: string) => void
}

export default function ShippingRates({ portalId, rates, loading, selectedRateId, onSelect }: Props) {
  if (loading) {
    return <p className="muted">Fetching rates…</p>
  }

  if (rates.length === 0) {
    return <p className="muted">Choose an address to see shipping options.</p>
  }

  // Harborview's carrier contract does not include overnight
  const visibleRates = portalId === 'harbor' ? rates.filter(rate => rate.service !== 'Standard Overnight') : rates

  return (
    <div className="rates">
      {visibleRates.map(rate => (
        <label key={rate.id} className={rate.id === selectedRateId ? 'rate selected' : 'rate'}>
          <input
            type="radio"
            name="shipping-rate"
            checked={rate.id === selectedRateId}
            onChange={() => onSelect(rate.id)}
          />
          <span className="rate-name">
            {rate.carrier} {rate.service}
          </span>
          <span className="rate-estimate">{rate.estimate}</span>
          <span className="rate-price">{formatMoney(rate.price)}</span>
        </label>
      ))}
    </div>
  )
}
