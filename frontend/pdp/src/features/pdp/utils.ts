import type { Product, Sku, VariantDimension } from './types'

export function findSkuBySelection(
  skus: Sku[],
  selection: Record<VariantDimension, string>,
) {
  return skus.find(
    (sku) =>
      sku.options.color === selection.color &&
      sku.options.capacity === selection.capacity,
  )
}

export function clampQuantity(quantity: number, stock: number) {
  if (stock <= 0) {
    return 1
  }

  return Math.min(Math.max(1, quantity), stock)
}

export function getInitialSelection(product: Product) {
  return {
    color: product.variantDimensions.color[0] ?? '',
    capacity: product.variantDimensions.capacity[0] ?? '',
  }
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}
