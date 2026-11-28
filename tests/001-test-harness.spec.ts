import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

// Spec 001: smoke tests (AC-3) and accessibility scans (AC-4).
// Assert structure, never copy, so content edits in Sanity don't break tests.

// Spec 002 (AC-12) retired /insights; the listing and detail smoke tests now target /projects.
async function firstListedPath(page: Page): Promise<string> {
  await page.goto('/projects')
  const href = await page.locator('main a[href^="/projects/"]').first().getAttribute('href')
  expect(href, 'expected at least one published project linked from /projects').toBeTruthy()
  return href!
}

async function expectPage(page: Page, path: string) {
  const res = await page.goto(path)
  expect(res?.status(), `${path} status`).toBe(200)
  await expect(page.locator('main h1').first()).toBeVisible()
}

test.describe('AC-3: smoke tests', () => {
  test('AC-3: home page returns 200 and shows its main heading', async ({ page }) => {
    await expectPage(page, '/')
  })

  test('AC-3: /about returns 200 and shows its main heading', async ({ page }) => {
    await expectPage(page, '/about')
  })

  test('AC-3: /projects returns 200 and shows its main heading', async ({ page }) => {
    await expectPage(page, '/projects')
  })

  test('AC-3: first listed project returns 200 and shows its title', async ({ page }) => {
    await expectPage(page, await firstListedPath(page))
  })

  test('AC-3: /sitemap.xml returns 200 and lists URLs', async ({ request }) => {
    const res = await request.get('/sitemap.xml')
    expect(res.status()).toBe(200)
    const body = await res.text()
    expect(body).toContain('<urlset')
    expect(body).toContain('<loc>')
  })

  test('AC-3: /robots.txt returns 200 and has rules', async ({ request }) => {
    const res = await request.get('/robots.txt')
    expect(res.status()).toBe(200)
    expect((await res.text()).toLowerCase()).toContain('user-agent')
  })

  test('AC-3: unknown path returns 404', async ({ request }) => {
    const res = await request.get(`/__e2e-not-found-${Date.now()}`)
    expect(res.status()).toBe(404)
  })

  test('AC-3: /studio loads the Studio shell', async ({ page }) => {
    const res = await page.goto('/studio')
    expect(res?.status()).toBe(200)
    await expect(page.locator('#sanity')).toBeAttached({ timeout: 20_000 })
  })
})

const widths = [
  { name: '375px', width: 375, height: 812 },
  { name: '1280px', width: 1280, height: 800 },
]

test.describe('AC-4: accessibility', () => {
  for (const vp of widths) {
    for (const path of ['/', '/about', '/projects', 'first-listed']) {
      test(`AC-4: ${path} has no serious or critical axe violations at ${vp.name}`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width: vp.width, height: vp.height })
        const target = path === 'first-listed' ? await firstListedPath(page) : path
        await page.goto(target)
        await expect(page.locator('main')).toBeVisible()

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')

        if (blocking.length) {
          await testInfo.attach('axe-violations.json', {
            body: JSON.stringify(blocking, null, 2),
            contentType: 'application/json',
          })
        }
        expect(
          blocking.map((v) => `${v.impact}: ${v.id} (${v.nodes.length} nodes) ${v.helpUrl}`),
          `serious/critical axe violations on ${target} at ${vp.name}`,
        ).toEqual([])
      })
    }
  }
})
