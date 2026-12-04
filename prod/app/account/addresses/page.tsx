'use client'

import AccountSectionCard from '../components/AccountSectionCard'
import { useUserOrders } from '@/hooks/useUserOrders'
import { getUniqueAddresses } from '@/lib/userOrders'

export default function AccountAddressesPage() {
  const { orders, loading } = useUserOrders()
  const addresses = getUniqueAddresses(orders)

  return (
    <AccountSectionCard title="Адреса">
      <p className="typography-body font-normal text-brand mb-6">
        Адреса из ваших заказов
      </p>

      {loading ? (
        <p className="text-sm text-[#707070]">Загрузка адресов...</p>
      ) : addresses.length === 0 ? (
        <div className="rounded-xl border border-[#D2B48C]/50 bg-[var(--color-beige-100)] px-6 py-12 text-center">
          <p className="typography-body-large font-semibold text-brand">Сохранённых адресов пока нет</p>
          <p className="typography-body font-normal text-brand mt-4">
            После оформления заказа адрес доставки появится здесь автоматически.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {addresses.map((entry, index) => (
            <li
              key={entry.address}
              className="rounded-xl border border-[#D2B48C]/50 bg-white/70 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="typography-body-large font-semibold text-brand">Адрес {index + 1}</p>
                <span className="typography-body font-normal text-brand">из заказа {entry.orderId}</span>
              </div>
              <p className="mt-3 typography-body font-normal text-brand">{entry.address}</p>
              <p className="mt-2 text-sm font-normal text-brand">Использован: {entry.lastUsedAt}</p>
            </li>
          ))}
        </ul>
      )}
    </AccountSectionCard>
  )
}
