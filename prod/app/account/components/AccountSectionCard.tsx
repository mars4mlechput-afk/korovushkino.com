import type { ReactNode } from 'react'

export default function AccountSectionCard({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-[var(--color-beige-300)] bg-[var(--color-beige-200)] p-5 sm:p-8">
      <h1 className="mb-3 typography-h3 font-semibold text-brand">{title}</h1>
      {children}
    </section>
  )
}
