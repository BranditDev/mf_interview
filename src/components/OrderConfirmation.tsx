import type { Portal } from '../api/types'

interface Props {
  order: any
  portal: Portal
}

export default function OrderConfirmation({ order, portal }: Props) {
  return (
    <div className="page" style={{ '--accent': portal.accentColor } as React.CSSProperties}>
      <header className="page-header">
        <div className="store-name">{portal.name}</div>
        <h1>Thank you!</h1>
      </header>

      <div className="panel confirmation">
        <h2>Order {order.orderNumber} is confirmed</h2>
        <p>Total charged: ${order.total}</p>
        <p className="muted">Placed {new Date(order.placedAt).toLocaleString()}</p>
        <p className="help">
          Need to change something? Email <a href={'mailto:' + portal.supportEmail}>{portal.supportEmail}</a>
        </p>
      </div>
    </div>
  )
}
