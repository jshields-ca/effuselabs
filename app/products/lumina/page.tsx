import { SectionContainer } from '@/components/layout'
import { FirstLight } from '@/components/product/FirstLight'
import { EarlyAccessForm } from '@/components/sections'
import {
  AccentBar,
  Button,
  H1,
  H2,
  LuminousField,
  Reveal,
  Text,
} from '@/components/ui'
import { productSites, repos } from '@/content/site'
import { shareCards } from '@/content/social'
import { emission } from '@/lib/design/tokens'
import { pageMetadata } from '@/lib/metadata'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata({
  title: 'Lumina — Effuse Labs',
  description:
    'Lumina is booking and front-desk software for salons and barbershops: open source, free to run yourself, in pre-release, and built in the open at Effuse Labs.',
  path: '/products/lumina',
})

/*
 * What open source means for a salon, in its terms. Each line follows from
 * the AGPL as Lumina's README states it, not from a promise about pricing.
 */
const OPEN_SOURCE_BENEFITS = [
  {
    title: 'Your records stay yours',
    copy: 'Bookings and client details live in a database you control. When you run your own copy, no price change or cancelled plan can take them away.',
  },
  {
    title: 'It can’t be taken away',
    copy: 'Run it, change it and host it yourself, for free and for good. If a vendor disappears, the software doesn’t go with it.',
  },
  {
    title: 'It stays open',
    copy: 'Anyone who offers a modified Lumina to others over the internet has to share their changes too. That keeps it open no matter who runs it, including us.',
  },
]

/*
 * Effuse Labs' half of Lumina's story: who builds it and why, what open
 * source means for a salon, and how to ask for early access. What Lumina does
 * and where it stands is on uselumina.app and only there. This page used to
 * repeat both, and its copy of the status was behind within weeks.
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
              Lumina is open source, so a salon can run its own copy instead of
              renting someone else&apos;s. It&apos;s free to run yourself, and
              we plan to offer managed hosting and support for salons that would
              rather not. It&apos;s in active development, and built in the
              open.
            </Text>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                variant="primary"
                size="lg"
                href={productSites.lumina.home}
                sameTab
              >
                See Lumina
              </Button>
              <Button variant="secondary" size="lg" href="#early-access">
                Ask about early access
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

      {/*
        Why it exists, said once and plainly. This replaced a "what works
        today / what isn't there yet" ledger: accurate, but it went stale
        with every release, and the repository already keeps that detail
        current (Jeremy, 2026-12-04).
      */}
      <SectionContainer id="why" background="base" padding="xl">
        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <AccentBar size="md" variant="lumina" className="mb-6" />
              <H2 className="text-effuse-parchment">
                Why we&apos;re building it
              </H2>
            </div>
            <div className="space-y-6">
              <Text className="text-effuse-parchment">
                Salons and barbershops are the kind of business the software
                industry rents to. A monthly fee that only goes up, a client
                list that lives in someone else&apos;s system, and features
                designed for the biggest chains rather than a shop with four
                chairs.
              </Text>
              <Text className="text-effuse-parchment">
                Lumina is the other way round. One place for the front desk,
                built around how a salon actually runs its day. And a salon can
                run its own copy, keep its own data, and decide where both live.
                We test it against WCAG AA as we build, and what&apos;s left
                before launch is listed in the{' '}
                <a
                  href={`${repos.lumina}/blob/main/docs/PLAN.md`}
                  className="text-lumina-gold underline underline-offset-4"
                >
                  public plan
                </a>
                .
              </Text>
            </div>
          </div>
        </Reveal>
      </SectionContainer>

      <SectionContainer id="where-it-stands" background="raised" padding="sm">
        <Text className="mx-auto max-w-5xl text-body-lg text-effuse-parchment">
          Lumina is in pre-release, and not ready for a salon&apos;s real
          clients yet.{' '}
          <a
            href={productSites.lumina.status}
            className="text-lumina-gold underline underline-offset-4"
          >
            See what works and what&apos;s next
          </a>
          .
        </Text>
      </SectionContainer>

      <SectionContainer id="open-source" background="base" padding="xl">
        <Reveal>
          <div className="mx-auto mb-12 max-w-3xl">
            <AccentBar size="md" variant="lumina" className="mb-6" />
            <H2 className="mb-6 text-effuse-parchment">
              Free to run yourself. Ours to run for you, if you&apos;d rather.
            </H2>
            <Text className="text-effuse-parchment">
              Lumina is open source under the GNU AGPL. That isn&apos;t a
              technicality. It changes what a salon can count on:
            </Text>
          </div>
          <ul className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
            {OPEN_SOURCE_BENEFITS.map(benefit => (
              <li key={benefit.title}>
                <h3 className="mb-3 font-display text-h4 font-semibold text-lumina-gold">
                  {benefit.title}
                </h3>
                <Text className="text-effuse-parchment">{benefit.copy}</Text>
              </li>
            ))}
          </ul>
          <Text className="mx-auto mt-12 max-w-3xl text-effuse-parchment">
            Most salons won&apos;t want to look after a server, and
            shouldn&apos;t have to. Managed hosting and support is how Effuse
            Labs plans to sustain Lumina, the same way we{' '}
            <Link
              href="/services/self-hosting"
              className="text-effuse-teal underline underline-offset-2"
            >
              host and manage other open-source software
            </Link>{' '}
            for small businesses.
          </Text>
          <div className="mx-auto mt-10 max-w-3xl">
            <Button variant="secondary" href={repos.lumina}>
              Follow it on GitHub
            </Button>
          </div>
        </Reveal>
      </SectionContainer>

      <SectionContainer
        id="early-access"
        background="deep"
        padding="xl"
        className="relative isolate overflow-hidden"
      >
        <LuminousField intensity="section" />
        <Reveal className="relative z-10">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <AccentBar size="md" variant="lumina" className="mb-6" />
              <H2 className="mb-6 text-effuse-parchment">
                Interested in early access?
              </H2>
              <Text className="text-effuse-parchment">
                Tell us about your salon or barbershop and how your front desk
                works today. Questions are welcome too.
              </Text>
            </div>
            <EarlyAccessForm />
          </div>
        </Reveal>
      </SectionContainer>
    </>
  )
}
