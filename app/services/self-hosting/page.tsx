import { SectionContainer } from '@/components/layout'
import ProductPageTemplate from '@/components/product/ProductPageTemplate'
import { Text } from '@/components/ui'
import { brand } from '@/lib/design/tokens'
import {
  FeatureBreakdownSection,
  FinalCTASection,
  PainSolutionSection,
  PullQuoteSection,
  ScenarioSection,
  SwapListSection,
  ToolShowcaseSection,
} from '@/components/sections'
import type { ShowcaseTool, Swap } from '@/components/sections'
import { selfHostingScenarios, selfHostingService } from '@/content/services'
import { pageMetadata } from '@/lib/metadata'
import {
  Activity,
  ArrowRightLeft,
  Cloud,
  DatabaseBackup,
  FileText,
  KeyRound,
  LifeBuoy,
  Search,
  Server,
  ServerCog,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

/*
 * Draft copy throughout, for Jeremy's review: service descriptions carry
 * business meaning. This was /services until the services area grew a second
 * service (brand and web); /services is now the hub for both, and this page
 * carries the self-hosting offer in more depth than it did — concrete trades
 * a business would recognise, and what "managed" actually covers.
 */
export const metadata: Metadata = pageMetadata({
  title: 'Self-hosting & open-source support — Effuse Labs',
  description:
    'We set up, host and manage open-source alternatives to the subscription software your business depends on — you own it, we keep it running.',
  path: '/services/self-hosting',
})

/*
 * Each row names the *kind* of subscription it replaces rather than a rival
 * product, so the page says what changes without making claims about anyone
 * else's pricing. Every project here is in SHOWCASE_TOOLS below and has its
 * icon committed already.
 */
const SWAPS: Swap[] = [
  {
    instead: 'Cloud drive storage, billed per person',
    own: 'Nextcloud',
    icon: 'nextcloud.svg',
    href: 'https://nextcloud.com',
    benefit:
      'Files, shared folders, calendars and contacts on your own server. Add staff without adding a storage plan.',
  },
  {
    instead: 'A team password manager subscription',
    own: 'Vaultwarden',
    icon: 'vaultwarden.svg',
    href: 'https://github.com/dani-garcia/vaultwarden',
    benefit:
      'Shared logins for the whole team, using the familiar Bitwarden apps, with the vault on infrastructure you control.',
  },
  {
    instead: 'Paper files and a scanner nobody can search',
    own: 'Paperless-ngx',
    icon: 'paperless-ngx.svg',
    href: 'https://docs.paperless-ngx.com',
    benefit:
      'Scan a receipt or contract once and find it again in seconds: every page is read, tagged and searchable.',
  },
  {
    instead: 'An e-signature service, paid per seat',
    own: 'Documenso',
    icon: 'documenso.svg',
    href: 'https://documenso.com',
    benefit:
      'Send contracts and forms for signature from your own domain, with the signed copies kept on your own server.',
  },
  {
    instead: 'An appointment-booking subscription',
    own: 'Cal.com',
    icon: 'cal-com.svg',
    href: 'https://cal.com',
    benefit:
      'Booking pages for your team that check real availability, under your name rather than someone else’s.',
  },
  {
    instead: 'Invoicing tied to an accounting plan',
    own: 'Invoice Ninja',
    icon: 'invoice-ninja.svg',
    href: 'https://invoiceninja.com',
    benefit:
      'Quotes, invoices, recurring billing and online payments, with your client list staying yours.',
  },
  {
    instead: 'A shared inbox or helpdesk, priced per agent',
    own: 'Zammad',
    icon: 'zammad.svg',
    href: 'https://zammad.org',
    benefit:
      'Every customer email, form and message as a ticket the team can see, assign and close.',
  },
  {
    instead: 'Website analytics that track visitors for advertisers',
    own: 'Umami',
    icon: 'umami.svg',
    href: 'https://umami.is',
    benefit:
      'See which pages people visit and where they came from, without cookies or handing visitor data to an ad network. This site uses it.',
  },
  {
    instead: 'PDF software licensed per computer',
    own: 'Stirling PDF',
    icon: 'stirling-pdf.svg',
    href: 'https://www.stirlingpdf.com',
    benefit:
      'Merge, split, compress, convert and read text from PDFs in a browser, without uploading documents to a stranger’s website.',
  },
]

/*
 * A deliberately wide sample, not an exhaustive one — see
 * ToolShowcaseSection's own comment for why breadth is the point. Icons
 * live in public/icons/services/, fetched once from the dashboard-icons
 * project rather than pulled from a third-party CDN at request time.
 */
const SHOWCASE_TOOLS: ShowcaseTool[] = [
  {
    name: 'Paperless-ngx',
    category: 'Document archiving',
    href: 'https://docs.paperless-ngx.com',
    icon: 'paperless-ngx.svg',
  },
  {
    name: 'Stirling PDF',
    category: 'PDF tools',
    href: 'https://www.stirlingpdf.com',
    icon: 'stirling-pdf.svg',
  },
  {
    name: 'Vaultwarden',
    category: 'Password management',
    href: 'https://github.com/dani-garcia/vaultwarden',
    icon: 'vaultwarden.svg',
  },
  {
    name: 'Outline',
    category: 'Wiki & knowledge base',
    href: 'https://www.getoutline.com',
    icon: 'outline.svg',
  },
  {
    name: 'AFFiNE',
    category: 'Notes & knowledge',
    href: 'https://affine.pro',
    icon: 'affine.svg',
  },
  {
    name: 'Plane',
    category: 'Project management',
    href: 'https://plane.so',
    icon: 'plane.svg',
  },
  {
    name: 'OpenProject',
    category: 'Project management',
    href: 'https://www.openproject.org',
    icon: 'openproject.svg',
  },
  {
    name: 'Odoo',
    category: 'ERP & business apps',
    href: 'https://www.odoo.com',
    icon: 'odoo.svg',
  },
  {
    name: 'Rocket.Chat',
    category: 'Team communication',
    href: 'https://www.rocket.chat',
    icon: 'rocket-chat.svg',
  },
  {
    name: 'Umami',
    category: 'Privacy-first analytics',
    href: 'https://umami.is',
    icon: 'umami.svg',
  },
  {
    name: 'Postiz',
    category: 'Social media scheduling',
    href: 'https://postiz.com',
    icon: 'postiz.svg',
  },
  {
    name: 'Nextcloud',
    category: 'Cloud storage & files',
    href: 'https://nextcloud.com',
    icon: 'nextcloud.svg',
  },
  {
    name: 'Formbricks',
    category: 'Surveys & feedback',
    href: 'https://formbricks.com',
    icon: 'formbricks.svg',
  },
  {
    name: 'Akaunting',
    category: 'Accounting & invoicing',
    href: 'https://akaunting.com',
    icon: 'akaunting.svg',
  },
  {
    name: 'Invoice Ninja',
    category: 'Invoicing & payments',
    href: 'https://invoiceninja.com',
    icon: 'invoice-ninja.svg',
  },
  {
    name: 'Zammad',
    category: 'Helpdesk & ticketing',
    href: 'https://zammad.org',
    icon: 'zammad.svg',
  },
  {
    name: 'Documenso',
    category: 'E-signatures',
    href: 'https://documenso.com',
    icon: 'documenso.svg',
  },
  {
    name: 'Cal.com',
    category: 'Appointment scheduling',
    href: 'https://cal.com',
    icon: 'cal-com.svg',
  },
  {
    name: 'InvenTree',
    category: 'Inventory management',
    href: 'https://docs.inventree.org',
    icon: 'inventree.svg',
  },
  {
    name: 'Planka',
    category: 'Kanban boards',
    href: 'https://planka.app',
    icon: 'planka.svg',
  },
]

export default function ServicesPage() {
  return (
    <ProductPageTemplate
      hero={{
        headline: selfHostingService.headline,
        subheadline:
          "We replace the subscriptions you're renting with open-source software you own — then handle the updates, backups and support, so owning it never becomes another job.",
        primaryCtaLabel: 'Talk about your stack',
        primaryCtaHref: '/#contact',
        accentGradient: {
          from: brand.slate,
          to: brand.teal,
        },
      }}
    >
      <PainSolutionSection
        problem={{
          heading: 'Subscription costs that only go up',
          description:
            'Every tool your business runs on is another monthly line item, and most of them creep every year. Cancel, and you lose access to your own data.',
          icon: Cloud,
        }}
        solution={{
          heading: 'Software you own, managed for you',
          description:
            "We move you to open-source alternatives that do the same job — except the software and the data are yours. Self-hosting has always had a catch: someone has to look after it. That's us.",
          icon: ShieldCheck,
        }}
        bullets={[
          'No per-seat fees that creep every year',
          'Your data stays on infrastructure you control',
          'Updates, backups and monitoring handled for you',
          'Leave any time, with everything — no lock-in, including to us',
          'Canadian hosting available',
        ]}
      />

      {/* uselumina.app sends owners here when they ask how they'd get Lumina. */}
      <SectionContainer id="salons" background="deep" padding="sm">
        <Text className="mx-auto max-w-5xl text-body-lg text-effuse-parchment">
          Run a salon or barbershop? Lumina isn&apos;t ready for real clients
          yet. When it is, we plan to host it for you.{' '}
          <Link
            href="/products/lumina#early-access"
            className="text-effuse-teal underline underline-offset-4"
          >
            Ask about early access
          </Link>
          .
        </Text>
      </SectionContainer>

      <ScenarioSection
        heading="Made for businesses without an IT department"
        intro="Effuse Labs is a Winnipeg firm, and this is built for the businesses around us: a handful of people, no one whose job is the computers, and a stack of subscriptions that grew one sign-up at a time. A few examples of what that can look like:"
        scenarios={selfHostingScenarios}
      />

      <SwapListSection
        id="whats-out-there"
        heading="What you could own instead"
        intro="Open-source software has quietly caught up with most of what small businesses rent. A few of the trades we can make for you, and what changes when you do:"
        swaps={SWAPS}
      />

      {/*
        Self-hosting's honest objection is "who maintains it?" — this section
        is the answer, and the reason to hire someone rather than follow a
        tutorial. Grid variant, four steps, so it never leaves an orphan
        card in the two-column layout.
      */}
      <FeatureBreakdownSection
        id="how-it-works"
        background="raised"
        heading="How it works"
        subheading="Self-hosted doesn't have to mean self-managed. You get the control; we take the maintenance."
        items={[
          {
            icon: Search,
            title: 'Look',
            description:
              "We review what you're paying for today, what your team actually uses, and what's worth replacing — and what isn't.",
          },
          {
            icon: ServerCog,
            title: 'Host',
            description:
              'We source a server sized to your needs and requirements — including Canadian hosting if you want your data to stay in Canada.',
          },
          {
            icon: ArrowRightLeft,
            title: 'Move',
            description:
              'We set up the open-source replacement, migrate your data, and get your team comfortable with it before anything is switched off.',
          },
          {
            icon: LifeBuoy,
            title: 'Run',
            description:
              'On a monthly retainer, we keep it updated, patched, backed up and monitored — and we test that the backups actually restore. You have one number to call.',
          },
        ]}
      />

      <PullQuoteSection
        quote="Nothing teaches you how a system really works like being the one responsible for keeping it online."
        attribution="Jeremy Shields, on running his own homelab"
        source={{ label: 'scootr.ca', href: 'https://www.scootr.ca/about' }}
      />

      {/*
        The DevOps half of the offer, said concretely. "Managed" means nothing
        to a client until it names the jobs, and the jobs are what they'd be
        doing themselves without us. Six items so the two-column grid has no
        orphan.
      */}
      <FeatureBreakdownSection
        id="whats-included"
        background="base"
        heading="What “managed” actually covers"
        subheading="The work that turns open-source software into something a business can rely on. It’s ongoing, and it’s ours."
        items={[
          {
            icon: Server,
            title: 'Servers and hosting',
            description:
              'A server sized to what you run, set up and locked down: firewalled, patched, and reachable only the ways it needs to be.',
          },
          {
            icon: Wrench,
            title: 'Updates, done carefully',
            description:
              'Apps run in containers and are updated on a schedule, after we’ve read what changed, so an update never surprises your team on a Monday.',
          },
          {
            icon: DatabaseBackup,
            title: 'Backups that restore',
            description:
              'Automatic, off-site backups, and regular test restores, because a backup nobody has restored is only a hope.',
          },
          {
            icon: KeyRound,
            title: 'Secure access',
            description:
              'HTTPS everywhere, strong sign-in with two-factor where the app supports it, and accounts removed the day someone leaves.',
          },
          {
            icon: Activity,
            title: 'Monitoring',
            description:
              'Uptime, disk space and certificate checks that tell us about a problem before your staff do.',
          },
          {
            icon: FileText,
            title: 'Small software jobs',
            description:
              'Data migrations, import scripts and the glue between your tools, plus a plain record of what runs where, so you could leave with everything.',
          },
        ]}
      />

      <ToolShowcaseSection tools={SHOWCASE_TOOLS} />

      {/*
        This used to be two back-to-back blocks — a "How engagements work"
        pricing placeholder and a "Ready to own your stack?" final CTA —
        each with its own "get in touch" button pointed at the same anchor.
        Jeremy flagged the same repetition here as on the Lumina page.
        Folded into one: there's no fixed package yet, and that's now said
        inside the closing CTA's own description rather than a section of
        its own above it.
      */}
      <FinalCTASection
        heading="Ready to own your stack?"
        description="Every business's stack is different, so there's no fixed package: setup is scoped to what you're moving, and ongoing management is a monthly retainer sized to what we run for you. Tell us what you're paying for today — the first conversation is free, with no obligation."
        primaryCta={{
          label: 'Get in touch',
          href: '/#contact',
        }}
      />
    </ProductPageTemplate>
  )
}
