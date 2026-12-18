import type { Metadata } from 'next'
import HomePageContent from '@/components/home/HomePageContent'

export const metadata: Metadata = {
  title: 'Коровушкино',
  description: 'Натуральные фермерские продукты от семейной фермы Коровушкино с доставкой по Москве и МО. Свежее мясо, домашнее сало, молочная продукция и йогурты без химии напрямую с производства в Тульской области.',
}

export default function HomePage() {
  return <HomePageContent />
}
