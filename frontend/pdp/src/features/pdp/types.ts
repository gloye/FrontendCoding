export type VariantDimension = 'color' | 'capacity'

export interface Sku {
  id: string
  options: Record<VariantDimension, string>
  price: number
  stock: number
}

export interface Product {
  id: string
  name: string
  image: string
  description: string
  variantDimensions: Record<VariantDimension, string[]>
  skus: Sku[]
}

export interface AddToCartPayload {
  skuId: string
  quantity: number
}

export interface AddToCartResponse {
  success: boolean
  cartCountDelta: number
  message: string
}
