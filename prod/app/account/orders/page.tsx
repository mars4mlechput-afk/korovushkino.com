'use client'

import Link from 'next/link'
import AccountSectionCard from '../components/AccountSectionCard'
import { useUserOrders } from '@/hooks/useUserOrders'
import { parseOrderItems } from '@/lib/userOrders'
import Button from '@/components/ui/Button'

function OrderCard({ order, active }: { order: ReturnType<typeof useUserOrders>['orders'][0]; active?: boolean }) {
  const items = parseOrderItems(order)

  return (
    <article className="rounded-xl border border-[#D2B48C]/50 bg-white/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-md text-brand">{order.date}</p>
          <p className="mt-1 typography-body-large font-semibold text-brand">Заказ {order.id}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            active ? 'bg-primary text-white' : 'bg-[var(--color-beige-200)] text-brand'
          }`}
        >
          {order.status}
        </span>
      </div>

      <ul className="mt-4 space-y-2 typography-body font-normal text-brand">
        {items.map((item) => (
          <li key={`${order.id}-${item.id}`} className="flex justify-between gap-3">
            <span>{item.name}</span>
            <span className="typography-body font-normal text-brand">× {item.quantity}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-2 border-t border-[#D2B48C]/30 pt-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="typography-body font-normal text-brand">Адрес доставки</dt>
          <dd className="max-w-[60%] text-right typography-body font-medium text-brand">{order.address}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="typography-body font-normal text-brand">Доставка</dt>
          <dd className="typography-body font-medium text-brand">{order.deliveryTime}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="typography-body font-normal text-brand">Оплата</dt>
          <dd className="typography-body font-medium text-brand">{order.paymentMethod}</dd>
        </div>
        <div className="flex justify-between gap-3 font-medium pt-4">
          <dt className="typography-body font-semibold text-brand">Итого</dt>
          <dd className="typography-body font-semibold text-brand">{order.total.toLocaleString('ru-RU')} ₽</dd>
        </div>
      </dl>
    </article>
  )
}

export default function AccountOrdersPage() {
  const { orders, activeOrders, completedOrders, loading } = useUserOrders()

  return (
    <AccountSectionCard title="Заказы">
      {loading ? (
        <p className="text-sm text-[#707070]">Загрузка заказов...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-[#D2B48C]/50 bg-[var(--color-beige-100)] px-6 py-12 text-center">
          <p className="typography-body-large font-semibold text-brand">У вас пока нет заказов</p>
          <p className="typography-body font-normal text-brand mt-4">
            Оформите заказ в корзине — он появится здесь и в админ-панели.
          </p>
          <Button variant="primary" size="md" className="mt-6">
            <Link href="/catalog">
              Перейти в каталог
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-8">
          {activeOrders.length > 0 ? (
            <section>
              <h2 className="mb-4 typography-body-large font-medium text-brand">Активные заказы</h2>
              <div className="space-y-4">
                {activeOrders.map((order) => (
                  <OrderCard key={order.id} order={order} active />
                ))}
              </div>
            </section>
          ) : null}

          {completedOrders.length > 0 ? (
            <section>
              <h2 className="mb-4 typography-body-large font-medium text-brand">
                {activeOrders.length > 0 ? 'История заказов' : 'Все заказы'}
              </h2>
              <div className="space-y-4">
                {completedOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            </section>
          ) : null}

          {activeOrders.length > 0 && completedOrders.length === 0 ? null : null}
        </div>
      )}
    </AccountSectionCard>
  )
}
