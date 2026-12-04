import { readFile } from 'fs/promises'
import { join } from 'path'
import { productsData, type ProductData } from './productsData'
import { productUrlSlug } from '@/lib/productSeo'

const PRODUCTS_FILE = join(process.cwd(), 'data', 'products.json')

function findProduct(
  products: Record<string, ProductData>,
  idOrSlug: string,
): ProductData | null {
  if (products[idOrSlug]) return products[idOrSlug]
  return (
    Object.values(products).find((product) => productUrlSlug(product) === idOrSlug) ?? null
  )
}

export async function getProducts(): Promise<Record<string, ProductData>> {
  try {
    const fileContent = await readFile(PRODUCTS_FILE, 'utf-8')
    const products = JSON.parse(fileContent)

    if (
      !products ||
      typeof products !== 'object' ||
      Array.isArray(products) ||
      Object.keys(products).length === 0
    ) {
      throw new Error('Invalid or empty product catalog')
    }

    return products
  } catch (error) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'Product catalog is missing or invalid. Run export-products.js before building.',
        { cause: error }
      )
    }

    return productsData
  }
}

export async function getProduct(idOrSlug: string): Promise<ProductData | null> {
  const products = await getProducts()
  return findProduct(products, idOrSlug)
}
