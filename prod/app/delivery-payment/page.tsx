import type { Metadata } from 'next'
import DeliveryPaymentPageContent from '@/components/pages/DeliveryPaymentPageContent'

export const metadata: Metadata = {
  title: 'Доставка и оплата | Коровушкино',
  description: 'Условия доставки фермерских продуктов на дом по Москве и Московской области. Стоимость доставки, минимальная сумма заказа и способы оплаты.',
}

export default function DeliveryPaymentPage() {
  return <DeliveryPaymentPageContent />
}
