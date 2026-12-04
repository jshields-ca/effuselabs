import { SectionContainer } from '@/components/layout'
import { H2, Reveal, Text } from '@/components/ui'
import type { Milestone } from '@/content/experience'
import { cn } from '@/lib/utils'

export interface TimelineSectionProps {
  id?: string
  eyebrow: string
  heading: string
  intro: string
  milestones: Milestone[]
}

/*
 * A career as one continuous line, poured downwards.
 *
 * The line is the pour from the rest of the site turned vertical: teal from
 * the first entry, the brand's shell colour, deepening to the gold bead at
 * the last, the core — the same shell-to-core order EffuseMark and the Pour
 * divider use. Each year sits in the display face, large, so the span (2000
 * to now) reads before any of the detail does; that span is the claim the
 * section makes.
 *
 * An ordered list: the sequence is the content. The markers are decorative.
 */
export function TimelineSection({
  id = 'experience',
  eyebrow,
  heading,
  intro,
  milestones,
}: TimelineSectionProps) {
  const last = milestones.length - 1
  return (
    <SectionContainer id={id} background="deep" padding="xl">
      <Reveal>
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-eyebrow font-medium uppercase text-effuse-teal">
              {eyebrow}
            </p>
            <H2 className="mb-6 text-effuse-parchment">{heading}</H2>
            <Text className="text-effuse-parchment">{intro}</Text>
          </div>

          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[7px] top-3 w-0.5 rounded-full bg-gradient-to-b from-effuse-teal via-effuse-teal/60 to-effuse-gold"
            />
            {milestones.map((m, index) => (
              <Reveal
                as="li"
                key={m.when}
                order={index}
                className="relative grid grid-cols-[16px_1fr] gap-x-6 pb-10 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-2.5 block h-4 w-4 rounded-full ring-4 ring-surface-deep',
                    index === last
                      ? 'bg-effuse-gold shadow-gold-glow'
                      : 'border-2 border-effuse-teal bg-surface-deep'
                  )}
                />
                <div>
                  <p className="font-display text-h3 font-semibold text-effuse-parchment">
                    {m.when}
                  </p>
                  <h3 className="mt-1 text-body-lg font-semibold text-effuse-teal">
                    {m.title}
                  </h3>
                  <Text className="mt-2 text-effuse-parchment/80">
                    {m.detail}
                  </Text>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Reveal>
    </SectionContainer>
  )
}

export default TimelineSection
