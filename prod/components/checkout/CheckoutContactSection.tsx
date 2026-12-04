'use client'

import type { CheckoutContact } from '@/components/checkout/checkoutTypes'
import {
  checkoutInputClass,
  checkoutInputErrorClass,
  checkoutSectionClass,
  checkoutSectionErrorClass,
  checkoutSectionTitleClass,
} from '@/components/checkout/checkoutStyles'

type CheckoutContactSectionProps = {
  value: CheckoutContact
  onChange: (value: CheckoutContact) => void
  invalidFields?: { fullName?: boolean; phone?: boolean }
}

export default function CheckoutContactSection({
  value,
  onChange,
  invalidFields,
}: CheckoutContactSectionProps) {
  const hasError = Boolean(invalidFields?.fullName || invalidFields?.phone)

  return (
    <section className={hasError ? checkoutSectionErrorClass : checkoutSectionClass}>
      <h2 className={checkoutSectionTitleClass}>Контактная информация</h2>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <label className="block">
          <span className="sr-only">ФИО</span>
          <input
            type="text"
            value={value.fullName}
            onChange={(event) => onChange({ ...value, fullName: event.target.value })}
            placeholder="ФИО"
            className={invalidFields?.fullName ? checkoutInputErrorClass : checkoutInputClass}
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className="sr-only">Телефон</span>
          <input
            type="tel"
            value={value.phone}
            onChange={(event) => onChange({ ...value, phone: event.target.value })}
            placeholder="+7 (___) ___-__-__"
            className={invalidFields?.phone ? checkoutInputErrorClass : checkoutInputClass}
            pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
            autoComplete="tel"
            inputMode="tel"
            required
            aria-required="true"
            aria-invalid={invalidFields?.phone ? 'true' : 'false'}
            aria-describedby={invalidFields?.phone ? 'checkout-contact-phone-error' : undefined}
            aria-label="Телефон"
            aria-placeholder="+7 (XXX) XXX-XX-XX"
          />
        </label>
      </div>
    </section>
  )
}
