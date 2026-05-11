import { describe, expect, it } from 'vitest'
import { clampQuantity, findSkuBySelection } from './utils'
import type { Sku } from './types'

const skus: Sku[] = [
  {
    id: 'a',
    options: { color: 'Midnight', capacity: '128GB' },
    price: 699,
    stock: 5,
  },
  {
    id: 'b',
    options: { color: 'Sky Blue', capacity: '256GB' },
    price: 819,
    stock: 0,
  },
]

describe('findSkuBySelection', () => {
  it('returns matched sku', () => {
    const sku = findSkuBySelection(skus, {
      color: 'Midnight',
      capacity: '128GB',
    })

    expect(sku?.id).toBe('a')
  })

  it('returns undefined for unmatched selection', () => {
    const sku = findSkuBySelection(skus, {
      color: 'Midnight',
      capacity: '512GB',
    })

    expect(sku).toBeUndefined()
  })
})

describe('clampQuantity', () => {
  it('clamps to lower and upper bounds', () => {
    expect(clampQuantity(0, 3)).toBe(1)
    expect(clampQuantity(7, 3)).toBe(3)
    expect(clampQuantity(2, 3)).toBe(2)
  })

  it('returns 1 when stock is 0', () => {
    expect(clampQuantity(5, 0)).toBe(1)
  })
})
