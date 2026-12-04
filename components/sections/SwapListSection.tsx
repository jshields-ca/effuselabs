import { SectionContainer } from '@/components/layout'
import { H2, Reveal, Text } from '@/components/ui'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export interface Swap {
  /** The kind of subscription a business rents today, in plain words. */
  instead: string
  /** The open-source project that replaces it. */
  own: string
  /** Its icon under public/icons/services/. */
  icon: string
  href: string
  /** What changes for the business, in one sentence. */
  benefit: string
}

export interface SwapListSectionProps {
  id?: string
  heading: string
  intro: string
  swaps: Swap[]
}

/*
 * "What's out there", answered as trades rather than a catalogue.
 *
 * The logo wall further down shows breadth; it can't show *benefit*. A small
 * business owner doesn't know what Paperless-ngx is, but does know what they
 * pay for every month. So each row starts from the thing they rent, crosses
 * to the thing they could own, and says in one sentence what changes. The
 * rented side is deliberately quieter — muted, smaller — and the owned side
 * carries the light, so the eye lands on the answer.
 *
 * Markup is a list of rows, each a small definition: "instead of" and "own"
 * are real text, not implied by layout or the arrow, so a screen reader hears
 * the same trade a sighted reader sees.
 */
export function SwapListSection({
  id = 'swaps',
  heading,
  intro,
  swaps,
}: SwapListSectionProps) {
  return (
    <SectionContainer id={id} background="deep" padding="xl">
      <Reveal>
        <div className="mx-auto mb-12 max-w-3xl">
          <H2 className="mb-4 text-effuse-parchment">{heading}</H2>
          <Text className="text-effuse-parchment">{intro}</Text>
        </div>

        <ul className="mx-auto max-w-5xl divide-y divide-surface-border border-y border-surface-border">
          {swaps.map(swap => (
            <li
              key={swap.own}
              className="grid gap-3 py-6 md:grid-cols-[1fr_auto_1.1fr_1.6fr] md:items-center md:gap-8"
            >
              <p className="text-body-sm text-effuse-parchment/70">
                <span className="block text-eyebrow uppercase">Instead of</span>
                {swap.instead}
              </p>
              <ArrowRight
                className="hidden h-5 w-5 text-effuse-teal md:block"
                aria-hidden="true"
              />
              <p className="flex items-center gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-effuse-light-grey p-1.5">
                  <Image
                    src={`/icons/services/${swap.icon}`}
                    alt=""
                    width={28}
                    height={28}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span>
                  <span className="block text-eyebrow uppercase text-effuse-teal">
                    Own
                  </span>
                  <a
                    href={swap.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-h4 font-semibold text-effuse-parchment underline decoration-effuse-teal/40 underline-offset-4 hover:decoration-effuse-teal"
                  >
                    {swap.own}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </span>
              </p>
              <Text className="text-effuse-parchment">{swap.benefit}</Text>
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionContainer>
  )
}

export default SwapListSection
