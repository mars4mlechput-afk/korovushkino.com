'use client'

import { useDeliverySettings } from '@/hooks/useDeliverySettings'

export default function DeliveryTariffs() {
  const { settings, hydrated } = useDeliverySettings()

  if (!hydrated) return null

  return (
    <div className="rounded-xl bg-[var(--color-beige-200)] p-4 sm:p-5">
      <h3 className="typography-body-large font-semibold text-brand">Тарифы доставки</h3>
      <dl className="mt-4 space-y-2 typography-body font-normal text-brand">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--color-beige-300)] pb-2">
          <dt className="text-brand">Москва (без выбора района)</dt>
          <dd className="font-semibold text-brand">
            {settings.moscowDefaultPrice.toLocaleString('ru-RU')} ₽
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-b border-[var(--color-beige-300)] pb-2">
          <dt className="text-brand">Московская область</dt>
          <dd className="font-semibold text-brand">
            {settings.moscowRegionPrice.toLocaleString('ru-RU')} ₽
          </dd>
        </div>
        {settings.outsideMoscowPrice !== null ? (
          <div className="flex items-center justify-between gap-4 border-b border-[var(--color-beige-300)] pb-2">
            <dt className="text-brand">Другие города</dt>
            <dd className="font-semibold text-brand">
              {settings.outsideMoscowPrice.toLocaleString('ru-RU')} ₽
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-8">
        <p className="mb-4 typography-body-large font-medium text-brand">Районы Москвы</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {settings.moscowDistricts.map((districtItem) => (
            <li
              key={districtItem.id}
              className="flex items-center justify-between gap-3 rounded-lg bg-[var(--color-beige-100)] px-3 py-2 typography-body font-normal text-brand"
            >
              <span className="text-brand">{districtItem.name}</span>
              <span className="shrink-0 font-semibold text-brand">
                {districtItem.price.toLocaleString('ru-RU')} ₽
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
