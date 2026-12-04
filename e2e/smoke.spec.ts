import { expect, test, type ConsoleMessage } from '@playwright/test'
import { brand } from '../content/site'
import { shareCards } from '../content/social'
import { surface } from '../lib/design/tokens'
import { ROUTES } from './routes'

/**
 * Browser console noise that is not the site's fault. Keep this list short and
 * justified — every entry is a check we are choosing not to perform.
 */
const IGNORED_CONSOLE_PATTERNS = [
  // Umami (self-hosted analytics + session replay, see app/layout.tsx) lives
  // on Jeremy's own infrastructure at analytics.sctr.tech. Most dev sandboxes
  // and CI runners have no network route to it, so the script and recorder
  // tags fail to load there — a reachability gap in the test environment, not
  // a defect in the site.
  /analytics\.sctr\.tech/,
]

/**
 * A failed subresource logs a generic "Failed to load resource: ... 404"
 * message — the offending URL appears only in the message's location, not its
 * text. Both have to be checked or the filter silently matches nothing.
 */
function isRealError(message: ConsoleMessage): boolean {
  if (message.type() !== 'error') return false
  const haystack = `${message.text()} ${message.location().url}`
  return !IGNORED_CONSOLE_PATTERNS.some(pattern => pattern.test(haystack))
}

for (const route of ROUTES) {
  test.describe(`${route.name} (${route.path})`, () => {
    test('responds 200', async ({ page }) => {
      const response = await page.goto(route.path)
      expect(response, `no response for ${route.path}`).not.toBeNull()
      expect(response!.status()).toBe(200)
    })

    test('renders exactly one h1 with visible text', async ({ page }) => {
      await page.goto(route.path)
      const headings = page.locator('h1')

      // More than one h1 is a document-outline defect; zero means the page
      // rendered nothing meaningful.
      await expect(headings).toHaveCount(1)
      await expect(headings.first()).toBeVisible()
      expect(
        (await headings.first().innerText()).trim().length
      ).toBeGreaterThan(0)
    })

    test('logs no console errors and throws no uncaught exceptions', async ({
      page,
    }) => {
      const consoleErrors: string[] = []
      const pageErrors: string[] = []

      page.on('console', message => {
        if (isRealError(message)) consoleErrors.push(message.text())
      })
      page.on('pageerror', error => pageErrors.push(error.message))

      await page.goto(route.path)
      await page.waitForLoadState('networkidle')

      expect(pageErrors, 'uncaught exceptions').toEqual([])
      expect(consoleErrors, 'console errors').toEqual([])
    })

    test('has a non-empty title and meta description', async ({ page }) => {
      await page.goto(route.path)

      expect((await page.title()).trim().length).toBeGreaterThan(0)

      const description = page.locator('meta[name="description"]')
      await expect(description).toHaveCount(1)
      const content = await description.getAttribute('content')
      expect(content?.trim().length ?? 0).toBeGreaterThan(0)
    })

    /*
     * The title and description are the text under a shared link's card, and
     * they drifted twice: the homepage description grew to 320 characters
     * (X and LinkedIn cut it mid-list at about 200), and the retired tagline
     * "Intelligent Software for Small Business Growth" outlived the copy
     * that replaced it. The banned words are the metadata-relevant part of
     * docs/VOICE.md §4's avoid list.
     */
    test('preview text is short and in the current voice', async ({ page }) => {
      await page.goto(route.path)
      const meta = (property: string) =>
        page
          .locator(`meta[property="${property}"], meta[name="${property}"]`)
          .getAttribute('content')

      const description = (await meta('og:description')) ?? ''
      expect(description.length, description).toBeLessThanOrEqual(200)
      expect(await meta('twitter:site')).toBe('@effuselabs')

      const text = `${await page.title()} ${description}`
      for (const word of [
        'intelligent',
        'seamless',
        'effortless',
        'solution',
        'leverage',
        'empower',
        'cutting-edge',
        'world-class',
      ]) {
        expect(text.toLowerCase(), `uses "${word}"`).not.toContain(word)
      }
    })

    /*
     * A shared link to effuse.io showed no preview image: the only og:image
     * was a square transparent logo, and pages below the root inherited the
     * homepage's og:title and og:url. This pins what a link preview needs —
     * a wide card that actually loads, and Open Graph fields for this page.
     */
    test('has a 1200x630 share image and its own Open Graph URL', async ({
      page,
      request,
    }) => {
      await page.goto(route.path)
      const meta = (property: string) =>
        page
          .locator(`meta[property="${property}"], meta[name="${property}"]`)
          .getAttribute('content')

      expect(await meta('og:image:width')).toBe('1200')
      expect(await meta('og:image:height')).toBe('630')
      expect(await meta('twitter:card')).toBe('summary_large_image')
      expect(new URL((await meta('og:url'))!).pathname).toBe(route.path)

      // og:image is absolute against the production domain; fetch it from
      // the server under test instead.
      const image = new URL((await meta('og:image'))!)
      const response = await request.get(image.pathname + image.search)
      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toBe('image/png')
    })

    /*
     * Share cards copy each page's headline by hand (content/social.ts), so
     * a page rewrite leaves the card behind with nothing to notice: the home
     * and Services cards kept advertising headlines the pages had dropped.
     * The card's title must still appear, verbatim, on the page it previews.
     */
    test("share card title matches the page's own copy", async ({ page }) => {
      await page.goto(route.path)
      const normalise = (text: string) =>
        text
          .replace(/[\u2010\u2011]/g, '-')
          .replace(/[\u2018\u2019]/g, "'")
          .replace(/\s+/g, ' ')
          .trim()
      const pageText = normalise(await page.locator('main').innerText())
      const { title } = shareCards[route.card]
      expect(
        pageText,
        `share card "${route.card}" says "${title}", which is no longer on ${route.path}`
      ).toContain(normalise(title))
    })
  })
}

/*
 * The static manifest shipped with an empty name and a white theme, so "Add
 * to Home Screen" gave an unlabelled icon that launched with a white flash.
 * It is a route built from brand and tokens now; this keeps it that way.
 */
test('web app manifest names the site and uses the dark canvas', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const href = await page.locator('link[rel="manifest"]').getAttribute('href')
  expect(href, 'no <link rel="manifest">').toBeTruthy()

  const response = await request.get(href!)
  expect(response.status()).toBe(200)
  const manifest = await response.json()
  expect(manifest.name).toBe(brand.name)
  expect(manifest.short_name).toBe(brand.name)
  expect(manifest.description).toBe(brand.description)
  expect(manifest.theme_color.toLowerCase()).toBe(surface.deep.toLowerCase())
  expect(manifest.background_color.toLowerCase()).toBe(
    surface.deep.toLowerCase()
  )
})

test('unknown routes return 404', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist')
  expect(response!.status()).toBe(404)
})

/**
 * A direct assertion on the two regressions above, independent of any
 * baseline image.
 *
 * The screenshots would catch a recurrence, but only as "something moved" — a
 * reviewer would still have to work out what. These name the failure, so a
 * future breakage reports itself as "horizontal padding is 0px" rather than as
 * a diff to squint at. They also keep working before any baseline exists.
 */
test.describe('cascade-layer regressions', () => {
  test('Tailwind spacing utilities are not overridden', async ({ page }) => {
    await page.goto('/')

    const paddingLeft = await page.evaluate(() => {
      const probe = document.createElement('div')
      probe.className = 'px-4'
      document.body.appendChild(probe)
      const value = getComputedStyle(probe).paddingLeft
      probe.remove()
      return value
    })

    expect(
      paddingLeft,
      'px-4 must emit real padding. A zero here means an unlayered rule is ' +
        'beating Tailwind utilities again — check app/globals.css.'
    ).not.toBe('0px')
  })

  test('body text is not forced bold', async ({ page }) => {
    await page.goto('/')

    const weights = await page.evaluate(() =>
      Array.from(document.querySelectorAll('p'))
        .filter(p => (p.textContent ?? '').trim().length > 40)
        .map(p => Number(getComputedStyle(p).fontWeight))
    )

    expect(
      weights.length,
      'expected some body copy on the page'
    ).toBeGreaterThan(0)
    expect(
      Math.max(...weights),
      'body paragraphs must not render at 700. An unlayered font-weight rule ' +
        'overriding font-normal is how this broke before.'
    ).toBeLessThan(600)
  })
})
