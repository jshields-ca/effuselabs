import { SectionContainer } from '@/components/layout'
import { H2, Reveal, Text } from '@/components/ui'
import type { Scenario } from '@/content/services'

export interface ScenarioSectionProps {
  id?: string
  heading: string
  intro: string
  scenarios: Scenario[]
  background?: 'base' | 'raised' | 'deep'
}

/*
 * "Who is this for?", answered with businesses a local owner would recognise
 * as their own, rather than a persona list.
 *
 * Every card is labelled "For example" in visible text, because these are
 * illustrations and not clients: a page about honesty can't let a scenario
 * read as a case study. Each card is a small before/after — the situation in
 * muted type, what we'd do in full parchment beneath a teal rule — so the eye
 * reads it as a turn from problem to answer without needing an arrow.
 *
 * Two columns from md, four cards, so no orphan.
 */
export function ScenarioSection({
  id = 'who-its-for',
  heading,
  intro,
  scenarios,
  background = 'raised',
}: ScenarioSectionProps) {
  return (
    <SectionContainer id={id} background={background} padding="xl">
      <Reveal>
        <div className="mx-auto mb-12 max-w-3xl">
          <H2 className="mb-4 text-effuse-parchment">{heading}</H2>
          <Text className="text-effuse-parchment">{intro}</Text>
        </div>

        <ul className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {scenarios.map((scenario, index) => (
            <Reveal
              as="li"
              key={scenario.who}
              order={index}
              className="flex flex-col rounded-xl border border-surface-border bg-surface-deep p-6 lg:p-8"
            >
              <p className="text-eyebrow font-medium uppercase text-effuse-parchment/70">
                For example
              </p>
              <h3 className="mt-2 font-display text-h4 font-semibold text-effuse-parchment">
                {scenario.who}
              </h3>
              <Text className="mt-3 text-body-sm text-effuse-parchment/80">
                <span className="sr-only">The situation: </span>
                {scenario.situation}
              </Text>
              <div
                aria-hidden="true"
                className="my-5 h-px w-12 bg-effuse-teal"
              />
              <Text className="text-effuse-parchment">
                <span className="sr-only">What we would do: </span>
                {scenario.approach}
              </Text>
            </Reveal>
          ))}
        </ul>
      </Reveal>
    </SectionContainer>
  )
}

export default ScenarioSection
