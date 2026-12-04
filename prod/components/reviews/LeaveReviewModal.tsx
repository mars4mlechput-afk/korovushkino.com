'use client'

import { FormEvent, useEffect, useState } from 'react'
import ModalOverlay, { ModalPanel } from '@/components/ui/ModalOverlay'
import { useScrollLock } from '@/lib/useScrollLock'
import Image from 'next/image'
import Button from '@/components/ui/Button'

type LeaveReviewModalProps = {
  open: boolean
  onClose: () => void
  productName: string
  onSubmit?: (payload: { text: string; rating: number }) => void | Promise<void>
}

function RatingPicker({
  value,
  onChange,
  size = 32,
  className = '',
}: {
  value: number
  onChange: (value: number) => void
  size?: number
  className?: string
}) {
  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      role="group"
      aria-label="Оценка"
    >
      {Array.from({ length: 5 }, (_, index) => {
        const score = index + 1

        return (
          <button
            key={score}
            type="button"
            onClick={() => onChange(score)}
            className="cursor-pointer transition-transform hover:scale-110"
            aria-label={`${score} из 5`}
            aria-pressed={score === value}
          >
            <Image
              src={
                score <= value
                  ? '/images/home/star-fill.svg'
                  : '/images/home/star.svg'
              }
              width={size}
              height={size}
              alt=""
            />
          </button>
        )
      })}
    </div>
  )
}

export default function LeaveReviewModal({
  open,
  onClose,
  productName,
  onSubmit,
}: LeaveReviewModalProps) {
  const [text, setText] = useState('')
  const [rating, setRating] = useState(5)
  const [submitting, setSubmitting] = useState(false)

  useScrollLock(open)

  useEffect(() => {
    if (!open) {
      setText('')
      setRating(5)
      setSubmitting(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    setSubmitting(true)
    try {
      if (onSubmit) {
        await onSubmit({ text: trimmed, rating })
      }
      onClose()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <ModalOverlay onClose={onClose}>
      <ModalPanel
        aria-labelledby="leave-review-title"
        className="w-full max-w-[640px] rounded-2xl bg-[var(--color-beige-200)] px-5 py-6 shadow-xl sm:px-8 sm:py-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-[#707070] transition-colors hover:text-black"
          aria-label="Закрыть"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2
          id="leave-review-title"
          className="pr-8 typography-h3"
        >
          <span className="text-secondary">Отзыв на </span>
          <span className="text-brand">{productName}</span>
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 sm:mt-6">
          <div className="mb-4">
            <span className="mb-4 block typography-body font-medium text-secondary">Ваша оценка</span>
            <RatingPicker value={rating} onChange={setRating} />
          </div>

          <label htmlFor="review-text" className="sr-only">
            Текст отзыва
          </label>
          <textarea
            id="review-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Здравствуйте..."
            rows={6}
            className="w-full resize-none rounded-xl border border-[var(--color-beige-300)] bg-white px-4 py-3 typography-body leading-relaxed text-brand outline-none transition-[box-shadow] placeholder:text-secondary focus:border-primary focus:ring-0 sm:min-h-[180px] sm:px-5 sm:py-4"
          />

          <div className="mt-5 flex justify-end sm:mt-6">
            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={submitting || !text.trim()}
            >
              {submitting ? 'Отправляем...' : 'Отправить'}
            </Button>
          </div>
        </form>
      </ModalPanel>
    </ModalOverlay>
  )
}
