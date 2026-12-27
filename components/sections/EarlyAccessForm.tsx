'use client'

import { Button, Text } from '@/components/ui'
import { EARLY_ACCESS_QUESTION } from '@/lib/contactMessage'
import { useContactSubmit } from '@/lib/hooks/useContactSubmit'
import React, { useEffect, useRef, useState } from 'react'
import { FormField } from './FormField'

/*
 * Early access to Lumina, asked for on Lumina's own page. It used to hand
 * visitors to the homepage's general contact form, which asked what they were
 * "wrestling with" and never mentioned Lumina, so neither they nor the inbox
 * could tell what the message was about.
 *
 * It doesn't ask to email people when early access opens. A request for that
 * consent has to carry a mailing address (CRTC 2012-548), and the site has
 * none to show yet.
 */
const EarlyAccessForm: React.FC = () => {
  const sentRef = useRef<HTMLDivElement>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [salon, setSalon] = useState('')
  const [frontDesk, setFrontDesk] = useState('')
  const { status, submit } = useContactSubmit()

  // No name in the thank-you: session replay masks what people type, not the
  // text on the page, and recordings aren't meant to identify anyone.
  //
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
          Thanks. Your message about Lumina is on its way. We&apos;ll be in
          touch soon.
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
