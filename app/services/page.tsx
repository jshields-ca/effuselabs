import { SectionContainer } from '@/components/layout'
import { FinalCTASection } from '@/components/sections'
import {
  AccentBar,
  Button,
  H1,
  H2,
  LuminousField,
  Reveal,
  Text,
} from '@/components/ui'
import { services } from '@/content/services'
import { shareCards } from '@/content/social'
import { pageMetadata } from '@/lib/metadata'
import { Check, PenTool, Server } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

/*
 * The services hub. /services used to be the self-hosting page outright; with
 * a second service (brand and web) it becomes the fork in the road, and each
 * service keeps a page of its own with room to explain itself.
 *
 * The two services are laid out as lanes side by side rather than as cards
 * in a grid: they are the only two, they're peers, and the thing a visitor
 * is doing here is choosing between them. What joins them is said once, above
 * both — the common thread is ownership, which is also the firm's.
 *
 * DRAFT COPY for Jeremy's review (service descriptions carry business
 * meaning).
 */
export const metadata: Metadata = pageMetadata({
  title: 'Services — Effuse Labs',
  description:
    'Self-hosted open-source software we set up and run for you, and brand and website work built to accessibility standards. Either way, you own the result.',
  path: '/services',
})

const ICONS: Record<string, LucideIcon> = {
  '/services/self-hosting': Server,
  '/services/brand-and-web': PenTool,
}

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-surface-deep">
        <LuminousField intensity="section" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-32">
          <div className="max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-eyebrow font-medium uppercase text-effuse-teal">
              <AccentBar size="sm" variant="effuse" />
              {shareCards.services.eyebrow}
            </p>
            <H1 className="mb-6 text-effuse-parchment">
              {shareCards.services.title}
            </H1>
            <Text className="max-w-2xl text-body-lg text-effuse-parchment">
              For small and local businesses that would rather own their tools
              than rent them. Two kinds of work, one rule: when we&apos;re done,
              it&apos;s yours. Your software, your data, your brand and your
              website, with no lock-in, including to us.
            </Text>
          </div>
        </div>
      </section>

      <SectionContainer id="service-lanes" background="base" padding="xl">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-xl border border-surface-border bg-surface-border md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = ICONS[service.href] ?? Server
            return (
              <Reveal
                key={service.href}
                order={index}
                className="flex flex-col bg-surface-base p-8 lg:p-12"
              >
                <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-effuse-teal/10 text-effuse-teal ring-1 ring-effuse-teal/25">
                  <Icon
                    className="h-6 w-6"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                </span>
                <H2 className="mb-2 text-h3 text-effuse-parchment">
                  <Link
                    href={service.href}
                    className="hover:text-effuse-teal focus-visible:text-effuse-teal"
                  >
                    {service.name}
                  </Link>
                </H2>
                <p className="mb-6 font-display text-h4 font-medium text-effuse-teal">
                  {service.headline}
                </p>
                <Text className="mb-6 text-effuse-parchment">
                  {service.summary}
                </Text>
                <ul className="mb-10 space-y-3">
                  {service.points.map(point => (
                    <li key={point} className="flex items-start gap-3">
                      <Check
                        className="mt-1 h-4 w-4 flex-shrink-0 text-effuse-gold"
                        aria-hidden="true"
                        strokeWidth={2.5}
                      />
                      <Text as="span" className="text-effuse-parchment">
                        {point}
                      </Text>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="secondary"
                  href={service.href}
                  className="mt-auto self-start"
                >
                  See the details
                  <span className="sr-only">: {service.name}</span>
                </Button>
              </Reveal>
            )
          })}
        </div>

        <Text className="mx-auto mt-12 max-w-2xl text-center text-effuse-parchment/80">
          Run a salon or barbershop? We&apos;re also building{' '}
          <Link
            href="/products/lumina"
            className="text-effuse-teal underline underline-offset-2"
          >
            Lumina
          </Link>
          , open-source software for exactly that.
        </Text>
      </SectionContainer>

      <FinalCTASection
        heading="Not sure which you need?"
        description="Most conversations start with one problem: a bill that keeps rising, a site that doesn't work for everyone, or a brand that doesn't say what you do. Tell us what it is. The first conversation is free, with no obligation."
        primaryCta={{ label: 'Get in touch', href: '/#contact' }}
      />
    </>
  )
}
