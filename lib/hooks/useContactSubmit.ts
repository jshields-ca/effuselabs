'use client'

import { contact } from '@/content/site'
import {
  composeContactMessage,
  type ContactMessage,
} from '@/lib/contactMessage'
import { useState } from 'react'

export type ContactStatus = 'idle' | 'sending' | 'sent'

/*
 * Sends to `/api/contact` (see app/api/contact/route.ts), which delivers
 * through Resend when `RESEND_API_KEY` is configured. Where it isn't, or if
 * the request ever fails, this falls back to a `mailto:` handoff: never a
 * dead end, just a step less automatic.
 */
export function useContactSubmit() {
  const [status, setStatus] = useState<ContactStatus>('idle')

  const submit = async (message: ContactMessage) => {
    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
      })

      if (response.ok) {
        setStatus('sent')
        return
      }
    } catch {
      // Network failure — fall through to the mail-client handoff below.
    }

    setStatus('idle')
    const { subject, text } = composeContactMessage(message, new Date())
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(text)}`
  }

  return { status, submit }
}
