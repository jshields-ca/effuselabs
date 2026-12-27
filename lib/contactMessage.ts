/**
 * What a contact-form message says when it reaches the inbox.
 *
 * Shared by `/api/contact` and by the forms' mail-client fallback, so a
 * message reads the same whichever way it travels. The two used to build the
 * subject and body separately, which was survivable with one form and would
 * not have been with two.
 */

export interface ContactMessage {
  name: string
  email: string
  business?: string
  message: string
  /** Set by the early-access form on Lumina's page; absent for the firm's. */
  topic?: 'lumina'
}

export const EARLY_ACCESS_QUESTION = 'How does your front desk work today?'

export function composeContactMessage({
  name,
  email,
  business,
  message,
  topic,
}: ContactMessage): { subject: string; text: string } {
  const businessName = business?.trim() || null
  const from = businessName ? `${name} (${businessName})` : name

  const lines =
    topic === 'lumina'
      ? [
          EARLY_ACCESS_QUESTION,
          message,
          '',
          '---',
          'About: Lumina early access',
          `Name: ${name}`,
          `Email: ${email}`,
          businessName ? `Salon: ${businessName}` : null,
        ]
      : [
          message,
          '',
          '---',
          `Name: ${name}`,
          `Email: ${email}`,
          businessName ? `Business: ${businessName}` : null,
        ]

  return {
    subject:
      topic === 'lumina'
        ? `Lumina early access: ${from}`
        : `New enquiry from ${from}`,
    text: lines.filter((line): line is string => line !== null).join('\n'),
  }
}
