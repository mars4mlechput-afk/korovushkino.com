import type { AccountNavItem } from './accountNav'
import Image from 'next/image'

export default function AccountNavIcon({ type }: { type: AccountNavItem['icon'] }) {
  const icons = {
    profile: '/images/account/account.svg',
    orders: '/images/account/basket.svg',
    reviews: '/images/account/comment.svg',
    addresses: '/images/account/map.svg',
    favorites: '/images/account/heart.svg',
    settings: '/images/account/info.svg',
  }
  const className = 'h-5 w-5 shrink-0 text-[#707070]'
  switch (type) {
    case 'profile':
      return (
        <Image src={icons.profile} alt="Профиль" width={24} height={24} />
      )
    case 'orders':
      return (
        <Image src={icons.orders} alt="Заказы" width={24} height={24} />
      )
    case 'reviews':
      return (
        <Image src={icons.reviews} alt="Отзывы" width={24} height={24} />
      )
    case 'addresses':
      return (
        <Image src={icons.addresses} alt="Адреса" width={24} height={24} />
      )
    case 'password':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 118 0v3" strokeLinecap="round" />
        </svg>
      )
    case 'favorites':
      return (
        <Image src={icons.favorites} alt="Избранное" width={24} height={24} />
      )
    case 'settings':
      return (
        <Image src={icons.settings} alt="Настройки" width={24} height={24} />
      )
    default:
      return null
  }
}
