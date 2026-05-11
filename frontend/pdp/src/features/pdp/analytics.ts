interface AddToCartEvent {
  event: 'add_to_cart'
  productId: string
  skuId: string
  quantity: number
  price: number
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
  }
}

export function trackAddToCart(event: AddToCartEvent) {
  if (typeof window === 'undefined') {
    return
  }

  if (!window.dataLayer) {
    window.dataLayer = []
  }

  window.dataLayer.push({ ...event })
}
