'use client'

import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCart()

  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16">
        <div className="container max-w-[680px]">
          <div className="flex gap-4 items-center">
            <h1 className="typography-h2 leading-tight text-brand">Корзина</h1>
              <p className="typography-h3 font-normal text-secondary">
                {totalItems}{' '}
                {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'}
              </p>
            </div>
            
          {items.length === 0 ? (
            <div className="mt-10">
              <p className="mb-6 text-lg text-[#232326]/75">В корзине пока ничего нет</p>
              <Link href="/catalog">
                <Button size="lg">Перейти в каталог</Button>
              </Link>
            </div>
          ) : (
            <>
            {/*
              <p className="mt-4 typography-body-large font-normal text-brand">
                {totalItems}{' '}
                {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'} на сумму{' '}
                <span className="font-semibold text-primary">
                  {totalPrice.toLocaleString('ru-RU')} ₽
                </span>
              </p>
              */}
              <ul className="mt-8 space-y-4 sm:space-y-5">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="relative flex align-start gap-6 rounded-xl bg-[var(--color-beige-200)] p-4 pr-6"
                  >
                    <Link href={item.href} className="shrink-0 self-start sm:self-center">
                      <div className="relative h-28 w-28 overflow-hidden rounded-lg">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain"
                          sizes="(max-width: 640px) 96px, 112px"
                        />
                      </div>
                    </Link>

                    <div className="flex flex-col min-w-0 flex-1">
                      <Link href={item.href}>
                        <h2 className="flex flex-wrap gap-x-2 gap-y-0 items-center pr-3 typography-body-large text-brand transition-colors hover:text-primary-hover">
                          {item.name}
                          {item.model ? <span className="text-secondary">{item.model}</span> : null}
                        </h2>
                      </Link>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {/*<span className="typography-body font-normal text-secondary">Количество</span>*/}
                        <div className="inline-flex items-center gap-1 rounded-[50px] border border-[#E5DECF] bg-[#fdfbf6] p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-brand transition-colors hover:bg-[var(--color-beige-300)]"
                            aria-label="Уменьшить количество"
                          >
                            <span className="typography-body-large leading-none">−</span>
                          </button>
                          <span className="typography-body-large text-brand">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-brand transition-colors hover:bg-[var(--color-beige-300)]"
                            aria-label="Увеличить количество"
                          >
                            <span className="typography-body-large leading-none">+</span>
                          </button>
                        </div>
                      </div>
                      {/*
                      <p className="mt-2 typography-body font-normal text-secondary">
                        Сумма:{' '}
                        <span className="text-brand font-semibold">
                          {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                        </span>
                      </p>
                      */}
                      <span className="flex justify-end items-end h-full typography-body-large text-brand font-semibold">
                          {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                        </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="absolute top-2 right-2 md:top-4 md:right-4 shrink-0 typography-body leading-none font-medium text-brand underline-offset-2 pt-1 h-10 w-10 flex items-center justify-center rounded-md hover:bg-[var(--color-beige-300)]"
                      aria-label="Удалить товар"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 items-end">
                <p className="text-secondary typography-body-large font-normal text-right">
                  Итого: <span className="text-brand font-semibold">{totalPrice.toLocaleString('ru-RU')} ₽</span>
                </p>
                <div className="flex flex-col gap-3 w-full sm:flex-row sm:justify-end">
                  <Link href="/catalog">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      Продолжить покупки
                    </Button>
                  </Link>
                  <Link href="/checkout">
                    <Button size="lg" className="w-full sm:w-auto">
                      Оформить заказ
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
