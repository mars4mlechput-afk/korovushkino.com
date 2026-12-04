'use client'

import Image from 'next/image'
import Link from 'next/link'
import FavoriteHeartButton from '@/components/FavoriteHeartButton'
import { useCart } from '@/contexts/CartContext'
import { productPublicPath } from '@/lib/productSeo'
import type { ProductData } from '@/lib/api/productsData'
import { formatStarString } from '@/lib/reviewRating'
import RatingStars from '@/components/ui/RatingStars'

const cartIcon = '/images/header/icon-cart.svg'

function ProductStars({ rating }: { rating: number }) {
  if (rating <= 0) {
    return (
      <div className="flex gap-0.5 text-[#D4D4D4]" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-[15px] leading-none sm:text-base">
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="flex gap-0.5 text-[#D4A017]" aria-label={`Рейтинг ${rating}`}>
      <span className="sr-only">Рейтинг {rating}</span>
      <span className="text-[15px] leading-none sm:text-base" aria-hidden>
        {formatStarString(rating)}
      </span>
    </div>
  )
}

export default function CatalogGridCard({
  product,
  onOpen,
  rating = 0,
  reviewCount = 0,
}: {
  product: ProductData
  onOpen: (product: ProductData) => void
  rating?: number
  reviewCount?: number
}) {
  const { addItem } = useCart()
  const cardText = product.catalogCardTeaser ?? product.description
  const productHref = productPublicPath(product)

  const handleCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      model: product.series,
      price: product.price,
      image: product.images[0] ?? '/images/home/hero-bg.png',
      href: productHref,
    })
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onOpen(product)
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[12px] border border-[var(--color-beige-300)]">
      <a
        href={productHref}
        className="absolute inset-0 z-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8C13] focus-visible:ring-inset"
        aria-label={`Перейти к товару: ${product.name}`}
      />

      <div className="relative z-[1] aspect-[4/3] w-full shrink-0 bg-[#F5F0E8] pointer-events-none">
        <Image
          src={product.images[0] ?? '/images/home/hero-bg.png'}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-[1.01] transition-transform ease-in-out duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
        />
        
        <FavoriteHeartButton
          productId={product.id}
          className="absolute top-[8px] right-[8px] h-[48px] w-[48px]"
        />
      </div>

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col bg-[var(--color-beige-200)] px-[8px] pb-[8px] pt-[16px] md:p-[16px] pointer-events-none">
        <div className="block min-h-0 flex-1">
          <h2 className="line-clamp-2 typography-body-large leading-snug text-brand transition-colors group-hover:text-primary">
            {product.name}
          </h2>
          <p className="mt-2 line-clamp-2 typography-body font-normal text-secondary">{cardText}</p>
          {reviewCount >= 1 && (
            <div className="mt-2">
              <RatingStars rating={rating} />
            </div>
          )}
        </div>
        <div className="relative z-[2] flex items-end justify-between gap-3">
          <p className="flex flex-col justify-start mt-3 typography-h3 font-bold leading-none text-brand">
            {product.price} ₽
            <span className="typography-body text-secondary"> {product.series}</span>
          </p>
          <div className="pointer-events-auto flex items-center gap-2">
            {/*
            <button
              type="button"
              onClick={handleQuickView}
              className="flex h-10 shrink-0 items-center justify-center rounded-lg border border-[#B8B8B8] bg-white px-3 text-xs font-medium text-[#232326] shadow-sm transition-colors hover:border-[#3D8C13] hover:bg-[#f6fff0] sm:text-sm"
              aria-label={`Быстрый просмотр: ${product.name}`}
            >
              Быстрый просмотр
            </button>
              */}
            <button
              type="button"
              onClick={handleCart}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary transition-colors hover:border-[#3D8C13] hover:bg-primary-hover"
              aria-label="В корзину"
            >
              <Image src={cartIcon} alt="" width={24} height={24} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
