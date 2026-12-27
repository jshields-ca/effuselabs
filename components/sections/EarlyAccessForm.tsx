'use client'

import { Button, Text } from '@/components/ui'
import { contact } from '@/content/site'
import {
  EARLY_ACCESS_OPT_IN,
  EARLY_ACCESS_QUESTION,
} from '@/lib/contactMessage'
import { useContactSubmit } from '@/lib/hooks/useContactSubmit'
import React, { useEffect, useId, useRef, useState } from 'react'
import { FormField } from './FormField'

/*
 * Early access to Lumina, asked for on Lumina's own page. It used to hand
 * visitors to the homepage's general contact form, which asked what they were
 * "wrestling with" and never mentioned Lumina, so neither they nor the inbox
 * could tell what the message was about.
 *
 * The opt-in starts unticked and has to stay that way: under Canada's
 * anti-spam law an inquiry only counts as consent for six months, and a box
 * that arrives ticked isn't consent at all.
 */
const EarlyAccessForm: React.FC = () => {
  const optInId = useId()
  const optInHintId = useId()
  const sentRef = useRef<HTMLDivElement>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [salon, setSalon] = useState('')
  const [frontDesk, setFrontDesk] = useState('')
  const [updates, setUpdates] = useState(false)
  const { status, submit } = useContactSubmit()

  // The form, and the button that had focus, are gone once it's sent. Moving
  // focus to what replaced them keeps a keyboard or screen reader in place.
  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  if (status === 'sent') {
    return (
      <div
        ref={sentRef}
        role="status"
        tabIndex={-1}
        className="rounded-lg border border-surface-border bg-surface-raised p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-effuse-teal"
      >
        <Text className="text-effuse-parchment">
          Thanks, {name.trim().split(' ')[0]}. Your message about Lumina is on
          its way.{' '}
          {updates
            ? 'We’ll email you when early access opens.'
            : 'We’ll be in touch soon.'}
        </Text>
      </div>
    )
  }

  return (
    <form
      onSubmit={event => {
        event.preventDefault()
        void submit({
          name,
          email,
          business: salon,
          message: frontDesk,
          topic: 'lumina',
          updates,
        })
      }}
      className="space-y-4"
    >
      <FormField
        label="Your name"
        value={name}
        onChange={setName}
        autoComplete="name"
      />
      <FormField
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        autoComplete="email"
      />
      <FormField
        label="Salon name"
        value={salon}
        onChange={setSalon}
        autoComplete="organization"
        optional
      />
      <FormField
        label={EARLY_ACCESS_QUESTION}
        value={frontDesk}
        onChange={setFrontDesk}
        rows={5}
        placeholder="e.g. a paper book, a booking app, mostly phone calls"
      />

      <div className="flex items-start gap-3 py-2">
        <input
          id={optInId}
          type="checkbox"
          checked={updates}
          onChange={e => setUpdates(e.target.checked)}
          aria-describedby={optInHintId}
          className="mt-0.5 h-6 w-6 flex-shrink-0 accent-effuse-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-effuse-teal focus-visible:ring-offset-2 focus-visible:ring-offset-surface-deep"
        />
        <div>
          <label
            htmlFor={optInId}
            className="block font-medium text-effuse-parchment"
          >
            {EARLY_ACCESS_OPT_IN}
          </label>
          <p
            id={optInHintId}
            className="mt-1 text-body-sm text-effuse-parchment/70"
          >
            From Effuse Labs, in {contact.location}. Change your mind any time
            by writing to {contact.email}.
          </p>
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending…' : 'Ask about early access'}
      </Button>
    </form>
  )
}

export default EarlyAccessForm
