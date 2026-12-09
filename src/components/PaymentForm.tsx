import type { CardDetails } from '../api/types'

interface Props {
  card: CardDetails
  onChange: (card: CardDetails) => void
}

export default function PaymentForm({ card, onChange }: Props) {
  return (
    <div className="card-form">
      <input
        className="card-input card-wide"
        placeholder="Name on card"
        value={card.name}
        onChange={e => onChange({ ...card, name: e.target.value })}
      />
      <input
        className="card-input card-wide"
        placeholder="Card number"
        value={card.number}
        onChange={e => onChange({ ...card, number: e.target.value })}
      />
      <input
        className="card-input"
        placeholder="MM/YY"
        value={card.expiry}
        onChange={e => onChange({ ...card, expiry: e.target.value })}
      />
      <input
        className="card-input"
        placeholder="CVC"
        value={card.cvc}
        onChange={e => onChange({ ...card, cvc: e.target.value })}
      />
    </div>
  )
}
