'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo } from 'react'
import FavoriteHeartButton from '@/components/FavoriteHeartButton'
import Button from '@/components/ui/Button'
import { useCart } from '@/contexts/CartContext'
import { useFavorites } from '@/contexts/FavoritesContext'
import { usePagesContent } from '@/hooks/usePagesContent'
import { resolveFavoriteItems } from '@/lib/favoriteItems'
import AccountSectionCard from '@/app/account/components/AccountSectionCard'

const CATALOG_HREF = '/catalog'

export default function AccountFavoritesContent() {
  const { favoriteIds } = useFavorites()
  const { addItem } = useCart()
  const { content: pagesContent } = usePagesContent()

  const items = useMemo(
    () => resolveFavoriteItems(favoriteIds, pagesContent.baskets.items),
    [favoriteIds, pagesContent.baskets.items],
  )

  return (
    <AccountSectionCard title="Избранные продукты">
      <p className="mb-6 typography-body font-normal text-brand leading-[1.4] max-w-[500px]">
        Добавляйте понравившиеся товары из каталога и продуктовые корзины — список сохраняется в этом
        браузере.
      </p>

      {items.length === 0 ? (
        <div className="rounded-xl border border-[#D2B48C]/50 bg-white/60 px-6 py-12 text-center">
          <p className="typography-h2 font-medium text-secondary">Здесь пока пусто</p>
          <p className="mt-4 typography-body font-normal text-brand leading-[1.4]">
            Нажимайте сердечко на карточке товара или корзины, чтобы сохранить здесь.
          </p>
          <Link href={CATALOG_HREF} className="mt-8 inline-block">
            <Button size="lg">Перейти в каталог</Button>
          </Link>
        </div>
      ) : (
        <ul className="space-y-4 sm:space-y-5">
          {items.map((item) => (
            <li
              key={item.id}
              className="overflow-hidden rounded-xl items-center justify-center flex bg-[var(--color-beige-100)] group"
            >
              <Link
                href={item.href}
                className="relative block aspect-square shrink-0 overflow-hidden bg-[#F5F0E8] h-90 w-90 sm:h-[120px] sm:w-[120px] h-[100px] w-[100px] rounded-lg"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 140px"
                />
              </Link>

              <div className="flex flex-col items-start flex-1 gap-4 p-6 sm:flex-row sm:justify-between">
                <div className="min-w-0 flex-1 text-left">
                  <Link
                    href={item.href}
                    className="sm:typography-h3 typography-body-large font-medium text-brand transition-colors group-hover:text-primary"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 typography-body-large font-medium text-brand">
                    {item.price.toLocaleString('ru-RU')}₽{' '}
                    <span className="typography-body font-normal text-secondary">· {item.series}</span>
                  </p>
                </div>

                <div className="flex shrink-0 sm:flex-nowrap flex-wrap items-center gap-3 sm:flex-col sm:justify-center md:flex-row">
                  <FavoriteHeartButton productId={item.id} iconSize={22} className="h-11 w-11 shadow-sm" />
                  <button
                    type="button"
                    onClick={
                      () => addItem({
                        id: item.id,
                        name: item.name,
                        model: item.series,
                        price: item.price,
                        image: item.image,
                        href: item.href,
                      })
                    }
                    aria-label="В корзину"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-primary px-5 typography-body font-medium text-white transition-colors hover:bg-primary-hover"
                  >
                    <Image src="/images/header/icon-cart.svg" alt="В корзину" width={22} height={22} className="brightness-0 invert" /> В корзину
                  </button>
                  
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AccountSectionCard>
  )
}
