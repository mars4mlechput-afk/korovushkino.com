'use client'

import { usePathname } from 'next/navigation'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import Navigation from './Navigation'
import MobileMenu from './MobileMenu'
import AccountEntryButton from '@/components/auth/AccountEntryButton'
import FavoritesEntryButton from '@/components/auth/FavoritesEntryButton'
import { HeadingTag } from '../../lib/contentBlocks';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { getTotalItems } = useCart()
  const cartCount = getTotalItems()
  const headerIcons = {
    cart: '/images/header/icon-cart.svg',
    burger: '/images/header/burger.svg',
    logo: '/images/logo-full.svg',
  }

const pathname = usePathname()
const CompanyTag = pathname === '/' ? 'h1' : 'span'

  return (
    <>
      <header className="fixed w-full z-50 shrink-0 bg-primary rounded-b-2xl">
        <div className="container">
          <div className="flex h-[80px] items-center justify-between gap-4 md:h-[84px] md:gap-6">
            <div className="contents lg:flex lg:gap-[8px] lg:items-center h-full">
            <Link href="/" className="h-full flex items-end">
              <Image src={headerIcons.logo} alt="Логотип Коровушкино" width={64} height={70} className="max-w-[64px] max-h-[75px]"></Image>
            </Link>
            
            <Link href="/" className="shrink-0 text-[28px] font-bold leading-none tracking-[-0.03rem] text-[#FFFFFF] lg:mt-[12px]">
              <div className="flex flex-col align-end gap-0">
                <CompanyTag>Коровушкино</CompanyTag>
                <span className='font-light text-[14px] text-right'>cемейная ферма</span>
              </div>
            </Link>
            </div>

            <Navigation />

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-0 lg:flex">
                <Link
                  href="/cart"
                  className="group relative flex h-12 w-12 items-center justify-center hover:bg-white/10 rounded-full"
                  aria-label={`Корзина${cartCount > 0 ? `, ${cartCount} поз.` : ''}`}
                >
                  <Image src={headerIcons.cart} alt="" width={28} height={28} className="group-hover:scale-105 transition-transform" />
                  {cartCount > 0 ? (
                    <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--color-orange-500)] px-0.5 pb-0.5 text-[14px] font-bold leading-none text-white">
                      {cartCount > 99 ? '99' : cartCount}
                    </span>
                  ) : null}
                </Link>
                <FavoritesEntryButton className="group relative flex h-12 w-12 items-center justify-center hover:bg-white/10 rounded-full" />
                <AccountEntryButton className="group flex h-12 w-12 items-center justify-center hover:bg-white/10 rounded-full" />
              </div>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex w-[64px] items-center justify-center text-[#FFFFFF] hover:text-[#FFFFFF] lg:hidden"
                aria-label="Открыть меню"
              >
                <Image src={headerIcons.burger} alt="Открыть меню" width={24} height={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  )
}
