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
