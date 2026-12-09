import type { Address, Budget, CartItem, Order, Portal, Promo } from './types'

// Seed data for the fake backend. Nothing here is persisted: a page refresh resets it.

// Each portal is a separate customer's store, served by the same checkout page.
export const portals: Portal[] = [
  {
    id: 'summit',
    name: 'Summit Supply Co. Team Store',
    accentColor: '#0f6e5c',
    supportEmail: 'teamstore@summitsupply.example'
  },
  {
    id: 'harbor',
    name: 'Harborview Health Staff Store',
    accentColor: '#1d4ed8',
    supportEmail: 'staffstore@harborview.example'
  }
]

export const cart: CartItem[] = [
  {
    id: 'ci_1',
    sku: 'TEE-CLS-NVY-L',
    name: 'Classic Logo Tee',
    variant: 'Navy / Large',
    unitPrice: 18.5,
    quantity: 4,
    weightLbs: 0.4
  },
  {
    id: 'ci_2',
    sku: 'TMB-20-STL',
    name: 'Insulated Tumbler 20oz',
    variant: 'Brushed Steel',
    unitPrice: 24.99,
    quantity: 2,
    weightLbs: 0.9
  },
  {
    id: 'ci_3',
    sku: 'QZP-GRY-M',
    name: 'Quarter-Zip Pullover',
    variant: 'Heather Grey / Medium',
    unitPrice: 64.95,
    quantity: 1,
    weightLbs: 1.1
  },
  {
    id: 'ci_4',
    sku: 'CAP-TRK-BLK',
    name: 'Trucker Cap',
    variant: 'Black / One size',
    unitPrice: 16.75,
    quantity: 3,
    weightLbs: 0.3
  }
]

// Units on hand, by cart item id.
export const stock: Record<string, number> = {
  ci_1: 40,
  ci_2: 3,
  ci_3: 12,
  ci_4: 25
}

export const addresses: Address[] = [
  {
    id: 'addr_chi',
    label: 'Chicago HQ',
    recipient: 'Jordan Reyes',
    line1: '500 W Madison St, Suite 1200',
    city: 'Chicago',
    state: 'IL',
    zip: '60661'
  },
  {
    id: 'addr_aus',
    label: 'Austin Warehouse',
    recipient: 'Receiving Dock B',
    line1: '4100 Smith School Rd',
    city: 'Austin',
    state: 'TX',
    zip: '78744'
  },
  {
    id: 'addr_pdx',
    label: 'Portland Office',
    recipient: 'Jordan Reyes',
    line1: '1120 NW Couch St',
    city: 'Portland',
    state: 'OR',
    zip: '97209'
  },
  {
    id: 'addr_hnl',
    label: 'Honolulu Field Office',
    recipient: 'Kai Nakamura',
    line1: '1001 Bishop St',
    city: 'Honolulu',
    state: 'HI',
    zip: '96813'
  }
]

// Sales tax by state. States not listed here use defaultTaxRate.
export const taxRates: Record<string, number> = {
  IL: 0.1025,
  TX: 0.0825,
  HI: 0.045,
  DE: 0,
  MT: 0,
  NH: 0,
  OR: 0
}

export const defaultTaxRate = 0.0625

// Shipping zone by state. Zone 3 is non-contiguous and the carrier lookup for it is slow.
export const zones: Record<string, number> = {
  IL: 1,
  TX: 2,
  OR: 2,
  HI: 3
}

export const promos: Promo[] = [
  {
    code: 'WELCOME10',
    description: '10% off your order',
    type: 'percent',
    value: 10,
    minSubtotal: 0
  },
  {
    code: 'SAVE20',
    description: '$20 off orders of $150 or more',
    type: 'fixed',
    value: 20,
    minSubtotal: 150
  }
]

export const budget: Budget = {
  label: 'Q4 Team Budget',
  balance: 75
}

export const orders: Order[] = []
