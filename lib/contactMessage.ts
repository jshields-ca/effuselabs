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
  /**
   * Whether the sender ticked "Email me when early access opens". Only
   * meaningful with a `topic`. Recorded as a plain yes or no either way,
   * because this email is the only record of the consent.
   */
  updates?: boolean
}

export const EARLY_ACCESS_QUESTION = 'How does your front desk work today?'
export const EARLY_ACCESS_OPT_IN = 'Email me when early access opens.'

export function composeContactMessage(
  { name, email, business, message, topic, updates }: ContactMessage,
  sentAt: Date
): { subject: string; text: string } {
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
          `“${EARLY_ACCESS_OPT_IN}”: ${updates ? 'Yes, box ticked' : 'No, box left unticked'}`,
          `Sent: ${sentAt.toISOString()}`,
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
