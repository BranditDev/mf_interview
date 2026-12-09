import { useEffect, useState } from 'react'
import type { Address } from '../api/types'

interface Props {
  addresses: Address[]
  selectedId: string
  onSelect: (id: string) => void
}

export default function AddressSelector({ addresses, selectedId, onSelect }: Props) {
  const [current, setCurrent] = useState(selectedId)

  useEffect(() => {
    setCurrent(selectedId)
  }, [selectedId])

  const handleClick = (id: string) => {
    setCurrent(id)
    onSelect(id)
  }

  return (
    <div className="address-grid">
      {addresses.map(address => (
        <div
          key={address.id}
          className={address.id === current ? 'address-card selected' : 'address-card'}
          onClick={() => handleClick(address.id)}
        >
          <div className="address-label">{address.label}</div>
          <div>{address.recipient}</div>
          <div>{address.line1}</div>
          <div>
            {address.city}, {address.state} {address.zip}
          </div>
        </div>
      ))}
    </div>
  )
}
