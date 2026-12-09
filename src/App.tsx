import CheckoutPage from './components/CheckoutPage'

// In production the store is resolved from the hostname. Locally, pick one with ?portal=harbor.
const portalId = new URLSearchParams(window.location.search).get('portal') || 'summit'

export default function App() {
  return <CheckoutPage portalId={portalId} />
}
