import type { AddToCartPayload, AddToCartResponse, Product } from './types'

const mockProduct: Product = {
  id: 'phone-x1',
  name: 'Nova X1 Smartphone',
  image:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
  description:
    'Nova X1 combines a 120Hz OLED display, flagship-level camera system, and all-day battery life. Choose your favorite color and capacity to match your style and needs.',
  variantDimensions: {
    color: ['Midnight', 'Sky Blue'],
    capacity: ['128GB', '256GB'],
  },
  skus: [
    {
      id: 'sku-midnight-128',
      options: { color: 'Midnight', capacity: '128GB' },
      price: 699,
      stock: 6,
    },
    {
      id: 'sku-midnight-256',
      options: { color: 'Midnight', capacity: '256GB' },
      price: 799,
      stock: 2,
    },
    {
      id: 'sku-blue-128',
      options: { color: 'Sky Blue', capacity: '128GB' },
      price: 719,
      stock: 4,
    },
    {
      id: 'sku-blue-256',
      options: { color: 'Sky Blue', capacity: '256GB' },
      price: 819,
      stock: 0,
    },
  ],
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchProductDetail() {
  await sleep(550)

  if (Math.random() < 0.08) {
    throw new Error('Failed to load product details. Please try again.')
  }

  return mockProduct
}

export async function addToCart(
  payload: AddToCartPayload,
): Promise<AddToCartResponse> {
  await sleep(350)

  if (payload.quantity < 1) {
    throw new Error('Quantity must be at least 1.')
  }

  if (Math.random() < 0.1) {
    throw new Error('Add to cart failed due to network issue.')
  }

  return {
    success: true,
    cartCountDelta: payload.quantity,
    message: 'Added to cart successfully.',
  }
}
