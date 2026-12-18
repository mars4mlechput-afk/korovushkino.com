import type { Metadata } from 'next'
import AboutPageContent from '@/components/pages/AboutPageContent'

export const metadata: Metadata = {
  title: 'О семейной ферме «Коровушкино»',
  description:
    'История семейной фермы «Коровушкино», наши принципы производства и забота о качестве натуральных фермерских продуктов. Познакомьтесь с нашей фермой',
}

export default function AboutPage() {
  return <AboutPageContent />
}
