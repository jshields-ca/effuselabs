/**
 * About page copy: what Effuse Labs believes and how it backs that up.
 *
 * Reviewed by Jeremy in the "About page and icons" doc (2026-12-04). Two
 * corrections from that review are the reason some lines read the way they
 * do, and they hold for any future edit (see docs/VOICE.md §5):
 *
 * - We don't claim to have run every tool on our own hardware first. We
 *   recommend mature, well-supported open source and test each setup on the
 *   client's own server. The homelab is Jeremy's personal setup, mentioned
 *   once and never linked.
 * - Accessibility proof is about what we build into clients' products and
 *   tools, not about this site's test pipeline (that lives on /accessibility).
 */

export interface Principle {
  title: string
  copy: string
}

export const principles: Principle[] = [
  {
    title: 'Open by default.',
    copy: 'What we build is open source, and the tools we recommend are too. You can read the code, run it yourself, and keep it if we disappear. Openness is how a small firm earns trust it hasn’t had time to earn any other way.',
  },
  {
    title: 'Tools for everyone, not just the enterprise.',
    copy: 'The software big companies run on is often free and open, and small businesses rent worse versions of it by the seat. We close that gap: the same quality of tools, sized and priced for a business of five.',
  },
  {
    title: 'Small businesses first.',
    copy: 'Our clients are shops, studios, clinics, trades and non-profits, where nobody’s job is the computers. We build for that reality: plain language, few moving parts, and one person to call.',
  },
  {
    title: 'Accessible from the first sketch.',
    copy: 'Accessibility is why this firm exists. Everything we make is built and tested against WCAG AA as it’s made, not audited at the end, because the people software forgets are customers too.',
  },
  {
    title: 'Learning on the bleeding edge, carefully.',
    copy: 'We try new tools early and keep learning, but we only recommend software that is mature and well supported, and we test every setup before a client relies on it. Curiosity is the job; your business isn’t the test bed.',
  },
  {
    title: 'AI-assisted, human-accountable.',
    copy: 'We use AI tools to write, test and review code faster than a firm our size otherwise could. AI tools write much of our code, and a person doesn’t read every line. Every change has to pass automated checks, and Jeremy decides what we build and answers for what ships. We’ll always tell you how something was built.',
  },
]

export interface Proof {
  title: string
  copy: string
}

/** "How we build": the principles, backed by things a visitor can check. */
export const proofs: Proof[] = [
  {
    title: 'Proven tools, built for you.',
    copy: 'Every tool we recommend is well-supported open source that anyone can run. We build and test your setup on your own server, or one we rent for you, before your team relies on it. Jeremy also runs a homelab of his own software for himself and his family.',
  },
  {
    title: 'Accessible in everything we touch.',
    copy: 'Accessibility is built into every product we make and every tool we set up, not added at the end. When we choose software for you, how well it works for everyone is part of the choice. Our own sites and products are held to the same standard.',
  },
  {
    title: 'Yours to leave.',
    copy: 'Everything we set up comes with a plain record of what runs where, so you could walk away with all of it.',
  },
]
