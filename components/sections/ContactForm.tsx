'use client'

import { Button, Text } from '@/components/ui'
import { useContactSubmit } from '@/lib/hooks/useContactSubmit'
import React, { useState } from 'react'
import { FormField } from './FormField'

/*
 * The firm's general contact form. How it sends, and what happens when it
 * can't, is in lib/hooks/useContactSubmit.ts. Lumina's early-access form
 * (EarlyAccessForm.tsx) shares that and the fields.
 *
 * The thank-you leaves the visitor's name out: session replay masks what
 * people type, but not text on the page.
 */
const ContactForm: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [business, setBusiness] = useState('')
  const [message, setMessage] = useState('')
  const { status, submit } = useContactSubmit()

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="mx-auto max-w-xl rounded-lg border border-surface-border bg-surface-raised p-8 text-center"
      >
        <Text className="text-effuse-parchment">
          Thanks. Your message is on its way. We&apos;ll be in touch soon.
        </Text>
      </div>
    )
  }

  return (
    <form
      onSubmit={event => {
        event.preventDefault()
        void submit({ name, email, business, message })
      }}
      className="mx-auto max-w-xl space-y-4 text-left"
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
        label="Your business"
        value={business}
        onChange={setBusiness}
        autoComplete="organization"
        placeholder="e.g. a salon, a barbershop, something else entirely"
        optional
      />
      <FormField
        label="What are you wrestling with?"
        value={message}
        onChange={setMessage}
        rows={5}
      />

      <div className="pt-2 text-center">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  )
}

export default ContactForm
