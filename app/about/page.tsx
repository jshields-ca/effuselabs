import { SectionContainer } from '@/components/layout'
import {
  AccentBar,
  Button,
  Eyebrow,
  H1,
  H2,
  H3,
  Reveal,
  Text,
} from '@/components/ui'
import { principles, proofs } from '@/content/about'
import { brandAndWebService, selfHostingService } from '@/content/services'
import { repos } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'
import type { Metadata } from 'next'
import Link from 'next/link'

/*
 * About is about the firm: what it believes, and how a visitor can check.
 *
 * It used to be four sections that mostly repeated the homepage and the
 * service pages (what we do, the founder, a grid of client commitments).
 * Jeremy asked for it to centre on Effuse Labs' ethos instead: open source,
 * tools for everyone, small business, accessibility, learning, and
 * AI-assisted development. The copy was drafted and reviewed with him
 * before it was built (2026-12-04); see content/about.ts for the corrections
 * that review made, and docs/VOICE.md for the voice.
 *
 * The commitments grid is gone, not lost: "you own it outright" and
 * "accessible by default" are principles here now, and "self-hosted, not
 * self-managed" is what the self-hosting page leads with.
 */
export const metadata: Metadata = pageMetadata({
  title: 'About — Effuse Labs',
  description:
    'Effuse Labs is a small software firm in Winnipeg building open-source, accessible software for small businesses, and setting up and looking after the open-source tools they would rather own than rent.',
  path: '/about',
})

const linkClass =
  'text-effuse-teal underline underline-offset-2 hover:text-effuse-parchment focus-visible:text-effuse-parchment'

export default function AboutPage() {
  return (
    <>
      <SectionContainer id="about-hero" background="deep" padding="xl">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <AccentBar size="md" variant="effuse" className="mb-6" />
            <H1 className="mb-6 text-effuse-parchment">About Effuse Labs</H1>
            <div className="space-y-6">
              <Text className="text-body-lg text-effuse-parchment">
                Effuse Labs is a small software firm in Winnipeg. We build
                software for small businesses, and we set up and look after
                open-source tools for businesses that would rather own their
                software than rent it.
              </Text>
              <Text className="text-effuse-parchment/80">
                The name comes from the Latin <em>effundere</em>, to pour out,
                and from Effuse, a web-standards forum Jeremy started in 2004.
                It&apos;s still the idea: build things properly, then share
                them.
              </Text>
            </div>
          </div>
        </Reveal>
      </SectionContainer>

      <SectionContainer id="about-beliefs" background="base" padding="xl">
        <Reveal>
          <div className="mx-auto mb-12 max-w-3xl">
            <Eyebrow className="mb-3 text-effuse-teal">What we believe</Eyebrow>
            <H2 className="mb-6 text-effuse-parchment">
              Good software shouldn&apos;t be a privilege
            </H2>
            <Text className="text-effuse-parchment">
              Six things we hold to, whether we&apos;re building our own product
              or setting up someone else&apos;s.
            </Text>
          </div>
          {/*
            No icons, on purpose: the generic section icons are being
            replaced by a custom set (issue #84), and these principles read
            better as type than as a feature grid. The short gold rule is
            the spark of the mark, one per principle.
          */}
          <ul className="mx-auto grid max-w-5xl gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(principle => (
              <li key={principle.title}>
                <span
                  className="mb-4 block h-0.5 w-8 rounded-full bg-effuse-gold"
                  aria-hidden="true"
                />
                <H3 className="mb-3 text-effuse-parchment">
                  {principle.title}
                </H3>
                <Text className="text-effuse-parchment/80">
                  {principle.copy}
                </Text>
              </li>
            ))}
          </ul>
        </Reveal>
      </SectionContainer>

      <SectionContainer id="about-how-we-build" background="deep" padding="xl">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <Eyebrow className="mb-3 text-effuse-teal">How we build</Eyebrow>
            <H2 className="mb-8 text-effuse-parchment">
              You can check our work
            </H2>
            <ul className="space-y-6">
              <li>
                <Text className="text-effuse-parchment">
                  <strong className="text-effuse-parchment">
                    In the open.
                  </strong>{' '}
                  <a href={repos.lumina} className={linkClass}>
                    Lumina
                  </a>{' '}
                  is developed in public on GitHub, under the{' '}
                  <a href={repos.org} className={linkClass}>
                    Effuse Labs organization
                  </a>
                  . You can read the code, the plans, and the history of every
                  change.
                </Text>
              </li>
              {proofs.map(proof => (
                <li key={proof.title}>
                  <Text className="text-effuse-parchment">
                    <strong className="text-effuse-parchment">
                      {proof.title}
                    </strong>{' '}
                    {proof.copy}
                  </Text>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </SectionContainer>

      <SectionContainer id="about-what-we-do" background="base" padding="xl">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <Eyebrow className="mb-3 text-effuse-teal">What we do</Eyebrow>
            <H2 className="mb-8 text-effuse-parchment">
              Three kinds of work, one standard
            </H2>
            <ul className="space-y-6">
              <li>
                <Text className="text-effuse-parchment">
                  <Link href="/products/lumina" className={linkClass}>
                    <strong>Lumina</strong>
                  </Link>
                  : open-source booking, client and staff software for salons
                  and barbershops, being built in the open. Free to run
                  yourself.
                </Text>
              </li>
              <li>
                <Text className="text-effuse-parchment">
                  <Link href={selfHostingService.href} className={linkClass}>
                    <strong>{selfHostingService.name}</strong>
                  </Link>
                  : we replace the subscriptions you rent with open-source tools
                  you own, then keep them running.
                </Text>
              </li>
              <li>
                <Text className="text-effuse-parchment">
                  <Link href={brandAndWebService.href} className={linkClass}>
                    <strong>{brandAndWebService.name}</strong>
                  </Link>
                  : brands and websites built to work for everyone who visits.
                </Text>
              </li>
            </ul>
          </div>
        </Reveal>
      </SectionContainer>

      <SectionContainer id="about-founder" background="deep" padding="xl">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <Eyebrow className="mb-3 text-effuse-teal">
              Who&apos;s behind it
            </Eyebrow>
            <H2 className="mb-6 text-effuse-parchment">
              Founded by someone who&apos;s lived the problem
            </H2>
            <Text className="mb-6 text-effuse-parchment">
              Effuse Labs is Jeremy Shields. He has built for the web since
              2000, contributed to open source since b2 was becoming WordPress,
              and works today as a Web Coordinator in the public sector, where
              accessibility isn&apos;t optional. He is also a federally
              recognized person with a disability, and spent years working
              around software that wasn&apos;t built with him in mind. Effuse
              Labs is what he built instead.
            </Text>
            <Text className="text-effuse-parchment">
              <Link
                href={`${brandAndWebService.href}#experience`}
                className={linkClass}
              >
                Jeremy&apos;s full timeline
              </Link>
            </Text>
          </div>
        </Reveal>
      </SectionContainer>

      <SectionContainer
        id="about-contact"
        background="gradient"
        padding="xl"
        className="text-center"
      >
        <Reveal>
          <div className="mx-auto max-w-2xl">
            <H2 className="mb-4 text-effuse-parchment">
              Want to talk about your business?
            </H2>
            <Text className="mb-8 text-effuse-parchment/80">
              Tell us what&apos;s slowing you down. The first conversation is
              free, and if what you need is something we don&apos;t do,
              we&apos;ll say so and point you to someone who does.
            </Text>
            <Button variant="primary" size="lg" href="/#contact">
              Get in touch
            </Button>
          </div>
        </Reveal>
      </SectionContainer>
    </>
  )
}
