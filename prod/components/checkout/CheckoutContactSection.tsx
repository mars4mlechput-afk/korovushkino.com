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

const formatPhone = (input: string) => {
  const digits = input.replace(/\D/g, '')

  let phoneDigits = digits

  if (input.trim().startsWith('+7')) {
    phoneDigits = digits.slice(1, 11)
  } else if (
    (digits.startsWith('7') || digits.startsWith('8')) &&
    digits.length > 10
  ) {
    phoneDigits = digits.slice(1, 11)
  } else {
    phoneDigits = digits.slice(0, 10)
  }

  let result = '+7'

  if (phoneDigits.length > 0) {
    result += ` (${phoneDigits.slice(0, 3)}`
  }

  if (phoneDigits.length >= 3) {
    result += ')'
  }

  if (phoneDigits.length > 3) {
    result += ` ${phoneDigits.slice(3, 6)}`
  }

  if (phoneDigits.length > 6) {
    result += `-${phoneDigits.slice(6, 8)}`
  }

  if (phoneDigits.length > 8) {
    result += `-${phoneDigits.slice(8, 10)}`
  }

  return result
}

export const isPhoneValid = (phone: string) => {
  return /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone)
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
            onChange={(event) =>
              onChange({
                ...value,
                phone: formatPhone(event.target.value),
              })
            }
            placeholder="+7 (___) ___-__-__"
            className={
              invalidFields?.phone
                ? checkoutInputErrorClass
                : checkoutInputClass
            }
            pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
            maxLength={18}
            autoComplete="tel"
            inputMode="numeric"
            required
            aria-required="true"
            aria-invalid={invalidFields?.phone ? 'true' : 'false'}
            aria-describedby={
              invalidFields?.phone
                ? 'checkout-contact-phone-error'
                : undefined
            }
            aria-label="Телефон"
          />
        </label>
      </div>
    </section>
  )
}
