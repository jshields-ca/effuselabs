/**
 * Jeremy's experience, for the Brand & web page.
 *
 * SOURCES. Every entry is taken from what Jeremy has already published about
 * himself: the résumé at jeremyshields.ca/resume-cv and the story at
 * scootr.ca/about (both read 2026-12-04). Nothing is added: no clients, no
 * metrics and no credentials that those pages don't state. Where a line
 * paraphrases rather than restates, the comment beside it says so.
 *
 * Confirmed by Jeremy on 2026-12-04: the Department of Families may be named,
 * and the company name may be described as inspired by the 2004 forum.
 */

export interface Milestone {
  /** The year or span, as shown. */
  when: string
  title: string
  detail: string
}

export const experience: Milestone[] = [
  {
    when: '2000',
    title: 'Building for the web as a teenager',
    // scootr.ca: began dabbling in web development in 2000; served local
    // clients as a teenager; 2002 first client site for a local bridal gallery.
    detail:
      'A personal blog and portfolio first, then paid work for local clients before finishing high school, starting with a bridal gallery’s website in 2002.',
  },
  {
    when: '2003',
    title: 'Open source, early',
    // scootr.ca: 2003 project submission to b2 "just as it was being renamed
    // WordPress"; core member of a design community.
    detail:
      'Contributed to b2 just as it was becoming WordPress, and was a core member of an online design community.',
  },
  {
    when: '2004',
    title: 'A forum called Effuse',
    // scootr.ca: 2004 launched the "Effuse" web-standards forum.
    detail:
      'Launched Effuse, a community forum about web standards, the practice of building sites that work properly in every browser. Effuse Labs’ name is inspired by it.',
  },
  {
    when: '2012–2018',
    title: 'Leading digital projects',
    // Résumé: project roles at MTS Allstream, St. Amant, Direct Focus
    // Marketing; Master's Certificate in Project Management (UWinnipeg, 2014).
    // scootr.ca: "over 15 years as a project manager".
    detail:
      'Project management across telecom, community services and a marketing agency, with a Master’s Certificate in Project Management from the University of Winnipeg.',
  },
  {
    when: '2018–2024',
    title: 'Websites at university scale',
    // Résumé: University of Manitoba, Digital Project Coordinator and Digital
    // Content Specialist — CMS migrations into Drupal for the Faculty of Arts
    // with WCAG and brand compliance; trained over 500 users.
    detail:
      'At the University of Manitoba, led content migrations from legacy systems into Drupal, held to accessibility and brand standards, and trained more than 500 people to run their own pages.',
  },
  {
    when: '2024–now',
    title: 'Web Coordinator in the public sector',
    // Résumé: Web Coordinator (Acting, then permanent), Government of
    // Manitoba — WCAG compliance, UX, content architecture, graphic design.
    detail:
      'Web Coordinator for the Government of Manitoba’s Department of Families: public-facing pages, held to modern accessibility and usability standards, and the content architecture behind them.',
  },
  {
    when: '2025',
    title: 'Accessibility, certified',
    // Résumé: Accessible Documents Certificate, Web Accessibility in Mind
    // (WebAIM), 2025.
    detail:
      'Accessible Documents Certificate from WebAIM, the accessibility organization behind the tools many developers check their work with.',
  },
  {
    when: '2026',
    title: 'Effuse Labs',
    // Résumé: Founder, Jul 2026; Full Stack Development, in progress.
    detail:
      'Founded Effuse Labs, and studying full-stack development while building Lumina and this site.',
  },
]
