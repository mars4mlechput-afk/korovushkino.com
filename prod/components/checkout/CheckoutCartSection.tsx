'use client'

import Image from 'next/image'
import type { CartItem } from '@/contexts/CartContext'
import { checkoutSectionClass, checkoutSectionTitleClass } from '@/components/checkout/checkoutStyles'
import { ChevronIcon, TrashIcon } from '@/components/checkout/CheckoutIcons'

type CheckoutCartSectionProps = {
  items: CartItem[]
  open: boolean
  onToggle: () => void
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}

export default function CheckoutCartSection({
  items,
  open,
  onToggle,
  onUpdateQuantity,
  onRemove,
}: CheckoutCartSectionProps) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className={checkoutSectionClass}>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={open}
      >
        <h2 className={checkoutSectionTitleClass}>Корзина ({count})</h2>
        <span className="typography-body-large font-normal text-brand">
          <ChevronIcon open={open} />
        </span>
      </button>

      {open ? (
        <ul className="mt-4 space-y-4 sm:space-y-5">
          {items.map((item) => (
            <li
              key={item.id}
              className="relative flex items-start gap-6 rounded-xl bg-[var(--color-beige-200)]"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col">
                <p className="pr-3 typography-body-large text-brand">{item.name}</p>
                <p className="mt-1 typography-body font-normal text-secondary">
                  {item.price.toLocaleString('ru-RU')} ₽/кг
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1 rounded-[50px] border border-[#E5DECF] bg-[#fdfbf6] p-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-brand transition-colors hover:bg-[var(--color-beige-300)]"
                      aria-label="Уменьшить количество"
                    >
                      <span className="typography-body-large leading-none">−</span>
                    </button>
                    <span className="typography-body-large text-brand">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-brand transition-colors hover:bg-[var(--color-beige-300)]"
                      aria-label="Увеличить количество"
                    >
                      <span className="typography-body-large leading-none">+</span>
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="absolute right-0 top-0 shrink-0 typography-body leading-none font-medium text-brand underline-offset-2 pt-1 h-10 w-10 flex items-center justify-center rounded-md hover:bg-[var(--color-beige-300)]"
                aria-label="Удалить товар"
              >
                ✕
              </button>
              {/*
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="absolute right-2 top-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-md pt-1 typography-body font-medium leading-none text-brand underline-offset-2 hover:bg-[var(--color-beige-300)] md:right-4 md:top-4"
                aria-label="Удалить товар"
              >
                
                <TrashIcon />
                
              </button>
              */}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
