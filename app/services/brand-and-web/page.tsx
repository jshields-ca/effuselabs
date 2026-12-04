import ProductPageTemplate from '@/components/product/ProductPageTemplate'
import {
  FeatureBreakdownSection,
  FinalCTASection,
  PullQuoteSection,
  ScenarioSection,
  TimelineSection,
} from '@/components/sections'
import { brandAndWebScenarios, brandAndWebService } from '@/content/services'
import { experience } from '@/content/experience'
import { brand } from '@/lib/design/tokens'
import { pageMetadata } from '@/lib/metadata'
import {
  Accessibility,
  ArrowRightLeft,
  Compass,
  Handshake,
  Hammer,
  LayoutTemplate,
  MessagesSquare,
  PenTool,
} from 'lucide-react'
import type { Metadata } from 'next'

/*
 * Brand development and website design/consultation — the second service.
 *
 * DRAFT COPY for Jeremy's review. The experience section is built only from
 * what he has already published about himself (content/experience.ts names
 * each source); the service descriptions are the business-meaning part and
 * are his call.
 *
 * The case this page has to make is unusual for a small studio: not a
 * portfolio of client logos, which it doesn't have, but twenty-six years of
 * continuous work on the web, most of it in public-sector and university
 * settings where accessibility is a legal duty rather than a nice-to-have.
 * So the timeline carries the page, and the site itself is offered as the
 * working sample — it is, and its accessibility claims are tested on every
 * change.
 */
export const metadata: Metadata = pageMetadata({
  title: 'Brand & web — Effuse Labs',
  description:
    'Brand development, website design and build, and accessibility-first consultation for small businesses, from someone who has been building for the web since 2000.',
  path: '/services/brand-and-web',
})

export default function BrandAndWebPage() {
  return (
    <ProductPageTemplate
      hero={{
        headline: brandAndWebService.headline,
        subheadline:
          'Brand development, website design and build, and honest advice about the site you already have. Accessible from the first sketch, and yours outright when it’s done.',
        primaryCtaLabel: 'Talk about your brand or site',
        primaryCtaHref: '/#contact',
        accentGradient: {
          from: brand.teal,
          to: brand.gold,
        },
      }}
    >
      <FeatureBreakdownSection
        id="what-we-do"
        background="raised"
        heading="What we do"
        subheading="Four kinds of work, taken on separately or together. Most small businesses need one of them done properly more than all of them done quickly."
        items={[
          {
            icon: PenTool,
            title: 'Brand development',
            description:
              'The name, mark, colours, type and voice that make a business recognisable, built as a system you can actually use, with readable colour pairs worked out up front rather than discovered later.',
          },
          {
            icon: LayoutTemplate,
            title: 'Website design and build',
            description:
              'Fast, accessible sites on modern tools, or on a content system your team already knows. You own the code, the domain and the content, with nothing to rent from us.',
          },
          {
            icon: Accessibility,
            title: 'Accessibility and site reviews',
            description:
              'A clear review of the site you have now: accessibility against WCAG AA, structure, speed and content, and a short list of what to fix first. Useful whether or not we build anything.',
          },
          {
            icon: ArrowRightLeft,
            title: 'Content moves and clean-ups',
            description:
              'Moving a site off an old system without losing pages, links or search standing, and reorganising content so people can find it. A large part of the work behind the timeline below.',
          },
        ]}
      />

      <ScenarioSection
        background="base"
        heading="For local businesses and the people they serve"
        intro="Most of this work is for small and local organizations: shops, clinics, trades, studios and non-profits, where the website is often the first thing a new customer sees and nobody on staff has time to look after it. For example:"
        scenarios={brandAndWebScenarios}
      />

      <TimelineSection
        eyebrow="Who you’d be working with"
        heading="On the web since 2000"
        intro="Effuse Labs is Jeremy Shields. He built his first client website while still in high school, and has worked on the web ever since: in open source, in project leadership, and in the public sector, where accessibility isn’t optional. The span is the point. He has watched every wave of web technology arrive and knows which ones lasted."
        milestones={experience}
      />

      <FeatureBreakdownSection
        id="how-it-runs"
        background="raised"
        heading="How a project runs"
        subheading="Small, plain and in the open. You see the work as it happens, not at a reveal at the end."
        items={[
          {
            icon: MessagesSquare,
            title: 'Listen',
            description:
              'A free first conversation about your business, your customers and what isn’t working. No script, and no pitch deck.',
          },
          {
            icon: Compass,
            title: 'Shape',
            description:
              'A written scope and quote for the piece that matters most, agreed before anything is designed or built.',
          },
          {
            icon: Hammer,
            title: 'Build',
            description:
              'Work you can see as it goes, checked against accessibility standards as it’s made rather than audited afterwards.',
          },
          {
            icon: Handshake,
            title: 'Hand over',
            description:
              'Files, code, logins and a short guide to looking after it. Everything is yours, including the option to never call us again.',
          },
        ]}
      />

      <PullQuoteSection
        background="base"
        quote="I’m obsessively curious about what I can build and how I can build it better."
        attribution="Jeremy Shields"
        source={{
          label: 'jeremyshields.ca',
          href: 'https://jeremyshields.ca',
        }}
      />

      <FinalCTASection
        id="final-cta"
        heading="This site is the sample"
        description="Every page of effuse.io is checked automatically against WCAG 2.2 AA each time it changes, down to the measured contrast of every line of text. Tell us about your brand or your site, and we’ll start from the same standard."
        primaryCta={{ label: 'Get in touch', href: '/#contact' }}
        secondaryCta={{
          label: 'Read our accessibility statement',
          href: '/accessibility',
        }}
      />
    </ProductPageTemplate>
  )
}
