'use client'

import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import AboutSection from '@/components/home/AboutSection'
import ReviewsSection from '@/components/home/ReviewsSection'
import { TaggedHeading } from '@/components/ui/RenderTaggedContent'
import Highlight from '@/components/ui/Highlight'
import { HIGHLIGHT_LAYOUT } from '@/lib/homeContent'
import { useHomeContent } from '@/hooks/useHomeContent'
import { resolveHeadingTag } from '@/lib/contentBlocks'

export default function HomePageContent() {
  const { content } = useHomeContent()
  const { hero, benefits, highlights } = content

  return (
    <div className="min-h-screen">
      <section
        className="relative bg-cover bg-center bg-no-repeat pb-8 pt-8 sm:pb-20 sm:pt-10 h-[85vh] flex items-end rounded-b-2xl overflow-clip lg:[background-position-y:25%]"
        style={{ backgroundImage: `url('${hero.backgroundImage}')`}}
        aria-label={hero.backgroundImageAlt}
      >
        <div 
        className='absolute top-0 w-full h-full'
        style={{ background: `linear-gradient(35deg, rgba(0, 0, 0, 0.75) 14.13%, rgba(0, 0, 0, 0.00) 56.38%)`}}></div>
        <div className="container relative z-10">
          <div className="max-w-[402px]">
            <div className='text-[--color-beige-300] uppercase font-bold text-sm mb-2'>Просто и выгодно</div>
            <TaggedHeading
              tag={resolveHeadingTag(hero.titleTag, 'h1')}
              className="mb-5 text-[52px] md:text-[64px] font-medium leading-[0.9] text-white tracking-[-0.03rem]"
            >
              {hero.title}
            </TaggedHeading>
            <div className="mb-6 flex flex-col gap-4">
              <TaggedHeading
                tag={resolveHeadingTag(hero.paragraph1Tag, 'p')}
                className="typography-body font-normal leading-[1.45] text-[#FFFFFF] sm:text-lg lg:text-[20px]"
              >
                {hero.paragraph1}
              </TaggedHeading>
            </div>
            <div className="flex">
              <Button variant="primary" size='lg' href={hero.buttonHref}>{hero.buttonText}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-0 py-8 sm:py-10">
        <div className="container">
          <ul className="flex flex-wrap items-start content-start gap-x-3 gap-y-4">
            {benefits.map((item) => (
              <li
                key={item.text}
                className="flex flex-1 items-center min-w-[150px] gap-[12px] rounded-[12px] bg-[var(--color-beige-200)] p-[12px] lg:p-[24px] self-stretch"
              >
                <div className="flex shrink-0 items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.iconAlt}
                    width={32}
                    height={32}
                    sizes="32px"  
                    className="h-auto w-[32px] object-contain"
                  />
                </div>
                <TaggedHeading
                  tag={resolveHeadingTag(item.textTag, 'p')}
                  className="min-w-0 typography-body text-brand md:whitespace-pre-line"
                >
                  <Highlight text={item.text} />
                </TaggedHeading>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background py-8 sm:py-10">
        <div className="container">
          <TaggedHeading
            tag="h3"
            className="typography-h3 text-brand"
            >
              Категории продукции
            </TaggedHeading>
          <ul className="grid w-full grid-cols-[repeat(auto-fit,minmax(150px,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3 mt-[24px]">
            {highlights.map((item) => {
              const layout = HIGHLIGHT_LAYOUT[item.id] ?? {
                lgClass: '',
                tileSize: 'small' as const,
              }
              return (
                <li key={item.id}>
                  <Link
                    href={`/catalog?category=${item.id}`}
                    className="group"
                    aria-label={`${item.title} — перейти в каталог`}
                  >
                    <article
                      className={`relative aspect-square flex pt-[16px] flex-col-reverse overflow-hidden rounded-[12px] border border-[var(--color-beige-300)] bg-[var(--color-beige-200)] ${
                        layout.tileSize === 'large' ? 'aspect-square' : ''
                      }`}
                    >
                      {item.backgroundImage ? (
                        <div className="pointer-events-none relative w-full h-full" aria-hidden>
                          <Image
                            src={item.backgroundImage}
                            alt={item.backgroundImageAlt}
                            className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                            fill
                          />
                        </div>
                      ) : null}
                      <TaggedHeading
                        tag={resolveHeadingTag(item.titleTag, 'h3')}
                        className="relative z-10 w-full h-[40px] self-start text-center typography-body-large text-brand group-hover:text-primary px-[16px]"
                      >
                        {item.title}
                      </TaggedHeading>
                    </article>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <ReviewsSection />
      <AboutSection />
    </div>
  )
}
