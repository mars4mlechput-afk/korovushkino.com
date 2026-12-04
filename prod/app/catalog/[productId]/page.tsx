import type { Metadata } from 'next'
import { getProduct, getProducts } from '@/lib/api/productsApi'
import { collectProductStaticSlugs } from '@/lib/catalogProductRoute'
import { productMetaDescription, productMetaKeywords, productMetaTitle, productUrlSlug } from '@/lib/productSeo'
import ProductPageContent from './ProductPageContent'

export async function generateStaticParams() {
  const products = await getProducts()

  const slugs = collectProductStaticSlugs(
    Object.values(products),
    productUrlSlug
  )

  return slugs.map((productId) => ({ productId }))
}

export async function generateMetadata({
  params,
}: {
  params: { productId: string }
}): Promise<Metadata> {
  const product = await getProduct(params.productId)

  if (!product) {
    return {
      title: 'Товар | Коровушкино',
    }
  }

  const siteUrl = 'https://korovushkino.com'

  const title = productMetaTitle(product)
  const description = productMetaDescription(product)

  const canonicalUrl = new URL(
    `/catalog/${productUrlSlug(product)}/`,
    siteUrl
  ).href

  const ogTitle =
    product.openGraph?.title?.trim() || title

  const ogDescription =
    product.openGraph?.description?.trim() || description

  const customOgImage = product.openGraph?.image?.trim()

  const ogImage = new URL(
    `/api/products/${encodeURIComponent(product.id)}/og-image/`,
    siteUrl
  ).href

  const ogImageAlt =
    product.openGraph?.imageAlt?.trim() ||
    (!customOgImage && product.imageAlts?.[0]?.trim()) ||
    product.name

  return {
    title,
    description,
    keywords: productMetaKeywords(product),

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: 'Коровушкино',
      locale: 'ru_RU',
      type: 'website',

      images: [
        {
          url: ogImage,
          secureUrl: ogImage.startsWith('https://')
            ? ogImage
            : undefined,
          alt: ogImageAlt,
          width: product.openGraph?.imageWidth,
          height: product.openGraph?.imageHeight,
          type: product.openGraph?.imageType,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImage,
          alt: ogImageAlt,
        },
      ],
    },
  }
}

export default async function ProductPage({ params }: { params: { productId: string } }) {
  const initialProduct = await getProduct(params.productId)
  return <ProductPageContent paramSlug={params.productId} initialProduct={initialProduct} />
}
