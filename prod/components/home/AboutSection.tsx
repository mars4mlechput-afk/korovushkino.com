'use client'

import Image from 'next/image'
import { useHomeContent } from '@/hooks/useHomeContent'
import { TaggedHeading } from '@/components/ui/RenderTaggedContent'
import { resolveHeadingTag } from '@/lib/contentBlocks'

export default function AboutSection() {
  const { content } = useHomeContent()
  const { about } = content
  const [block1, block2, block3, block4] = about.blocks

  return (
    <section>
      <div className="container mb-[64px]">
        <TaggedHeading
          tag={resolveHeadingTag(about.sectionTitleTag, 'h2')}
          className="typography-h3 text-brand mb-[24px]"
        >
          {about.sectionTitle}
        </TaggedHeading>

        <div className="flex flex-col gap-[32px] lg:gap-[64px]">
          <div className="flex flex-col md:flex-row gap-[32px] lg:gap-[64px]">
            {block1 ? (
              <div className="flex flex-col flex-1">
                <TaggedHeading
                  tag={resolveHeadingTag(block1.titleTag, 'h3')}
                  className="typography-body-large text-brand mb-[8px]"
                >
                  {block1.title}
                </TaggedHeading>
                <TaggedHeading
                  tag={resolveHeadingTag(block1.textTag, 'p')}
                  className="typography-body text-brand opacity-75"
                >
                  {block1.text}
                </TaggedHeading>
              </div>
            ) : null}

            <div className="flex-1 relative min-h-[220px] w-full overflow-hidden rounded-xl">
              <Image
                src={about.row1RightImage}
                alt={about.row1RightImageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                priority={false}
              />
            </div>
          </div>

          <div className="flex flex-col-reverse md:flex-row gap-[32px] lg:gap-[64px]">
            <div className="flex-1 relative min-h-[260px] w-full overflow-hidden rounded-xl">
              <Image
                src={about.row2LeftImage}
                alt={about.row2LeftImageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            {block2 ? (
              <div className="flex flex-col flex-1">
                <TaggedHeading
                  tag={resolveHeadingTag(block2.titleTag, 'h3')}
                  className="typography-body-large text-brand mb-[8px]"
                >
                  {block2.title}
                </TaggedHeading>
                <TaggedHeading
                  tag={resolveHeadingTag(block2.textTag, 'p')}
                  className="typography-body text-brand opacity-75"
                >
                  {block2.text}
                </TaggedHeading>
              </div>
            ) : null}
          </div>
          
          <div className="flex flex-col md:flex-row gap-[32px] lg:gap-[64px]">
            {block3 ? (
              <div className="flex-1">
                <TaggedHeading
                  tag={resolveHeadingTag(block3.titleTag, 'h3')}
                  className="typography-body-large text-brand mb-[8px]"
                >
                  {block3.title}
                </TaggedHeading>
                <TaggedHeading
                  tag={resolveHeadingTag(block3.textTag, 'p')}
                  className="typography-body text-brand opacity-75"
                >
                  {block3.text}
                </TaggedHeading>
              </div>
            ) : null}

            {block4 ? (
              <div className="flex-1">
                <TaggedHeading
                  tag={resolveHeadingTag(block4.titleTag, 'h3')}
                  className="typography-body-large text-brand mb-[8px]"
                >
                  {block4.title}
                </TaggedHeading>
                <TaggedHeading
                  tag={resolveHeadingTag(block4.textTag, 'p')}
                  className="typography-body text-brand opacity-75"
                >
                  {block4.text}
                </TaggedHeading>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
