import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, getProducts } from '@/lib/api/productsApi'
import { collectProductStaticSlugs } from '@/lib/catalogProductRoute'
import { productUrlSlug } from '@/lib/productSeo'
import ProductReviewsPageContent from './ProductReviewsPageContent'

export async function generateStaticParams() {
  const products = await getProducts()

  return collectProductStaticSlugs(
    Object.values(products),
    productUrlSlug
  ).map((productId) => ({
    productId,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: { productId: string }
}): Promise<Metadata> {
  const product = await getProduct(params.productId)
  if (!product) {
    return { title: 'Отзывы | Коровушкино' }
  }
  return {
    title: `Отзывы: ${product.name} | Коровушкино`,
    description: `Отзывы покупателей о товаре «${product.name}».`,
  }
}

export default async function ProductReviewsPage({ params }: { params: { productId: string } }) {
  const product = await getProduct(params.productId)

  if (!product) {
    notFound()
  }

  return <ProductReviewsPageContent product={product} />
}
