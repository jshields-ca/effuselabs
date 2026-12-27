import { expect, test } from '@playwright/test'
import { composeContactMessage } from '../lib/contactMessage'

/**
 * The path between effuse.io and Lumina's own site, in both directions.
 *
 * Early access used to drop a salon owner at the homepage's general form,
 * which never mentioned Lumina. These pin what replaced it: a form that knows
 * what it's about, consent that is only ever given on purpose, and the
 * addresses uselumina.app links back to.
 */

const PAGE = '/products/lumina'

test('early access is asked for on the page, marked as Lumina’s', async ({
  page,
}) => {
  let sent: unknown
  await page.route('**/api/contact', async route => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { ok: true } })
  })

  await page.goto(PAGE)
  await page
    .locator('#product-hero')
    .getByRole('link', { name: 'Ask about early access' })
    .click()
  await expect(page).toHaveURL(/\/products\/lumina#early-access$/)

  const form = page.locator('#early-access form')
  await expect(form).toBeInViewport()
  await form.getByLabel('Your name').fill('Ana Test')
  await form.getByLabel('Email', { exact: true }).fill('ana@example.com')
  await form.getByLabel('Salon name').fill('Test Salon')
  await form
    .getByLabel('How does your front desk work today?')
    .fill('A paper book.')

  // Consent has to be the visitor's own act, so the box can't arrive ticked.
  const optIn = form.getByLabel('Email me when early access opens.')
  await expect(optIn).not.toBeChecked()
  await optIn.check()
  await form.getByRole('button', { name: 'Ask about early access' }).click()

  const confirmation = page.locator('#early-access').getByRole('status')
  await expect(confirmation).toContainText('when early access opens')
  await expect(confirmation).toBeFocused()
  expect(sent).toEqual({
    name: 'Ana Test',
    email: 'ana@example.com',
    business: 'Test Salon',
    message: 'A paper book.',
    topic: 'lumina',
    updates: true,
  })
})

test('the message names Lumina and records the answer on consent', () => {
  const message = {
    name: 'Ana Test',
    email: 'ana@example.com',
    business: 'Test Salon',
    message: 'A paper book.',
  }
  const at = new Date('2027-01-02T03:04:05Z')

  const yes = composeContactMessage(
    { ...message, topic: 'lumina', updates: true },
    at
  )
  expect(yes.subject).toBe('Lumina early access: Ana Test (Test Salon)')
  expect(yes.text).toContain('Yes, box ticked')
  expect(yes.text).toContain('2027-01-02T03:04:05.000Z')

  const no = composeContactMessage(
    { ...message, topic: 'lumina', updates: false },
    at
  )
  expect(no.text).toContain('No, box left unticked')

  const general = composeContactMessage(message, at)
  expect(general.subject).toBe('New enquiry from Ana Test (Test Salon)')
  expect(general.text).not.toContain('Lumina')
})

test('“See Lumina” opens the product’s site in the same tab', async ({
  page,
}) => {
  for (const [path, scope] of [
    ['/', '#lumina'],
    [PAGE, '#product-hero'],
  ] as const) {
    await page.goto(path)
    const link = page.locator(scope).getByRole('link', { name: 'See Lumina' })
    await expect(link).toHaveAttribute('href', 'https://uselumina.app')
    await expect(link).not.toHaveAttribute('target')
  }
})

test('the addresses Lumina’s site links to still work', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#contact form')).toHaveCount(1)
  expect((await page.goto('/services/self-hosting'))!.status()).toBe(200)
})
