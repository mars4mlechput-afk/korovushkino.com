'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '@/contexts/AuthContext'
import { useFavorites } from '@/contexts/FavoritesContext'

type FavoritesEntryButtonProps = {
  className?: string
  onNavigate?: () => void
}

export default function FavoritesEntryButton({ className, onNavigate }: FavoritesEntryButtonProps) {
  const { user, loading, openLoginModal } = useAuth()
  const { favoriteCount } = useFavorites()

  const icon = <Image src="/images/header/icon-favorites.svg" alt="" width={28} height={28} className="group-hover:scale-105 transition-transform" />

  const badge =
    user && favoriteCount > 0 ? (
      <span className="absolute md:right-0.5 -right-1 md:top-0.5 -top-1 flex md:h-[18px] h-[14px] min-w-[14px] items-center justify-center rounded-full bg-[var(--color-orange-500)] px-0.5 pb-0.5 md:text-[14px] text-[12px] font-bold leading-none text-white">
        {favoriteCount > 9 ? '9+' : favoriteCount}
      </span>
    ) : null

  if (loading) {
    return (
      <span className={`relative ${className ?? ''}`} aria-label="Избранное" aria-busy="true">
        {icon}
        {badge}
      </span>
    )
  }

  if (user) {
    return (
      <Link
        href="/account/favorites"
        onClick={onNavigate}
        className={`relative ${className ?? ''}`}
        aria-label={`Избранное${favoriteCount > 0 ? `, ${favoriteCount}` : ''}`}
      >
        {icon}
        {badge}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        openLoginModal()
        onNavigate?.()
      }}
      className={`relative ${className ?? ''}`}
      aria-label="Войти, чтобы открыть избранное"
    >
      {icon}
      {badge}
    </button>
  )
}
