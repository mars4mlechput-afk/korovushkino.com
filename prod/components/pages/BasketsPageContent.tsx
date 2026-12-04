'use client'

import BasketProductCard from '@/app/baskets/BasketProductCard'
import { usePagesContent } from '@/hooks/usePagesContent'
import { TaggedHeading } from '@/components/ui/RenderTaggedContent'
import { resolveHeadingTag } from '@/lib/contentBlocks'

export default function BasketsPageContent() {
  const { content } = usePagesContent()
  const { baskets } = content

  return (
    <div className="min-h-screen bg-[#fdfbf6] py-16">
      <div className="container">
        <TaggedHeading
          tag={resolveHeadingTag(baskets.pageTitleTag, 'h1')}
          className="mb-4 typography-h2 font-medium text-brand"
        >
          {baskets.pageTitle}
        </TaggedHeading>
        <TaggedHeading
          tag={resolveHeadingTag(baskets.introTag, 'p')}
          className="mb-8 typography-body font-normal text-brand leading-[1.4]"
        >
          {baskets.intro}
        </TaggedHeading>

        <div className="flex flex-col gap-8">
          {baskets.items.map((item, index) => (
            <BasketProductCard
              key={item.id}
              id={item.id}
              title={item.title}
              titleTag={item.titleTag}
              description={item.description}
              descriptionTag={item.descriptionTag}
              nutritionPer100={item.nutritionPer100}
              calories={item.calories}
              price={item.price}
              imageSrc={item.image}
              imageAlt={item.imageAlt}
              imagePriority={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
