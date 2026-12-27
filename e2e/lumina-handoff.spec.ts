import { expect, test } from '@playwright/test'
import { composeContactMessage } from '../lib/contactMessage'

/**
 * The path between effuse.io and Lumina's own site, in both directions.
 *
 * Early access used to drop a salon owner at the homepage's general form,
 * which never mentioned Lumina. These pin what replaced it: a form that knows
 * what it's about, and the addresses uselumina.app links back to.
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

  await form.getByRole('button', { name: 'Ask about early access' }).click()

  const confirmation = page.locator('#early-access').getByRole('status')
  await expect(confirmation).toContainText('about Lumina is on its way')
  // Session replay records page text, so the visitor's name stays out of it.
  await expect(confirmation).not.toContainText('Ana')
  await expect(confirmation).toBeFocused()
  expect(sent).toEqual({
    name: 'Ana Test',
    email: 'ana@example.com',
    business: 'Test Salon',
    message: 'A paper book.',
    topic: 'lumina',
  })
})

test('the message names Lumina', () => {
  const message = {
    name: 'Ana Test',
    email: 'ana@example.com',
    business: 'Test Salon',
    message: 'A paper book.',
  }

  const lumina = composeContactMessage({ ...message, topic: 'lumina' })
  expect(lumina.subject).toBe('Lumina early access: Ana Test (Test Salon)')
  expect(lumina.text).toContain('How does your front desk work today?')

  const general = composeContactMessage(message)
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
