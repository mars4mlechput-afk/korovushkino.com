'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useScrollLock } from '@/lib/useScrollLock'
import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import FavoritesEntryButton from '../auth/FavoritesEntryButton'
import AccountEntryButton from '../auth/AccountEntryButton'

const NAVIGATION_ITEMS = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/delivery-payment', label: 'Доставка и оплата' },
  { href: '/contact', label: 'Контакты' },
  { href: '/about', label: 'О нас' },
]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { getTotalItems } = useCart()
  const cartCount = getTotalItems()
  const headerIcons = {
    cart: '/images/header/icon-cart.svg',
  }
  const pathname = usePathname()
  const { user, openLoginModal } = useAuth()

  useScrollLock(isOpen)

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[100] md:hidden"
          onClick={onClose}
        />
      )}

      {/* Мобильное меню */}
      <div
        className={`typography-body font-medium text-white fixed top-0 right-0 h-full w-80 bg-primary rounded-l-2xl z-[101] transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-end p-4">
            {/* <span className="font-semibold text-[#FFFFFF]">Меню</span> */}
            <button
              onClick={onClose}
              className="text-[#FFFFFF] hover:text-[#FFFFFF]"
              aria-label="Закрыть меню"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Навигация */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="mb-6 space-y-2 border-b border-white/25 pb-6">
              <li>
                {user ? (
                  <Link
                    href="/account"
                    onClick={onClose}
                    className={`flex items-center gap-2 rounded-lg px-4 py-3 ${
                      pathname === '/account'
                        ? 'bg-white/25 text-white'
                        : 'bg-transparent text-white hover:bg-white/10'
                    }`}
                  >
                    <Image src="/images/header/icon-account.svg" alt="" width={28} height={28} className="group-hover:scale-105 transition-transform flex items-center justify-center rounded-full" />
                    Личный кабинет
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      openLoginModal()
                      onClose()
                    }}
                    className="block w-full rounded-lg bg-transparent px-4 py-3 text-left font-normal text-[#FFFFFF] hover:bg-[#2f7510]"
                  >
                    Личный кабинет
                  </button>
                )}
              </li>
              <li>
                {user ? (
                  <Link
                    href="/account/favorites"
                    onClick={onClose}
                    className={`flex items-center gap-2 rounded-lg px-4 py-3 ${
                      pathname.startsWith('/account/favorites')
                        ? 'bg-white/25 text-white'
                        : 'bg-transparent text-white hover:bg-white/10'
                    }`}
                  >
                    <Image src="/images/header/icon-favorites.svg" alt="" width={28} height={28} className="group-hover:scale-105 transition-transform flex items-center justify-center rounded-full            " />
                    Избранное
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      openLoginModal()
                      onClose()
                    }}
                    className="flex items-center gap-2 w-full rounded-lg bg-transparent px-4 py-3 text-left font-normal text-[#FFFFFF] hover:bg-[#2f7510]"
                  >
                    Избранное
                  </button>
                )}
              </li>
              <li>
                <Link
                  href="/cart"
                  onClick={onClose}
                  className={`flex items-center gap-2 rounded-lg px-4 py-3 ${
                    pathname.startsWith('/cart')
                      ? 'bg-white/25 text-white'
                      : 'bg-transparent text-white hover:bg-white/10'
                  }`}
                >
                  <div className="relative">
                    <Image src={headerIcons.cart} alt="" width={28} height={28} className="group-hover:scale-105 transition-transform" />
                    {cartCount > 0 ? (
                      <span className="absolute -right-1 -top-1 flex h-[14px] min-w-[14px] items-center justify-center rounded-full bg-[var(--color-orange-500)] px-0.5 pb-0.5 text-[12px] font-bold leading-none text-white">
                        {cartCount > 99 ? '99' : cartCount}
                      </span>
                    ) : null}
                  </div>
                  Корзина
                </Link>
              </li>
            </ul>
            <ul className="space-y-2">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
                const className = `block rounded-lg px-4 py-3 ${
                  isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-transparent text-white hover:bg-white/10'
                }`

                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onClose} className={className}>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
