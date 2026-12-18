'use client'

import Image from 'next/image'
import FavoriteHeartButton from '@/components/FavoriteHeartButton'
import { useCart } from '@/contexts/CartContext'
import { TaggedHeading } from '@/components/ui/RenderTaggedContent'
import type { HeadingTag } from '@/lib/contentBlocks'
import { resolveHeadingTag } from '@/lib/contentBlocks'
import FormattedText from '@/components/ui/FormattedText'

const cartIcon = '/images/header/icon-cart.svg'

type BasketProductCardProps = {
  id: string
  title: string
  titleTag?: HeadingTag
  description: string
  descriptionTag?: HeadingTag
  nutritionPer100: string
  calories: string
  price: number
  imageSrc: string
  imageAlt: string
  imagePriority?: boolean
}

function StarRow() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-[#232326]/60">
      <span>Отзывы</span>
      <span className="flex gap-0.5 text-[#D4D4D4]" aria-hidden>
        {'★★★★★'.split('').map((s, i) => (
          <span key={i} className="text-lg leading-none">
            {s}
          </span>
        ))}
      </span>
    </div>
  )
}

export default function BasketProductCard({
  id,
  title,
  titleTag,
  description,
  descriptionTag,
  nutritionPer100,
  calories,
  price,
  imageSrc,
  imageAlt,
  imagePriority = false,
}: BasketProductCardProps) {
  const { addItem } = useCart()

  const handleCart = () => {
    addItem({
      id,
      name: title,
      model: '1 шт',
      price,
      image: imageSrc,
      href: '/baskets',
    })
  }

  return (
    <article className="flex min-h-0 flex-col-reverse overflow-hidden rounded-xl border border-[var(--color-beige-300)] bg-[var(--color-beige-200)] md:flex-row md:items-stretch">
      <div className="flex min-w-0 flex-1 flex-col p-6 md:p-7 lg:p-8">
        <TaggedHeading
          tag={resolveHeadingTag(titleTag, 'h2')}
          className="typography-h3 sm:typography-h2 font-medium text-brand"
        >
          {title}
        </TaggedHeading>
        {/*
        <div className="mt-3">
          <StarRow />
        </div>
        */}
        <TaggedHeading
          tag={resolveHeadingTag(descriptionTag, 'p')}
          className="mt-4 typography-body font-normal text-brand leading-[1.4]"
        >
          <FormattedText text={description} />
        </TaggedHeading>
        
        {nutritionPer100 && calories && (
          <div className="mt-4 space-y-1 typography-body font-medium text-secondary leading-[1.4]">
            <p>На 100 гр<br className="block" />{nutritionPer100}</p>
            <p>{calories}</p>
          </div>
        )}

        <p className="mt-6 typography-h2 font-medium text-brand">
          {price.toLocaleString('ru-RU')} ₽{' '}
          <span className="typography-body-large font-normal text-secondary">/ 1 шт</span>
        </p>
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={handleCart}
            aria-label="В корзину"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-primary px-5 typography-body font-medium text-white transition-colors hover:bg-primary-hover"
          >
            <Image src={cartIcon} alt="" width={22} height={22} className="brightness-0 invert" /> В корзину
          </button>
            <FavoriteHeartButton productId={id} iconSize={22} className="h-12 w-12" />
        </div>
      </div>

      <div className="relative aspect-[4/3] w-full shrink-0 bg-[#E8E8E8] md:aspect-auto md:w-[44%] md:min-h-[260px] lg:min-h-[300px]">
        <Image
          src={imageSrc}
          alt={imageAlt || title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          priority={imagePriority}
        />
      </div>
    </article>
  )
}
