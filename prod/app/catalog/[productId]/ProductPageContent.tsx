'use client'

import Link from 'next/link'
import type { ProductData } from '@/lib/api/productsData'
import { CATEGORY_LABELS } from '@/lib/api/productsData'
import { productReviewsHref } from '@/lib/catalogPaths'
import { useResolvedCatalogProduct } from '@/hooks/useResolvedCatalogProduct'
import ProductPageActions from '../components/ProductPageActions'
import { ProductDescription } from '../components/ProductDescription'
import ProductSeoHead from '../components/ProductSeoHead'
import ContentImage from '@/components/ui/ContentImage'
import { useHomeContent } from '@/hooks/useHomeContent'
import { fetchPublishedReviews, readApprovedReviews, type UserReview } from '@/lib/userReviewsStore'
import RatingStars from '@/components/ui/RatingStars'
import { usePublishedProductRatings } from '@/hooks/usePublishedProductRatings'
import { useMemo } from 'react'

const PLACEHOLDER = '/images/home/hero-bg.webp'

function productImageAlt(product: ProductData, index = 0) {
  return product.imageAlts?.[index]?.trim() || product.name
}

export default function ProductPageContent({
  paramSlug,
  initialProduct,
}: {
  paramSlug: string
  initialProduct: ProductData | null
}) {
  const { product: resolvedProduct, loading, slug } = useResolvedCatalogProduct(paramSlug)
  const product = resolvedProduct ?? initialProduct

  const ratingProducts = useMemo(
    () => (product ? [product] : []),
    [product]
  )
  
  const { ratingsByProductId } =
    usePublishedProductRatings(ratingProducts)

  if (loading && !product) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#fdfbf6] px-4">
        <p className="text-sm text-[#707070]">Загрузка товара…</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center bg-[#fdfbf6] px-4 text-center">
        <h1 className="text-2xl font-normal text-[#1F1F1F]">Товар не найден</h1>
        <p className="mt-3 max-w-md text-sm text-[#707070]">
          {slug ? `Страница «${slug}» не найдена в каталоге.` : 'Укажите корректный адрес товара.'}
        </p>
        <Link
          href="/catalog/"
          className="mt-6 inline-flex rounded-lg bg-[#3D8C13] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#347710]"
        >
          В каталог
        </Link>
      </div>
    )
  }

  const mainImage = product.images[0] ?? PLACEHOLDER
  const categoryHref = `/catalog?category=${product.categorySlug}`
  const categoryLabel = CATEGORY_LABELS[product.categorySlug]

  const ratingStats = ratingsByProductId.get(product.id)

  const avgRating = ratingStats?.rating ?? 0
  const reviewCount = ratingStats?.count ?? 0

  return (
    <div>
      <ProductSeoHead product={product} />
      <div className="h-1 w-full" aria-hidden />

      <section className="pt-8 md:pt-16 flex justify-center">
        <div className="container max-w-[960px]">
          <nav className="text-sm text-[#232326]/55 sm:text-[15px]" aria-label="Навигация">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#232326]">
                  Главная
                </Link>
              </li>
              <li className="text-[#232326]/35" aria-hidden>
                •
              </li>
              <li>
                <Link href="/catalog" className="transition-colors hover:text-[#232326]">
                  Каталог
                </Link>
              </li>
              <li className="text-[#232326]/35" aria-hidden>
                •
              </li>
              <li>
                <Link href={categoryHref} className="transition-colors hover:text-[#232326]">
                  {categoryLabel}
                </Link>
              </li>
              <li className="text-[#232326]/35" aria-hidden>
                •
              </li>
              <li className="text-[#232326]/70">{product.name}</li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="pt-4 md:pt-8 pb-24">
        <div className="container max-w-[960px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F5F0E8] col-span-1 lg:col-span-6">
              <ContentImage
                src={mainImage}
                alt={productImageAlt(product, 0)}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
              />
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap flex-col gap-2">
                <h1 className="typography-h3 sm:typography-h2 text-brand leading-tight text-[#1F1F1F] sm:text-[32px] lg:text-[36px]">
                  {product.name}
                </h1>
                <Link
                  href={productReviewsHref(product)}
                  className="group inline-flex items-center gap-2 typography-body font-normal text-secondary transition-colors hover:text-primary"
                >
                  <RatingStars rating={avgRating} />
                  <span className="typography-body-large font-semibold text-[var(--color-orange-500)] pb-1">{avgRating.toFixed(1)}</span>
                  <span className="underline-offset-4 group-hover:underline">Отзывы</span>
                </Link>
              </div>

              {product.briefDescription ? (
                <p className="mt-4 typography-body text-brand leading-relaxed">
                  {product.briefDescription}
                </p>
              ) : null}

              <ProductDescription description={product.description} blocks={product.descriptionBlocks} />

              {product.modalNutrition ? (
                <div className="mt-5 space-y-1">
                  <p className="typography-body font-medium text-brand">
                    <span className="typography-body font-medium text-secondary">На 100 г</span>
                    <br />
                    {product.modalNutrition.macrosPer100g}
                  </p>
                  <p className="typography-body font-medium text-brand">{product.modalNutrition.kcal} ккал</p>
                </div>
              ) : null}

              {product.advantages && product.advantages.length > 0 ? (
                <ul className="mt-6 space-y-2 typography-body text-brand">
                  {product.advantages.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[#3D8C13]" aria-hidden>
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-6">
                <p className="typography-h2 text-brand flex flex-col">
                  {product.price.toLocaleString('ru-RU')}₽
                  <span className="typography-body-large text-secondary">{product.series}</span>
                </p>
              </div>

              <ProductPageActions product={product} />

              <Link
                href="/catalog"
                className="mt-8 inline-block typography-body font-medium text-primary underline-offset-2 hover:underline"
              >
                ← Вернуться в каталог
              </Link>
            </div>
            {product.extraInfo?.trim() ? (
                <div className="mt-5 col-span-1 lg:col-span-12">
                  <h2 className="typography-h3 font-semibold text-brand">Дополнительная информация</h2>
                  <p className="mt-2 whitespace-pre-line typography-body text-brand font-normal leading-relaxed">
                    {product.extraInfo.trim()}
                  </p>
                </div>
              ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}
