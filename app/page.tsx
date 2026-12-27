import { SectionContainer } from '@/components/layout'
import {
  ContactForm,
  FounderStatementSection,
  HeroSection,
  PhilosophySection,
} from '@/components/sections'
import { services } from '@/content/services'
import { localSwim } from '@/content/localswim'
import { contact, productSites, repos } from '@/content/site'
import {
  AccentBar,
  Button,
  Card,
  Eyebrow,
  Grid,
  GridItem,
  H2,
  H3,
  LuminousField,
  Reveal,
  Pour,
  Text,
} from '@/components/ui'
import { Check } from 'lucide-react'
import Image from 'next/image'
import { FirstLight } from '@/components/product/FirstLight'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Philosophy Section */}
      <PhilosophySection id="features" />

      {/*
        The ripple widens a little more at each boundary — see components/ui/Pour.
      */}
      <Pour openness={0.3} />

      {/* Founder Statement (dark) */}
      <FounderStatementSection
        signatureSrc="/brand/jeremy-signature.png"
        signatureAlt="Jeremy Shields's signature"
        signatureWidth={1385}
        signatureHeight={780}
      />

      <Pour openness={0.55} flip />

      {/* Products Section */}
      <SectionContainer id="products" background="raised" padding="lg">
        <Reveal>
          <div className="text-center mb-12">
            <AccentBar
              size="md"
              variant="lumina"
              position="center"
              className="mb-6"
            />
            <H2 className="mb-4 text-effuse-parchment">Our Products</H2>
            <Text className="text-effuse-parchment/70 max-w-2xl mx-auto text-lg leading-relaxed">
              Software built for one industry at a time — open source, yours to
              own, and run for you if you&apos;d rather not run it yourself.
            </Text>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {/* Lumina */}
            <Card
              id="lumina"
              variant="elevated"
              className="p-8 bg-surface-base bg-gradient-to-br from-lumina-gradient-start/10 to-lumina-gradient-end/10 border border-surface-border hover:border-lumina-gradient-start/40 transition-all duration-500 ease-out hover:shadow-gold-glow"
            >
              <div
                className="-mx-8 -mt-8 mb-6 h-1.5 rounded-t-lg bg-gradient-to-r from-lumina-gradient-start to-lumina-gradient-end"
                aria-hidden
              />
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <H3 className="mb-4 text-effuse-parchment">Lumina</H3>
                  <Text className="mb-6 text-effuse-parchment leading-relaxed font-normal">
                    Booking and front-desk software for salons and barbershops.
                    Lumina is open source and free to run yourself, with managed
                    hosting and support from us planned for salons that would
                    rather not. It&apos;s in pre-release, and built in the open.
                  </Text>
                  <ul className="space-y-2 mb-6">
                    {[
                      'Online booking that never double-books a chair',
                      'Front-desk calendar with check-in, rebook and move',
                      '“Today” for owners, “My day” for each stylist',
                      'Safe on a shared front-desk screen',
                      'Payments recorded with tax and tips, and the till counted at close',
                      'Bring your client list in, and take everything out if you leave',
                    ].map(item => (
                      <li key={item} className="flex items-center">
                        <Check
                          className="mr-2 h-4 w-4 flex-shrink-0 text-lumina-gold"
                          aria-hidden="true"
                          strokeWidth={2.5}
                        />
                        <Text className="text-sm text-effuse-parchment">
                          {item}
                        </Text>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Button
                      variant="primary"
                      href={productSites.lumina.home}
                      sameTab
                    >
                      See Lumina
                    </Button>
                    <Button variant="secondary" href="/products/lumina">
                      Why we&apos;re building it
                    </Button>
                  </div>
                </div>
                {/*
                  The real Lumina mark, replacing the generic Lightbulb icon
                  placeholder. Icon-only, not the full lockup with the baked-
                  in "LUMINA" wordmark — that wordmark is rendered in black,
                  which disappears on this site's dark canvas. Live text
                  below does that job instead: real text beats text baked
                  into an image, for the same reason a screen reader can read
                  one and not the other.
                */}
                <div className="flex flex-col items-center justify-center rounded-lg bg-surface-deep p-8 text-center">
                  <FirstLight size={112} className="text-effuse-parchment" />
                  <p className="mt-2 font-display text-h3 font-semibold text-effuse-parchment">
                    Lumina
                  </p>
                  <Text className="mt-2 text-effuse-parchment/70">
                    Pre-release · Open source · AGPL
                  </Text>
                </div>
              </div>
            </Card>

            {/*
              LocalSwim is a collaboration, so it sits below the product
              rather than beside it: smaller, in the firm's teal, and labelled
              as shared work. A plain article, not a Card, because Card's
              lift and pointer cursor suggest the whole block is clickable.
              Copy and its sources: content/localswim.ts.
            */}
            <article
              id="localswim"
              className="flex flex-col gap-6 rounded-lg border border-surface-border bg-surface-base p-8 sm:flex-row sm:items-start sm:gap-8"
            >
              <Image
                src="/brand/localswim-mark.svg"
                alt=""
                width={72}
                height={72}
                className="flex-shrink-0"
              />
              <div>
                <Eyebrow className="mb-2 text-effuse-teal">
                  Collaboration
                </Eyebrow>
                <H3 className="mb-4 text-effuse-parchment">{localSwim.name}</H3>
                <Text className="mb-4 max-w-3xl text-effuse-parchment">
                  {localSwim.summary}
                </Text>
                <Text className="mb-4 max-w-3xl text-effuse-parchment">
                  {localSwim.role}
                </Text>
                <Text className="mb-6 text-body-sm text-effuse-parchment/70">
                  {localSwim.status}
                </Text>
                <Button variant="secondary" size="sm" href={repos.localSwim}>
                  Follow LocalSwim on GitHub
                </Button>
              </div>
            </article>
          </div>
        </Reveal>
      </SectionContainer>

      {/*
        Services. This slot used to hold a single card for self-hosting —
        the firm's second line of business, which before that appeared
        nowhere but a hero eyebrow. With brand and web added there are two
        services; both cards read from content/services.ts, the same source
        as /services and the footer, so the three can't drift apart.
      */}
      <SectionContainer id="solutions" background="base" padding="lg">
        <Reveal>
          <div className="text-center mb-12">
            <H2 className="mb-4 text-effuse-parchment">
              Own Your Tools, Not Rent Them
            </H2>
            <Text className="text-effuse-parchment/70 max-w-2xl mx-auto text-lg leading-relaxed font-normal">
              Not every business needs software built from scratch. Sometimes
              the right fix is taking back control of the tools you already pay
              for, or a brand and website that finally work for everyone.
            </Text>
          </div>

          <Grid cols={2} gap="lg" className="max-w-5xl mx-auto">
            {services.map(service => (
              <GridItem key={service.href}>
                <Card
                  variant="elevated"
                  className="flex h-full flex-col p-8 bg-surface-raised border-surface-border"
                >
                  <div
                    className="-mx-8 -mt-8 mb-6 h-1.5 rounded-t-lg bg-gradient-to-r from-effuse-slate to-effuse-teal"
                    aria-hidden
                  />
                  <H3 className="mb-3 text-effuse-parchment text-xl font-semibold">
                    {service.name}
                  </H3>
                  <Text className="mb-6 text-effuse-parchment leading-relaxed">
                    {service.summary}
                  </Text>
                  <ul className="space-y-2 mb-8">
                    {service.points.map(point => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-1 h-4 w-4 flex-shrink-0 text-effuse-gold"
                          aria-hidden="true"
                          strokeWidth={2.5}
                        />
                        <Text
                          as="span"
                          className="text-sm text-effuse-parchment"
                        >
                          {point}
                        </Text>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="primary"
                    size="sm"
                    href={service.href}
                    className="mt-auto self-start"
                  >
                    See the details
                    <span className="sr-only">: {service.name}</span>
                  </Button>
                </Card>
              </GridItem>
            ))}
          </Grid>
        </Reveal>
      </SectionContainer>

      {/* Contact / CTA */}
      <SectionContainer
        id="contact"
        background="deep"
        padding="xl"
        className="relative isolate overflow-hidden"
      >
        <LuminousField intensity="section" />
        <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
          <AccentBar
            size="md"
            variant="effuse"
            position="center"
            className="mb-6"
          />
          <H2 className="mb-6 text-effuse-parchment">
            Let&apos;s talk about your business.
          </H2>
          <Text className="mx-auto mb-10 max-w-2xl text-body-lg text-effuse-parchment">
            Tell us what your business is wrestling with. Whether that is
            software we build for you, or open-source tools we set up, host and
            keep running, the first conversation is free and there is no script.
          </Text>

          {/*
            Submits to /api/contact (Resend, once RESEND_API_KEY is set) and
            falls back to a mailto: handoff if that isn't configured yet or
            the request fails — see lib/hooks/useContactSubmit.ts and
            app/api/contact/route.ts.
          */}
          <ContactForm />

          <Text className="mt-8 text-body-sm text-effuse-parchment/60">
            Prefer email directly? Reach us at{' '}
            <a
              href={`mailto:${contact.email}`}
              className="text-effuse-teal underline underline-offset-2"
            >
              {contact.email}
            </a>
            .
          </Text>
        </Reveal>
      </SectionContainer>
    </>
  )
}
