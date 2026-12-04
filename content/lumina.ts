/**
 * Lumina's status and plan, as the product page tells it.
 *
 * SOURCE OF TRUTH
 * Every line here is taken from effuselabs/lumina `docs/PLAN.md` and its
 * README, which that project keeps "current rather than aspirational". Nothing
 * is promised here that the plan doesn't already commit to, and nothing is
 * described as working that the plan says doesn't.
 *
 * EVERGREEN BY DESIGN (Jeremy, 2026-12-04): the page speaks about what Lumina
 * is for and where it's headed, not a running feature status, so it doesn't
 * need an edit for every release. The only thing that moves is which phase is
 * `now`, when Lumina's plan moves to its next phase. Detail lives in the
 * repository's docs/PLAN.md, which the page links to.
 *
 * WHY IT IS WRITTEN THIS WAY
 * The page this replaced promised "AI-powered scheduling", inventory with
 * supplier reorders, integrated payments, offline mobile use and a 60% cut in
 * software costs. None of those existed, and Lumina's own plan has since
 * removed every invented claim from its home page (#128). A firm whose pitch
 * is honesty about software can't describe its own product less honestly than
 * the product's repository does.
 */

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

export interface LuminaFeature {
  title: string
  description: string
}

/*
 * What Lumina is built to do: the front desk from the approved Phase 6
 * direction (P1, P4, P5, P6, P8). Written as the product's goals, not a
 * status list, so it stays true while each piece is finished.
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
