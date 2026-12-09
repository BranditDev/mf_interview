import { describe, expect, it } from 'vitest'
import { formatMoney } from './money'

describe('formatMoney', () => {
  it('formats whole dollars', () => {
    expect(formatMoney(25)).toBe('$25.00')
  })

  it('formats cents', () => {
    expect(formatMoney(18.5)).toBe('$18.50')
  })
})
