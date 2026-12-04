import { H2, Reveal, Text } from '@/components/ui'
import { SectionContainer } from '@/components/layout'
import type { LuminaPhase, PhaseState } from '@/content/lumina'
import { cn } from '@/lib/utils'
import { FirstLight } from './FirstLight'

/*
 * Lumina's roadmap, drawn as its own mark.
 *
 * First Light is a sun rising over a horizon, so the plan is laid out as one:
 * a horizon line with a stop per phase. Finished phases sit on the line as
 * small gold points, the phase in progress is the rising sun itself, and the
 * phases still to come are open rings. The sun's position *is* the status;
 * there is no separate "we are here" label to fall out of date.
 *
 * Deliberately high level: six steps, no dates and no feature checklist, so
 * the page only changes when the sun moves to the next step (Jeremy,
 * 2026-12-04). The detailed status lives in Lumina's own docs/PLAN.md, which
 * the section links to rather than restating.
 *
 * Accessibility: an ordered list, so the sequence is announced, with each
 * stop's state as text rather than conveyed by shape alone. Below `md` the
 * horizon turns vertical — a row of six columns at phone width would crush
 * every label.
 */

const STATE_LABEL: Record<PhaseState, string> = {
  done: 'Done',
  now: 'In progress now',
  next: 'Still to come',
}

function Stop({ state }: { state: PhaseState }) {
  if (state === 'now') {
    return (
      <span className="relative flex h-10 w-10 items-end justify-center text-effuse-parchment">
        <FirstLight size={40} className="-mb-[12px]" />
      </span>
    )
  }
  return (
    <span className="flex h-10 w-10 items-end justify-center">
      <span
        className={cn(
          '-mb-[5px] block h-2.5 w-2.5 rounded-full',
          state === 'done'
            ? 'bg-lumina-gold'
            : 'border border-effuse-parchment/50 bg-surface-base'
        )}
      />
    </span>
  )
}

export interface LuminaHorizonProps {
  phases: LuminaPhase[]
  /** Where the detailed, current plan lives. */
  planHref: string
}

export function LuminaHorizon({ phases, planHref }: LuminaHorizonProps) {
  return (
    <SectionContainer id="where-it-stands" background="base" padding="xl">
      <Reveal>
        <div className="mx-auto mb-14 max-w-3xl">
          <p className="mb-3 text-eyebrow font-medium uppercase text-lumina-gold">
            Where it stands
          </p>
          <H2 className="mb-4 text-effuse-parchment">
            Being rebuilt in the open, one proven step at a time
          </H2>
          <Text className="text-effuse-parchment/80">
            Lumina is in active development, and it&apos;s built on a simple
            rule: nothing counts as done until it runs. These are the big steps.
            For the detail, the{' '}
            <a
              href={planHref}
              className="text-effuse-teal underline underline-offset-2"
            >
              public plan on GitHub
            </a>{' '}
            is kept current.
          </Text>
        </div>

        <ol className="relative mx-auto grid max-w-6xl gap-8 md:grid-cols-6 md:gap-4">
          {/* The horizon. Vertical on phones, horizontal from md. */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-lumina-gold via-effuse-parchment/30 to-transparent md:bottom-auto md:left-0 md:right-0 md:top-10 md:h-px md:w-auto md:bg-gradient-to-r"
          />
          {phases.map(phase => (
            <li
              key={phase.name}
              className="relative grid grid-cols-[40px_1fr] gap-4 md:grid-cols-1 md:gap-5"
            >
              <Stop state={phase.state} />
              <div>
                <p
                  className={cn(
                    'text-eyebrow font-medium uppercase',
                    phase.state === 'next'
                      ? 'text-effuse-parchment/70'
                      : 'text-lumina-gold'
                  )}
                >
                  {STATE_LABEL[phase.state]}
                </p>
                <h3 className="mt-1 font-display text-h4 font-semibold text-effuse-parchment">
                  {phase.name}
                </h3>
                <Text className="mt-2 text-body-sm text-effuse-parchment/80">
                  {phase.summary}
                </Text>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </SectionContainer>
  )
}

export default LuminaHorizon
