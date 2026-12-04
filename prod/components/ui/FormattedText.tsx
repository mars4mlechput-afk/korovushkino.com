import Link from 'next/link'

type FormattedTextProps = {
  text?: string | null
  className?: string
  highlightClassName?: string
  linkClassName?: string
}

function isSafeUrl(url: string): boolean {
  if (/[\s\\\u0000-\u001F\u007F]/.test(url)) {
    return false
  }

  if (url.startsWith('/') && !url.startsWith('//')) {
    return true
  }

  if (url.startsWith('#')) {
    return true
  }

  try {
    const parsed = new URL(url)

    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:'
    )
  } catch {
    return false
  }
}

export default function FormattedText({
  text,
  className = '',
  highlightClassName = 'text-highlight',
  linkClassName = 'text-primary underline underline-offset-4 hover:text-primary-hover transition-colors',
}: FormattedTextProps) {
  if (!text) return null

  const parts = text.split(
    /(\[\[[^\]\n]+\]\]|\[[^\]\n]+\]\([^\s)]+\))/g
  )

  return (
    <span className={className}>
      {parts.map((part, index) => {
        // Выделение фирменным цветом
        const highlight = part.match(
          /^\[\[([^\]\n]+)\]\]$/
        )

        if (highlight) {
          return (
            <span
              key={index}
              className={highlightClassName}
            >
              {highlight[1]}
            </span>
          )
        }

        // Гиперссылка
        const link = part.match(
          /^\[([^\]\n]+)\]\(([^\s)]+)\)$/
        )

        if (link) {
          const [, label, url] = link

          if (!isSafeUrl(url)) {
            return label
          }

          // Внутренняя ссылка
          if (url.startsWith('/') || url.startsWith('#')) {
            return (
              <Link
                key={index}
                href={url}
                className={linkClassName}
              >
                {label}
              </Link>
            )
          }

          // Внешняя ссылка
          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              {label}
            </a>
          )
        }

        // Обычный текст
        return part
      })}
    </span>
  )
}