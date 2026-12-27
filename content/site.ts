/**
 * Site-wide content: navigation, footer, contact details, social links.
 *
 * WHY THIS FILE EXISTS
 * This replaces a Sanity CMS integration that never worked. `lib/sanity/`
 * built its client at module scope with a fallback project id of `demo`, and
 * `PageWrapper` awaited a fetch against it on every single page render — a
 * network round trip, on every request, to a project that does not exist. The
 * fetch always failed and always fell back to hardcoded defaults, so the CMS
 * contributed nothing but latency, ~120 kB of client bundle, and the illusion
 * that content was editable.
 *
 * Content now lives here: typed, versioned in git, and resolved at build time.
 * There is one editor of this site, and that editor writes TypeScript.
 *
 * If a CMS is ever genuinely needed — a non-technical editor, or content that
 * changes without a deploy — this module is the seam to swap. Keep the shapes
 * below stable and a fetch can be dropped in behind them.
 */

export interface NavLink {
  label: string
  href: string
}

export interface FooterLinkGroup {
  heading: string
  links: NavLink[]
}

export interface SocialLink {
  label: string
  href: string
}

/*
 * These anchors resolve on the homepage. Now that /products/lumina exists as
 * a second real route, a bare `#contact` would try to scroll the current
 * page — a dead link from anywhere but home. `/#contact` always routes to
 * the homepage section first.
 */

/** Primary navigation, left to right. */
export const navLinks: NavLink[] = [
  { label: 'Products', href: '/#products' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
]

/** The single call to action in the header. */
export const headerCta: NavLink = {
  label: 'Get in Touch',
  href: '/#contact',
}

export const brand = {
  name: 'Effuse Labs',
  /*
   * One description of the company, read by the meta description, the web
   * app manifest and the Organization structured data. It used to live only
   * in app/layout.tsx, beside an unused `tagline` here still promising
   * "Intelligent Software for Small Business Growth" — positioning the site
   * had already moved away from, waiting for the next component to pick up.
   *
   * It is also the homepage's og:description and twitter:description, so it
   * leads with what the homepage leads with (managed self-hosting, since #81)
   * and stays under 200 characters: X and LinkedIn cut a preview's
   * description around there, and the previous 320-character version lost
   * its last two clauses mid-list. e2e/smoke.spec.ts enforces the limit.
   */
  description:
    'Effuse Labs sets up, hosts and looks after open-source software for small businesses: you own it, we keep it running. We also build accessible websites, and are building Lumina for salons.',
} as const

export const contact = {
  email: 'jeremy@effuse.io',
  location: 'Winnipeg, Manitoba, Canada',
} as const

/**
 * Each product's own site. What Lumina does and where it stands is said
 * there, once; this site covers who builds it and why, and links across.
 */
export const productSites = {
  lumina: {
    home: 'https://uselumina.app',
    /* Both ids are on section headings in Lumina's app/page.tsx. */
    status: 'https://uselumina.app/#where-it-stands',
    planned: 'https://uselumina.app/#planned',
  },
} as const

/**
 * Footer columns.
 *
 * Deliberately short. The previous footer advertised Careers, News, an API
 * Reference, Documentation, Support and a Blog — six anchors that pointed at
 * IDs present on no page — plus /privacy, /terms and /accessibility, which
 * were hard 404s. Every link here resolves to something that exists today.
 * The legal pages are real routes now (draft copy, pending legal review —
 * see components/layout/LegalPageLayout.tsx); Careers/News/etc. return when
 * there is something real to say on them.
 */
export const footerGroups: FooterLinkGroup[] = [
  {
    heading: 'Products',
    links: [
      { label: 'Lumina', href: productSites.lumina.home },
      { label: 'Why we’re building it', href: '/products/lumina' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Self-hosting & support', href: '/services/self-hosting' },
      { label: 'Brand & web', href: '/services/brand-and-web' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
]

/**
 * Social profiles. All four confirmed real by Jeremy (2026-09-08 GitHub,
 * 2026-09-08 the other three) — no placeholders left.
 *
 * Bluesky's handle is the custom domain @effuse.io rather than a
 * bsky.social handle, which only resolves once effuse.io's DNS is set up
 * for domain verification — not done yet as of this writing. The profile
 * URL itself (bsky.app/profile/effuse.io) is stable regardless of that;
 * Bluesky resolves the domain handle to the same account either way once
 * verification completes, so this is the real, final link, not a guess.
 */
export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/effuse-labs' },
  { label: 'Twitter', href: 'https://x.com/effuselabs' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/effuse.io' },
  { label: 'GitHub', href: 'https://github.com/effuselabs' },
]

/**
 * The X handle sent as `twitter:site`, which is how a card on X credits and
 * links the account behind it. Same confirmed account as `socialLinks`.
 */
export const xHandle = '@effuselabs'

/**
 * Per-product repo links — confirmed real, same source as socialLinks above.
 * Lives here rather than inline on the product page so any future page that
 * wants to point at the repo (About, footer) reads from one place.
 */
export const repos = {
  lumina: 'https://github.com/effuselabs/lumina',
  localSwim: 'https://github.com/effuselabs/LocalSwim',
  /*
   * The Effuse Labs GitHub organization. Link here or to a product repo,
   * never to this site's own repository (Jeremy, 2026-12-04).
   */
  org: 'https://github.com/effuselabs',
} as const
