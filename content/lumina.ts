/**
 * Lumina's status and plan, as the product page tells it.
 *
 * SOURCE OF TRUTH
 * Every line here is taken from effuselabs/lumina `docs/PLAN.md` and its
 * README, which that project keeps "current rather than aspirational". Nothing
 * is promised here that the plan doesn't already commit to, and nothing is
 * described as working that the plan says doesn't. When the plan moves, this
 * file moves with it: update `asOf` and the phase states together.
 *
 * WHY IT IS WRITTEN THIS WAY
 * The page this replaced promised "AI-powered scheduling", inventory with
 * supplier reorders, integrated payments, offline mobile use and a 60% cut in
 * software costs. None of those existed, and Lumina's own plan has since
 * removed every invented claim from its home page (#128). A firm whose pitch
 * is honesty about software can't describe its own product less honestly than
 * the product's repository does.
 */

export const luminaAsOf = {
  /** ISO date of the plan this content was checked against. */
  iso: '2026-12-03',
  label: 'December 2026',
} as const

export type PhaseState = 'done' | 'now' | 'next'

export interface LuminaPhase {
  /** Short name, as it reads on the horizon. */
  name: string
  state: PhaseState
  /** One plain sentence on what the phase means for a salon. */
  summary: string
}

/*
 * Lumina's plan numbers its phases 0–8. Phases 0–3 were the groundwork of the
 * rebuild (measuring what was broken, demolishing it, rules, environments) and
 * mean nothing to a salon owner one by one, so they are folded into one step
 * here. The order and states are the plan's.
 */
export const luminaPhases: LuminaPhase[] = [
  {
    name: 'Groundwork',
    state: 'done',
    summary:
      'The first attempt was measured honestly and rebuilt on tests, so nothing is called finished until it runs.',
  },
  {
    name: 'Booking works',
    state: 'done',
    summary:
      'A client books through the salon’s page and the owner sees it on the calendar, checked on every change.',
  },
  {
    name: 'One design system',
    state: 'done',
    summary:
      'Every colour, size and component comes from one place, with contrast checked automatically.',
  },
  {
    name: 'The front desk',
    state: 'now',
    summary:
      'Every screen is being rebuilt around how a salon actually runs its day.',
  },
  {
    name: 'Launch',
    state: 'next',
    summary:
      'Emails, password reset, privacy and security work, releases, and self-hosting instructions.',
  },
  {
    name: 'Grow',
    state: 'next',
    summary:
      'Parked features return one at a time, each proven end to end before it ships.',
  },
]

/** What a salon could do with Lumina today, on its staging site. */
export const luminaWorksToday: string[] = [
  'Clients book from the salon’s public page, in the salon’s own time zone.',
  'A chair can’t be double-booked.',
  'Each booking lands on the owner’s calendar and in dashboard figures drawn from real records.',
  'Every salon’s data is kept separate from every other’s.',
]

/** What the plan says is not there yet. Said plainly, not hidden. */
export const luminaNotYet: string[] = [
  'Booking emails aren’t being delivered yet.',
  'No password reset, staff booking, check-in or settings screen yet.',
  'Not ready for a salon’s real clients.',
]

export interface LuminaFeature {
  title: string
  description: string
}

/*
 * The front desk, from the approved Phase 6 direction (P1, P4, P5, P6, P8).
 * These are being built now, which is why the page heads them "what we're
 * building" rather than listing them as features.
 */
export const luminaFrontDesk: LuminaFeature[] = [
  {
    title: 'Booking in three screens',
    description:
      'Pick a service, pick a time that’s really free, confirm. A new client is booked in six taps, a returning one in four.',
  },
  {
    title: 'Phone-in bookings from the calendar',
    description:
      'The same booking engine at the front desk, so staff can book a caller straight from the day view.',
  },
  {
    title: 'A calendar that runs the day',
    description:
      'A day view with an appointment panel for checking clients in, rebooking them and moving appointments.',
  },
  {
    title: '“Today” and “My day”',
    description:
      'Owners see the whole salon at a glance. Each stylist sees their own day, and nothing more.',
  },
  {
    title: 'Your salon’s look',
    description:
      'Your logo and one of eight tested accent colours on your booking page and emails, readable by design.',
  },
  {
    title: 'Safe on a shared screen',
    description:
      'Masked phone numbers and surnames, hidden revenue, and a privacy screen when the front-desk tablet sits idle.',
  },
]
