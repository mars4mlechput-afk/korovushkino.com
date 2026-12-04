'use client'

import { usePagesContent } from '@/hooks/usePagesContent'
import ContentImage from '@/components/ui/ContentImage'
import { RenderContentBlocks, TaggedHeading } from '@/components/ui/RenderTaggedContent'
import { resolveHeadingTag } from '@/lib/contentBlocks'

function AboutImage({ src, alt, sizes }: { src: string; alt: string; sizes?: string }) {
  return (
    <div className="relative min-h-[220px] w-full overflow-hidden rounded-xl sm:min-h-[280px] lg:min-h-[360px]">
      <ContentImage
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={sizes ?? '(max-width: 1024px) 100vw, 58vw'}
      />
    </div>
  )
}

export default function AboutPageContent() {
  const { content } = usePagesContent()
  const { about } = content

  return (
    <div className="min-h-screen bg-background">
      <div className="h-1 w-full" aria-hidden />

      <section className="py-16">
        <div className="container max-w-[680px]">
          <TaggedHeading
            tag={resolveHeadingTag(about.pageTitleTag, 'h1')}
            className="mb-10 typography-h2 font-medium text-brand"
          >
            {about.pageTitle}
          </TaggedHeading>

          <div className="mb-10 flex flex-col gap-6">
              <TaggedHeading
                tag={resolveHeadingTag(about.origin.titleTag, 'h2')}
                className="typography-h3 font-medium text-brand"
              >
                {about.origin.title}
              </TaggedHeading>
            <div className="flex-1 bg-[var(--color-beige-200)] flex flex-col gap-8 p-8 rounded-3xl justify-center items-center">
              <RenderContentBlocks
                blocks={about.origin.blocks}
                className="space-y-4 typography-body font-normal text-brand leading-[1.4]"
              />
            </div>
            <div className="flex-1">
              <AboutImage src={about.origin.image} alt={about.origin.imageAlt} />
            </div>
          </div>

          <div className="mb-10 flex flex-col gap-6">
              <TaggedHeading
                tag={resolveHeadingTag(about.farm.titleTag, 'h2')}
                className="typography-h3 font-medium text-brand"
              >
                {about.farm.title}
              </TaggedHeading>
              <div className="flex-1 bg-[var(--color-beige-200)] flex flex-col gap-4 p-8 rounded-3xl justify-center items-center">
                <RenderContentBlocks
                  blocks={about.farm.blocks}
                  className="space-y-4 typography-body font-normal text-brand leading-[1.4]"
                />
            </div>
            <div className="flex-1">
              <AboutImage src={about.farm.image} alt={about.farm.imageAlt} />
            </div>
          </div>

          <div className="mb-10 flex flex-col gap-6">
            <TaggedHeading
              tag={resolveHeadingTag(about.production.titleTag, 'h2')}
              className="typography-h3 font-medium text-brand"
            >
              {about.production.title}
            </TaggedHeading>
            <div className="flex-1 bg-[var(--color-beige-200)] flex flex-col gap-6 p-8 rounded-3xl justify-center items-center">
              <RenderContentBlocks
                blocks={about.production.blocks}
                className="space-y-4 typography-body font-normal text-brand leading-[1.4]"
              />
            </div>
            <div className="flex-1">
              <AboutImage src={about.production.image} alt={about.production.imageAlt} />
            </div>
          </div>

          <div className="flex flex-col gap-6">
              <TaggedHeading
                tag={resolveHeadingTag(about.why.titleTag, 'h2')}
                className="typography-h3 font-medium text-brand"
              >
                {about.why.title}
              </TaggedHeading>
              <div className="flex-1 bg-[var(--color-beige-200)] flex flex-col gap-6 p-8 rounded-3xl justify-center items-center">
                <RenderContentBlocks
                  blocks={about.why.blocks}
                  className="space-y-4 typography-body font-normal text-brand leading-[1.4]"
                />
              </div>
          </div>
        </div>
      </section>
    </div>
  )
}
