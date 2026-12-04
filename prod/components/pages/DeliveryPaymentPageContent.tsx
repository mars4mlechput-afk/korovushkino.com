'use client'

import Link from 'next/link'
import { usePagesContent } from '@/hooks/usePagesContent'
import ContentImage from '@/components/ui/ContentImage'
import DeliveryTariffs from '@/components/delivery/DeliveryTariffs'
import { TaggedHeading } from '@/components/ui/RenderTaggedContent'
import { resolveHeadingTag } from '@/lib/contentBlocks'

export default function DeliveryPaymentPageContent() {
  const { content } = usePagesContent()
  const { deliveryPayment } = content
  const enabledMethods = deliveryPayment.paymentMethods.filter((method) => method.enabled)

  return (
    <div className="bg-[#fdfbf6] pt-16">
      <section className="pb-10 sm:pb-12 lg:pb-14">
        <div className="container max-w-[680px]">
          <TaggedHeading
            tag={resolveHeadingTag(deliveryPayment.pageTitleTag, 'h1')}
            className="typography-h2 font-medium text-brand"
          >
            {deliveryPayment.pageTitle}
          </TaggedHeading>

          <div className="mt-6 flex flex-col sm:flex-row gap-6 lg:mt-8">
            <div className="flex flex-col gap-3 sm:gap-4 flex-1">
              {deliveryPayment.facts.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center gap-2 typography-body font-normal text-brand"
                >
                  <span>{item.label}</span>
                  {item.value ? (
                    <span className="rounded-full bg-[var(--color-beige-300)] px-2.5 py-1 typography-body font-medium text-brand">
                      {item.value}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-[#D0D9C8] bg-[#E6F2E2] flex-1">
              <div className="relative aspect-[4/3] w-full">
                <ContentImage
                  src={deliveryPayment.sideImage}
                  alt={deliveryPayment.sideImageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <TaggedHeading
              tag={resolveHeadingTag(deliveryPayment.calculatorTitleTag, 'h2')}
              className="typography-h3 font-medium text-brand"
            >
              {deliveryPayment.calculatorTitle}
            </TaggedHeading>
            <TaggedHeading
              tag={resolveHeadingTag(deliveryPayment.calculatorTextTag, 'p')}
              className="mt-3 max-w-3xl typography-body font-normal text-brand leading-relaxed"
            >
              {deliveryPayment.calculatorText}
            </TaggedHeading>
            <div className="mt-6">
              <DeliveryTariffs />
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <TaggedHeading
              tag={resolveHeadingTag(deliveryPayment.paymentTitleTag, 'h2')}
              className="typography-h3 font-medium text-brand"
            >
              {deliveryPayment.paymentTitle}
            </TaggedHeading>

            {enabledMethods.length === 0 ? (
              <p className="mt-4 typography-body font-normal text-brand">Способы оплаты временно недоступны.</p>
            ) : (
              <div className="mt-4">
                {enabledMethods.map((method) => (
                  <div
                    key={method.id}
                    className="mb-4 flex h-[48px] px-4 items-center justify-center rounded-lg bg-primary text-white typography-body-large font-medium"
                  >
                    {method.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
