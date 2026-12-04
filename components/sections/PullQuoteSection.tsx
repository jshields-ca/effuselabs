import { SectionContainer } from '@/components/layout'
import { AccentBar, Reveal } from '@/components/ui'

export interface PullQuoteSectionProps {
  id?: string
  quote: string
  attribution: string
  /** Where the words were published, so the quote is checkable. */
  source?: { label: string; href: string }
  /** Alternate with the neighbouring sections' elevation. */
  background?: 'deep' | 'base'
}

/*
 * One sentence of Jeremy's, set large. Only ever his own published words with
 * the place they were published — never a line written for him and dressed
 * up as a quote, for the same reason the founder statement refuses a fake
 * signature: a page about trust can't fabricate the personal bits.
 */
export function PullQuoteSection({
  id = 'pull-quote',
  quote,
  attribution,
  source,
  background = 'deep',
}: PullQuoteSectionProps) {
  return (
    <SectionContainer id={id} background={background} padding="lg">
      <Reveal>
        <figure className="mx-auto max-w-3xl">
          <AccentBar size="md" variant="effuse" className="mb-8" />
          <blockquote className="font-display text-h3 font-medium leading-snug text-effuse-parchment">
            <p>“{quote}”</p>
          </blockquote>
          <figcaption className="mt-6 text-body-sm text-effuse-parchment/70">
            — {attribution}
            {source ? (
              <>
                {', '}
                <a
                  href={source.href}
                  className="text-effuse-teal underline underline-offset-2"
                >
                  {source.label}
                </a>
              </>
            ) : null}
          </figcaption>
        </figure>
      </Reveal>
    </SectionContainer>
  )
}

export default PullQuoteSection
