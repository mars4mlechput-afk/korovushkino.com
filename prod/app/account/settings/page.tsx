'use client'

import { FormEvent, useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { apiUpdateProfile } from '@/lib/api/authApi'
import { useToast } from '@/contexts/ToastContext'
import AccountSectionCard from '../components/AccountSectionCard'
import Button from '@/components/ui/Button'

export default function AccountSettingsPage() {
  const { user, refreshUser } = useAuth()
  const { showToast } = useToast()
  const [surname, setSurname] = useState('')
  const [firstName, setFirstName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setSurname(user?.surname ?? '')
    setFirstName(user?.firstName ?? '')
    setPhone(user?.phone ?? '')
  }, [user])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitting(true)
    try {
      await apiUpdateProfile({
        surname: surname.trim(),
        firstName: firstName.trim(),
        phone: phone.trim(),
      })
      await refreshUser()
      showToast('Данные сохранены')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Не удалось сохранить')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AccountSectionCard title="Учетная запись">
      <p className="typography-body font-normal text-brand mb-6">
        Изменения синхронизируются с вашим профилем на сайте.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block">
          <span className="mb-1.5 block typography-body font-normal text-brand">Email</span>
          <input
            type="email"
            readOnly
            value={user?.email || user?.login || ''}
            className="w-full rounded-lg border border-[var(--color-beige-300)] bg-white px-4 py-2.5 typography-body font-normal text-brand focus:border-[var(--color-primary)] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block typography-body font-normal text-brand">Фамилия</span>
          <input
            type="text"
            value={surname}
            onChange={(event) => setSurname(event.target.value)}
            className="w-full rounded-lg border border-[var(--color-beige-300)] bg-white px-4 py-2.5 typography-body font-normal text-brand focus:border-[var(--color-primary)] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block typography-body font-normal text-brand">Имя</span>
          <input
            type="text"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className="w-full rounded-lg border border-[var(--color-beige-300)] bg-white px-4 py-2.5 typography-body font-normal text-brand focus:border-[var(--color-primary)] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block typography-body font-normal text-brand">Телефон</span>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="w-full rounded-lg border border-[var(--color-beige-300)] bg-white px-4 py-2.5 typography-body font-normal text-brand focus:border-[var(--color-primary)] focus:outline-none"
          />
        </label>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
        >
          {submitting ? 'Сохраняем...' : 'Сохранить'}
        </Button>
      </form>
    </AccountSectionCard>
  )
}
