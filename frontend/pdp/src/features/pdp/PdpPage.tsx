import { useEffect, useMemo, useState } from 'react'
import { addToCart, fetchProductDetail } from './api'
import { trackAddToCart } from './analytics'
import type { Product, VariantDimension } from './types'
import {
  clampQuantity,
  findSkuBySelection,
  formatPrice,
  getInitialSelection,
} from './utils'

export function PdpPage() {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [detailError, setDetailError] = useState<string | null>(null)
  const [selection, setSelection] = useState<Record<VariantDimension, string>>({
    color: '',
    capacity: '',
  })
  const [quantity, setQuantity] = useState(1)
  const [cartCount, setCartCount] = useState(0)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  async function loadProduct() {
    setLoading(true)
    setDetailError(null)
    setStatusMessage(null)

    try {
      const data = await fetchProductDetail()
      setProduct(data)
      setSelection(getInitialSelection(data))
      setQuantity(1)
    } catch (error) {
      setDetailError(
        error instanceof Error ? error.message : 'Unable to load product.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProduct()
  }, [])

  const selectedSku = useMemo(() => {
    if (!product) {
      return undefined
    }

    return findSkuBySelection(product.skus, selection)
  }, [product, selection])

  const availableStock = selectedSku?.stock ?? 0
  const isOutOfStock = availableStock <= 0

  useEffect(() => {
    setQuantity((prev) => clampQuantity(prev, availableStock))
  }, [availableStock])

  if (loading) {
    return (
      <main className="page-wrap px-4 py-12">
        <section className="island-shell rounded-3xl p-8">
          <p className="m-0 text-base text-[var(--sea-ink-soft)]">
            Loading product details...
          </p>
        </section>
      </main>
    )
  }

  if (detailError) {
    return (
      <main className="page-wrap px-4 py-12">
        <section className="island-shell rounded-3xl p-8">
          <p className="mb-4 text-base text-red-500">{detailError}</p>
          <button
            type="button"
            className="rounded-xl border border-[var(--line)] bg-[var(--chip-bg)] px-4 py-2 font-semibold text-[var(--sea-ink)]"
            onClick={loadProduct}
          >
            Retry
          </button>
        </section>
      </main>
    )
  }

  if (!product || !selectedSku) {
    return (
      <main className="page-wrap px-4 py-12">
        <section className="island-shell rounded-3xl p-8">
          <p className="m-0 text-base text-red-500">No SKU found.</p>
        </section>
      </main>
    )
  }

  const currentProduct = product
  const currentSku = selectedSku

  async function handleAddToCart() {
    if (isOutOfStock) {
      return
    }

    setAdding(true)
    setSubmitError(null)
    setStatusMessage(null)

    try {
      const result = await addToCart({
        skuId: currentSku.id,
        quantity,
      })

      setCartCount((count) => count + result.cartCountDelta)
      setStatusMessage(result.message)
      trackAddToCart({
        event: 'add_to_cart',
        productId: currentProduct.id,
        skuId: currentSku.id,
        quantity,
        price: currentSku.price,
      })
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Add to cart failed.',
      )
    } finally {
      setAdding(false)
    }
  }

  function updateVariant(dimension: VariantDimension, value: string) {
    setStatusMessage(null)
    setSubmitError(null)
    setSelection((prev) => ({ ...prev, [dimension]: value }))
  }

  function updateQuantity(next: number) {
    setQuantity(clampQuantity(next, availableStock))
  }

  return (
    <main className="page-wrap px-4 py-12">
      <section className="mb-4 flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
        <p className="m-0 text-sm text-[var(--sea-ink-soft)]">Cart Count</p>
        <p className="m-0 rounded-full bg-[rgba(79,184,178,0.18)] px-3 py-1 text-sm font-bold text-[var(--lagoon-deep)]">
          {cartCount}
        </p>
      </section>

      <section className="island-shell grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full min-h-[320px] w-full object-cover"
          />
        </div>

        <div>
          <p className="island-kicker mb-2">Product Detail</p>
          <h1 className="display-title mb-3 text-4xl leading-tight font-bold">
            {product.name}
          </h1>
          <p className="mb-2 text-3xl font-bold text-[var(--lagoon-deep)]">
            {formatPrice(selectedSku.price)}
          </p>
          <p
            className={`mb-5 text-sm font-semibold ${isOutOfStock ? 'text-red-500' : 'text-[var(--palm)]'}`}
          >
            {isOutOfStock ? 'Out of stock' : `In stock: ${availableStock}`}
          </p>

          <div className="mb-4 space-y-2">
            <p className="m-0 text-sm font-semibold">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.variantDimensions.color.map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold ${selection.color === value ? 'border-[var(--lagoon-deep)] bg-[rgba(79,184,178,0.2)] text-[var(--lagoon-deep)]' : 'border-[var(--line)] bg-[var(--chip-bg)] text-[var(--sea-ink)]'}`}
                  onClick={() => updateVariant('color', value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5 space-y-2">
            <p className="m-0 text-sm font-semibold">Capacity</p>
            <div className="flex flex-wrap gap-2">
              {product.variantDimensions.capacity.map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold ${selection.capacity === value ? 'border-[var(--lagoon-deep)] bg-[rgba(79,184,178,0.2)] text-[var(--lagoon-deep)]' : 'border-[var(--line)] bg-[var(--chip-bg)] text-[var(--sea-ink)]'}`}
                  onClick={() => updateVariant('capacity', value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <p className="mb-2 text-sm font-semibold">Quantity</p>
            <div className="flex w-fit items-center overflow-hidden rounded-xl border border-[var(--line)]">
              <button
                type="button"
                className="h-10 w-10 border-r border-[var(--line)] text-lg disabled:opacity-50"
                onClick={() => updateQuantity(quantity - 1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <p className="m-0 min-w-12 text-center text-sm font-semibold">
                {quantity}
              </p>
              <button
                type="button"
                className="h-10 w-10 border-l border-[var(--line)] text-lg disabled:opacity-50"
                onClick={() => updateQuantity(quantity + 1)}
                disabled={quantity >= availableStock || isOutOfStock}
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-[var(--lagoon-deep)] px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
          >
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>

          {statusMessage && (
            <p className="mt-3 text-sm font-semibold text-[var(--palm)]">
              {statusMessage}
            </p>
          )}

          {submitError && <p className="mt-3 text-sm text-red-500">{submitError}</p>}
        </div>
      </section>

      <section className="island-shell mt-6 rounded-3xl p-6 sm:p-8">
        <h2 className="mb-3 text-xl font-semibold">Product Description</h2>
        <p className="m-0 leading-7 text-[var(--sea-ink-soft)]">
          {product.description}
        </p>
      </section>
    </main>
  )
}
