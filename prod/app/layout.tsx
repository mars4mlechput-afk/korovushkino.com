import type { Metadata } from 'next'
import { Alegreya_Sans } from 'next/font/google'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import AuthModal from '@/components/auth/AuthModal'
import AppProviders from '@/components/providers/AppProviders'
import NavigationLoadingIndicator from '@/components/navigation/NavigationLoadingIndicator'
import YandexMetrika from '@/components/analytics/YandexMetrika'
import './globals.css'


const alegreyaSans = Alegreya_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['100', '300', '400', '500', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-alegreya-sans',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: 'Коровушкино',
  description: 'Натуральные фермерские продукты и готовые продуктовые корзины.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={alegreyaSans.variable}>
      <body className={alegreyaSans.className + ' bg-background'}>
        <AppProviders>
          <YandexMetrika />
          <div className="flex min-h-screen flex-col">
            <NavigationLoadingIndicator />
            <Header />
            <main className="flex-grow mt-[64px]">{children}</main>
            <Footer />
            <ScrollToTop />
            <AuthModal />
          </div>
        </AppProviders>
      </body>
    </html>
  )
}
