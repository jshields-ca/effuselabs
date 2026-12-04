/**
 * The services Effuse Labs offers, as one list the hub page, the homepage,
 * the footer and each service page read from — so a service's name or link
 * can't say one thing in the footer and another on its own page.
 *
 * DRAFT COPY. Service descriptions carry business meaning (CLAUDE.md: "Bring
 * to Jeremy"), so everything here is a draft for his review, not final.
 */

export interface Service {
  /** Route of the service's own page. */
  href: string
  /** Short name, for the footer and small labels. */
  name: string
  /** One-line promise, used as the service page's headline. */
  headline: string
  /** Two or three sentences for the hub and the homepage. */
  summary: string
  /** Three concrete things it includes. */
  points: string[]
}

export const selfHostingService: Service = {
  href: '/services/self-hosting',
  name: 'Self-hosting & open-source support',
  headline: 'Own your software. Skip the upkeep.',
  summary:
    'We replace the subscriptions you’re renting with open-source software you own, then run it for you: the server, the updates, the backups and the support. You get the control without the maintenance.',
  points: [
    'Open-source replacements for the tools you pay for monthly',
    'Hosting sized to you, in Canada if you prefer',
    'Updates, tested backups and monitoring on a retainer',
  ],
}

export const brandAndWebService: Service = {
  href: '/services/brand-and-web',
  name: 'Brand & web',
  headline: 'Brands and websites that work for everyone who visits.',
  summary:
    'Brand development, website design and build, and straight answers about the site you already have. Built to recognized accessibility standards from the first sketch, by someone who has been making websites since 2000.',
  points: [
    'Brand identity: name, mark, colour, type and voice',
    'Website design and build that you own outright',
    'Accessibility, content and performance reviews',
  ],
}

export const services: Service[] = [selfHostingService, brandAndWebService]

/**
 * Who each service is for, told as local-business scenarios.
 *
 * These are illustrations, not case studies: no business named, no result
 * claimed. The page labels them that way ("For example"), and they stay
 * that way until there are real clients who agree to be named. Each one
 * only uses tools and work the service page already describes.
 */
export interface Scenario {
  /** Who: the kind of business, in the words its owner would use. */
  who: string
  /** What usually goes wrong for a business like this. */
  situation: string
  /** What we'd do, concretely. */
  approach: string
}

export const selfHostingScenarios: Scenario[] = [
  {
    who: 'A three-person bookkeeping office',
    situation:
      'Client files in a cloud drive billed per person, receipts in a shoebox, and passwords on sticky notes.',
    approach:
      'Nextcloud for shared files, Paperless-ngx so every receipt is scanned and searchable, and Vaultwarden for the logins, all on one server in Canada.',
  },
  {
    who: 'A trades business with a small office',
    situation:
      'Quotes typed in a word processor, invoices in a separate app, and the phone ringing all day just to book visits.',
    approach:
      'Invoice Ninja for quotes, invoices and online payment, and Cal.com so customers can book a visit from the website.',
  },
  {
    who: 'A community non-profit',
    situation:
      'Volunteers come and go, and every new one adds another seat to every subscription.',
    approach:
      'A shared drive, a team wiki and chat with no per-seat fees, and accounts added or removed in minutes.',
  },
  {
    who: 'A shop or studio with a website',
    situation:
      'Analytics that track visitors for advertisers, and no simple way to ask customers what they thought.',
    approach:
      'Umami for privacy-friendly visitor numbers, and Formbricks for short surveys after a purchase or appointment.',
  },
]

export const brandAndWebScenarios: Scenario[] = [
  {
    who: 'A new business opening its doors',
    situation:
      'A name, but no logo, no colours and no website, and an opening date that isn’t moving.',
    approach:
      'A small brand system and a first website that works on phones and for every visitor from day one, ready to grow later.',
  },
  {
    who: 'A shop with a site nobody can update',
    situation:
      'Built years ago by someone who has moved on, slow on phones, and the hours on it are wrong.',
    approach:
      'A rebuild your staff can update themselves, with your pages, links and search standing carried over rather than lost.',
  },
  {
    who: 'A clinic or service provider',
    situation:
      'Clients who use screen readers or magnification, forms that don’t work for them, and accessibility requirements to meet.',
    approach:
      'An accessibility review against WCAG AA with a short, ordered list of fixes, then the fixes themselves if you want them.',
  },
  {
    who: 'A local organization ready for a refresh',
    situation:
      'A logo that looks dated and a website that no longer says what the organization actually does today.',
    approach:
      'A brand refresh that keeps what people already recognise, and a site rewritten in plain language around what visitors come to do.',
  },
]
