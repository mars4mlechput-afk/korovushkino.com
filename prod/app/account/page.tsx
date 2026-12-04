'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useUserOrders } from '@/hooks/useUserOrders'
import AccountSectionCard from './components/AccountSectionCard'

export default function AccountPersonalPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { orders, loading } = useUserOrders()

  const ordersTotal = useMemo(
    () => orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0),
    [orders]
  )

  const fullName = [user?.surname, user?.firstName].filter(Boolean).join(' ') || 'Не указано'
  const email = user?.email || user?.login || '—'
  const phone = user?.phone || '—'

  return (
    <AccountSectionCard title="Личный кабинет">
      <dl className="space-y-4 sm:space-y-5 mt-8">
        <div className="grid grid-cols-1 gap-1 border-b border-[var(--color-beige-300)] pb-4 sm:grid-cols-[minmax(140px,200px)_1fr] sm:gap-4 sm:items-baseline">
          <dt className="typography-body font-normal text-brand">Фамилия и Имя</dt>
          <dd className="typography-body font-medium text-brand">{fullName}</dd>
        </div>
        <div className="grid grid-cols-1 gap-1 border-b border-[var(--color-beige-300)] pb-4 sm:grid-cols-[minmax(140px,200px)_1fr] sm:gap-4 sm:items-baseline">
          <dt className="typography-body font-normal text-brand">Контактный Email</dt>
          <dd className="typography-body font-medium text-brand">{email}</dd>
        </div>
        <div className="grid grid-cols-1 gap-1 border-b border-[var(--color-beige-300)] pb-4 sm:grid-cols-[minmax(140px,200px)_1fr] sm:gap-4 sm:items-baseline">
          <dt className="typography-body font-normal text-brand">Контактный телефон</dt>
          <dd className="typography-body font-medium text-brand">{phone}</dd>
        </div>
        <div className="grid grid-cols-1 gap-1 border-b border-[var(--color-beige-300)] pb-4 sm:grid-cols-[minmax(140px,200px)_1fr] sm:gap-4 sm:items-baseline">
          <dt className="typography-body font-normal text-brand">Сумма заказов</dt>
          <dd className="typography-body font-medium text-brand">
            {loading ? '…' : `${ordersTotal.toLocaleString('ru-RU')}₽`}
          </dd>
        </div>
      </dl>

      <div className="mt-8 border-t border-[#D2B48C]/40 pt-8 sm:mt-10">
        <button
          type="button"
          onClick={() => {
            logout()
            router.push('/')
          }}
          className="typography-body font-medium text-secondary transition-colors hover:text-black"
        >
          Выйти из аккаунта
        </button>
      </div>
    </AccountSectionCard>
  )
}
