import { SectionContainer } from '@/components/layout'
import { FirstLight } from '@/components/product/FirstLight'
import { LuminaHorizon } from '@/components/product/LuminaHorizon'
import { FeatureBreakdownSection, FinalCTASection } from '@/components/sections'
import { AccentBar, Button, H1, H2, Reveal, Text } from '@/components/ui'
import {
  luminaAsOf,
  luminaFrontDesk,
  luminaNotYet,
  luminaPhases,
  luminaWorksToday,
} from '@/content/lumina'
import { repos } from '@/content/site'
import { shareCards } from '@/content/social'
import { emission } from '@/lib/design/tokens'
import { pageMetadata } from '@/lib/metadata'
import {
  CalendarClock,
  CalendarDays,
  Check,
  EyeOff,
  LayoutDashboard,
  Minus,
  Palette,
  PhoneCall,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata({
  title: 'Lumina — Effuse Labs',
  description:
    'Lumina is open-source booking, client and staff software for salons and barbershops, free to self-host. Pre-release, and being rebuilt in the open at Effuse Labs.',
  path: '/products/lumina',
})

/* One icon per front-desk feature, in content/lumina.ts order. */
const FRONT_DESK_ICONS: LucideIcon[] = [
  CalendarClock,
  PhoneCall,
  CalendarDays,
  LayoutDashboard,
  Palette,
  EyeOff,
]

/*
 * Lumina's page, rewritten against the product's own plan (content/lumina.ts
 * says where each line comes from). The structure follows what a salon owner
 * needs to know about software that isn't finished: what it is, what works,
 * what doesn't yet, where it's going, and what it will cost them to own.
 *
 * Lumina's colours here are its own, gold on ink with First Light, not the
 * gold → coral it wore before its rebuild. The page still sits inside the
 * Effuse Labs frame (slate canvas, parchment type); only the accents are
 * Lumina's.
 */
export default function LuminaProductPage() {
  return (
    <>
      <section
        id="product-hero"
        className="relative isolate overflow-hidden bg-surface-deep"
      >
        {/*
          The hero's one light source is Lumina's sun, low on the horizon at
          the right — a static radial wash, not an animation, so there is
          nothing to gate on reduced motion.
        */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `radial-gradient(900px 420px at 78% 92%, ${emission.luminaSun}, transparent 65%)`,
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 px-4 pb-20 pt-24 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8 lg:pt-32">
          <div>
            <p className="mb-6 flex items-center gap-3 text-eyebrow font-medium uppercase text-lumina-gold">
              <AccentBar size="sm" variant="lumina" />
              {shareCards.lumina.eyebrow}
            </p>
            <H1 className="mb-6 text-effuse-parchment">
              {shareCards.lumina.title}
            </H1>
            <Text className="mb-10 max-w-2xl text-body-lg text-effuse-parchment">
              Lumina is open-source software a salon can run for itself. It is
              free to self-host, and we plan to offer managed hosting and
              support for salons that would rather not run it themselves.
              It&apos;s pre-release and being rebuilt in the open, and this page
              says exactly where it stands.
            </Text>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button variant="primary" size="lg" href="/#contact">
                Talk to us about Lumina
              </Button>
              <Button variant="secondary" size="lg" href={repos.lumina}>
                Follow it on GitHub
              </Button>
            </div>
          </div>
          <div className="hidden justify-center text-effuse-parchment md:flex">
            <FirstLight size={280} label="Lumina" />
          </div>
        </div>
        {/* The mark's horizon, carried across the whole page width. */}
        <div
          aria-hidden="true"
          className="h-px bg-gradient-to-r from-transparent via-effuse-parchment/40 to-transparent"
        />
      </section>

      <SectionContainer id="today" background="base" padding="xl">
        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
            <div>
              <H2 className="mb-6 text-effuse-parchment">What works today</H2>
              <ul className="space-y-4">
                {luminaWorksToday.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-5 w-5 flex-shrink-0 text-lumina-gold"
                      aria-hidden="true"
                      strokeWidth={2.5}
                    />
                    <Text className="text-effuse-parchment">{item}</Text>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:border-l md:border-surface-border md:pl-12">
              <H2 className="mb-6 text-effuse-parchment">
                What isn&apos;t there yet
              </H2>
              <ul className="space-y-4">
                {luminaNotYet.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <Minus
                      className="mt-1 h-5 w-5 flex-shrink-0 text-effuse-parchment/70"
                      aria-hidden="true"
                      strokeWidth={2.5}
                    />
                    <Text className="text-effuse-parchment">{item}</Text>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </SectionContainer>

      <LuminaHorizon phases={luminaPhases} asOf={luminaAsOf.label} />

      <FeatureBreakdownSection
        id="front-desk"
        background="raised"
        heading="What we're building now: the front desk"
        subheading="The rebuild centres on the counter, where a salon's day actually happens. Client records, payments, deeper analytics and self-service rebooking are parked on purpose, and come back one at a time once the front desk is solid."
        items={luminaFrontDesk.map((feature, index) => ({
          ...feature,
          icon: FRONT_DESK_ICONS[index] ?? CalendarDays,
        }))}
        variant="grid"
      />

      <SectionContainer id="open-source" background="base" padding="xl">
        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <AccentBar size="md" variant="lumina" className="mb-6" />
              <H2 className="text-effuse-parchment">
                Free to run yourself. Ours to run for you, if you&apos;d rather.
              </H2>
            </div>
            <div className="space-y-6">
              <Text className="text-effuse-parchment">
                Lumina is licensed under the GNU AGPL. In practice: run it,
                change it and host it yourself, for free and for good. Your
                bookings and client records live in a database you control, and
                no price change can take them away.
              </Text>
              <Text className="text-effuse-parchment">
                The one condition is the point of the licence. Anyone who offers
                a modified Lumina to other people over the internet has to share
                their changes too. That keeps it open no matter who runs it,
                including us.
              </Text>
              <Text className="text-effuse-parchment">
                Most salons won&apos;t want to look after a server, and
                shouldn&apos;t have to. Managed hosting and support is how
                Effuse Labs plans to sustain Lumina, the same way we{' '}
                <Link
                  href="/services/self-hosting"
                  className="text-effuse-teal underline underline-offset-2"
                >
                  host and manage other open-source software
                </Link>{' '}
                for small businesses.
              </Text>
            </div>
          </div>
        </Reveal>
      </SectionContainer>

      <FinalCTASection
        heading="Run a salon or barbershop?"
        description="Tell us how your front desk works today and what gets in the way. It shapes what gets built next, and we'll let you know when Lumina is ready for real clients."
        primaryCta={{ label: 'Get in touch', href: '/#contact' }}
        secondaryCta={{
          label: 'Read the plan',
          href: `${repos.lumina}/blob/main/docs/PLAN.md`,
        }}
      />
    </>
  )
}
