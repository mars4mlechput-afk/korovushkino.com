'use client'

import { checkoutSectionClass, checkoutSectionDividerClass, checkoutSectionTitleClass } from '@/components/checkout/checkoutStyles'
import Button from '@/components/ui/Button'
import type { DeliveryQuote } from '@/lib/deliveryPricing'

type CheckoutOrderSummaryProps = {
  productsTotal: number
  deliveryQuote: DeliveryQuote
  onSubmit: () => void
  submitting?: boolean
  disabled?: boolean
  compact?: boolean
}

export default function CheckoutOrderSummary({
  productsTotal,
  deliveryQuote,
  onSubmit,
  submitting = false,
  disabled = false,
  compact = false,
}: CheckoutOrderSummaryProps) {
  const { cost: deliveryCost, label: deliveryLabel, requiresDistrict } = deliveryQuote
  const total = deliveryCost === null ? null : productsTotal + deliveryCost

  return (
    <aside
      className={`${checkoutSectionClass} ${compact ? '' : 'lg:sticky lg:top-28'}`}
      aria-label="Сумма заказа"
    >
      <h2 className={checkoutSectionTitleClass}>Сумма заказа</h2>

      <dl className={`mt-4 space-y-3 border-t ${checkoutSectionDividerClass} pt-4 text-sm sm:text-[15px]`}>
        <div className="flex items-center justify-between gap-4">
          <dt className="typography-body font-normal text-brand">Стоимость продуктов</dt>
          <dd className="typography-body-large font-medium text-brand">
            {productsTotal.toLocaleString('ru-RU')} ₽
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="typography-body font-normal text-brand">
            Доставка{deliveryLabel && deliveryLabel !== 'Укажите адрес' ? ` (${deliveryLabel})` : ''}
          </dt>
          <dd className="typography-body-large font-medium text-brand whitespace-nowrap">
            {deliveryCost === null ? '—' : `${deliveryCost.toLocaleString('ru-RU')} ₽`}
          </dd>
        </div>
        {requiresDistrict ? (
          <p className="text-md font-medium text-[var(--color-orange-500)]">
            Укажите район Москвы в адресе доставки.
          </p>
        ) : null}
        {deliveryCost === null && deliveryQuote.zone === 'outside' ? (
          <p className="text-xs leading-relaxed text-[#707070]">{deliveryQuote.label}</p>
        ) : null}
        {deliveryCost === null && deliveryQuote.zone === 'unknown' ? (
          <p className="text-sm font-normal text-brand">
            Введите город в адресе — стоимость доставки появится автоматически.
          </p>
        ) : null}
        <div className={`flex items-center justify-between gap-4 border-t ${checkoutSectionDividerClass} pt-3`}>
          <dt className="typography-body-large font-normal text-secondary">К оплате</dt>
          <dd className="typography-body-large font-semibold text-brand">
            {total === null ? '—' : `${total.toLocaleString('ru-RU')} ₽`}
          </dd>
        </div>
      </dl>

      <Button
        type="button"
        variant="primary"
        onClick={onSubmit}
        disabled={disabled || submitting}
        className="mt-5 h-[64px] w-full disabled:cursor-not-allowed disabled:opacity-50 lg:!inline-flex"
      >
        {submitting ? 'Оформляем…' : 'Оформить заказ'}
      </Button>
    </aside>
  )
}
