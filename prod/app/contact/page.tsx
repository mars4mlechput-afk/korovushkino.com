import type { Metadata } from 'next'
import ContactPageContent from '@/components/pages/ContactPageContent'

export const metadata: Metadata = {
  title: 'Контакты семейной фермы «Коровушкино» — Москва и МО',
  description: 'Контактная информация семейной фермы «Коровушкино». Свяжитесь с нами для заказа фермерских продуктов, уточнения ассортимента и условий доставки.',
}

export default function ContactPage() {
  return <ContactPageContent />
}
