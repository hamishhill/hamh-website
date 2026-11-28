import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

// Spec 002: interactive VP resume site.
// Assert structure (roles, test ids, links), not copy, so content edits in Sanity don't break tests.

const SHOWCASE = '/projects/how-this-site-is-built'
const NAV = [
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'How this site is built', href: SHOWCASE },
]

async function firstProjectPath(page: Page): Promise<string> {
  await page.goto('/projects')
  const href = await page.getByTestId('project-card').first().locator('a').first().getAttribute('href')
  expect(href, 'expected at least one published project').toBeTruthy()
  return href!
}

test.describe('AC-1: home', () => {
  test('AC-1: hero shows name, headline, value proposition and two CTAs', async ({ page }) => {
    await page.goto('/')
    const hero = page.getByTestId('hero')
    await expect(hero.getByTestId('hero-name')).not.toBeEmpty()
    await expect(hero.locator('h1')).not.toBeEmpty()
    await expect(hero.getByTestId('hero-value')).not.toBeEmpty()
    await expect(hero.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/projects')
    await expect(hero.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#contact')
  })

  test('AC-1: home shows 4–6 metrics, 3 featured projects incl. the showcase, and an about teaser', async ({ page }) => {
    await page.goto('/')
    const metrics = await page.getByTestId('metric').count()
    expect(metrics).toBeGreaterThanOrEqual(4)
    expect(metrics).toBeLessThanOrEqual(6)
    const featured = page.getByTestId('featured-projects').getByTestId('project-card')
    await expect(featured).toHaveCount(3)
    await expect(page.getByTestId('featured-projects').locator(`a[href="${SHOWCASE}"]`).first()).toBeVisible()
    await expect(page.getByTestId('about-teaser').getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about')
  })
})

test.describe('AC-2: navigation', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('AC-2: header links exist and mark the current section', async ({ page }) => {
    for (const item of NAV) {
      await page.goto(item.href)
      const nav = page.getByRole('navigation', { name: 'Primary' })
      for (const link of NAV) {
        await expect(nav.getByRole('link', { name: link.name, exact: true })).toHaveAttribute('href', link.href)
      }
      await expect(nav.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('href', '#contact')
      await expect(nav.getByRole('link', { name: item.name, exact: true })).toHaveAttribute('aria-current', 'page')
    }
  })

  test('AC-2: footer repeats main links and LinkedIn', async ({ page }) => {
    await page.goto('/')
    const footer = page.locator('footer')
    for (const link of NAV) await expect(footer.getByRole('link', { name: link.name, exact: true })).toHaveAttribute('href', link.href)
    await expect(footer.locator('a[href*="linkedin.com"]')).toHaveCount(1)
  })
})

test.describe('AC-2: mobile menu', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('AC-2: mobile menu opens and closes by keyboard and returns focus', async ({ page }) => {
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Menu' })
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    const menu = page.locator('#mobile-menu')
    await expect(menu.getByRole('link', { name: 'Projects', exact: true })).toBeVisible()
    await expect(menu.getByRole('link', { name: 'Projects', exact: true })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await expect(button).toBeFocused()
    await expect(menu).toBeHidden()
  })
})

test.describe('AC-3: projects index', () => {
  test('AC-3: lists all projects with category, title, summary and key result', async ({ page }) => {
    await page.goto('/projects')
    await expect(page.locator('main h1')).toBeVisible()
    const cards = page.getByTestId('project-card')
    expect(await cards.count()).toBeGreaterThanOrEqual(2)
    const first = cards.first()
    await expect(first.getByTestId('project-category')).not.toBeEmpty()
    await expect(first.locator('h2, h3').first()).not.toBeEmpty()
    await expect(first.getByTestId('project-summary')).not.toBeEmpty()
    await expect(first.getByTestId('project-result')).not.toBeEmpty()
  })

  test('AC-3: category filter narrows the grid, shows counts, syncs ?category= and All resets', async ({ page }) => {
    await page.goto('/projects')
    const cards = page.getByTestId('project-card')
    const total = await cards.count()
    const filters = page.getByRole('group', { name: 'Filter projects by category' })
    const all = filters.getByRole('button', { name: /^All/ })
    await expect(all).toHaveAttribute('aria-pressed', 'true')
    await expect(all).toContainText(String(total))

    const category = filters.getByRole('button').nth(1)
    const label = (await category.getAttribute('data-category'))!
    const count = Number(await category.getAttribute('data-count'))
    await category.click()
    await expect(category).toHaveAttribute('aria-pressed', 'true')
    await expect(page).toHaveURL(new RegExp(`category=${encodeURIComponent(label).replace(/%20/g, '(\\+|%20)')}`))
    await expect(page.locator('[data-testid="project-card"]:visible')).toHaveCount(count)
    for (const c of await page.locator('[data-testid="project-card"]:visible').all()) {
      await expect(c).toHaveAttribute('data-category', label)
    }

    await all.click()
    await expect(page.locator('[data-testid="project-card"]:visible')).toHaveCount(total)
    await expect(page).not.toHaveURL(/category=/)
  })

  test('AC-3: ?category= deep link pre-filters the grid', async ({ page }) => {
    await page.goto('/projects')
    const category = page.getByRole('group', { name: 'Filter projects by category' }).getByRole('button').nth(1)
    const label = (await category.getAttribute('data-category'))!
    const count = Number(await category.getAttribute('data-count'))
    await page.goto(`/projects?category=${encodeURIComponent(label)}`)
    await expect(page.locator('[data-testid="project-card"]:visible')).toHaveCount(count)
  })
})

test.describe('AC-4: project detail', () => {
  test('AC-4: project page shows title, category, summary, key result and a breadcrumb', async ({ page }) => {
    const path = await firstProjectPath(page)
    const res = await page.goto(path)
    expect(res?.status()).toBe(200)
    await expect(page.locator('main h1')).not.toBeEmpty()
    await expect(page.getByTestId('project-category')).not.toBeEmpty()
    await expect(page.getByTestId('project-summary')).not.toBeEmpty()
    await expect(page.getByTestId('project-result')).not.toBeEmpty()
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
  })

  test('AC-4: previous / next links move through projects in order', async ({ page }) => {
    const path = await firstProjectPath(page)
    await page.goto(path)
    const pager = page.getByRole('navigation', { name: 'More projects' })
    await expect(pager.locator('a[rel="prev"]')).toHaveCount(0)
    const next = pager.locator('a[rel="next"]')
    const nextHref = await next.getAttribute('href')
    await next.click()
    await expect(page).toHaveURL(new RegExp(`${nextHref}$`))
    await expect(page.getByRole('navigation', { name: 'More projects' }).locator('a[rel="prev"]')).toHaveAttribute('href', path)
  })

  test('AC-4: unknown project slug returns 404', async ({ request }) => {
    const res = await request.get(`/projects/__e2e-missing-${Date.now()}`)
    expect(res.status()).toBe(404)
  })
})

test.describe('AC-5: about', () => {
  test('AC-5: about shows bio, skills, newest-first timeline, education and a CTA', async ({ page }) => {
    const res = await page.goto('/about')
    expect(res?.status()).toBe(200)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.getByTestId('bio')).not.toBeEmpty()
    expect(await page.getByTestId('skill-group').count()).toBeGreaterThanOrEqual(1)
    const starts = await page.getByTestId('timeline-item').evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-start'))))
    expect(starts.length).toBeGreaterThanOrEqual(1)
    expect(starts).toEqual([...starts].sort((a, b) => b - a))
    await expect(page.getByTestId('education')).not.toBeEmpty()
    await expect(page.locator('main').getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#contact')
  })
})

test.describe('AC-6: agentic architecture showcase', () => {
  test('AC-6: showcase explains lifecycle, agents and stack with an accessible diagram and no repo links', async ({ page }) => {
    const res = await page.goto(SHOWCASE)
    expect(res?.status()).toBe(200)
    const diagram = page.getByTestId('architecture-diagram')
    await expect(diagram.locator('svg[role="img"]')).toHaveAttribute('aria-labelledby', /.+/)
    for (const phase of ['Specify', 'Plan', 'Build', 'Verify', 'Release']) {
      await expect(diagram.getByTestId('diagram-text')).toContainText(phase)
    }
    expect(await page.locator('main h2').count()).toBeGreaterThanOrEqual(2)
    await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0)
  })
})

test.describe('AC-7: contact', () => {
  for (const path of ['/', '/projects', '/about', SHOWCASE]) {
    test(`AC-7: contact section with email and LinkedIn on ${path}`, async ({ page }) => {
      await page.goto(path)
      const contact = page.locator('section#contact')
      await expect(contact.locator('a[href^="mailto:"]')).toHaveCount(1)
      await expect(contact.locator('a[href*="linkedin.com"]')).toHaveCount(1)
      await expect(contact.getByTestId('availability')).not.toBeEmpty()
    })
  }
})

test.describe('AC-9: SEO and sharing', () => {
  test('AC-9: pages have unique titles, descriptions and Open Graph tags', async ({ page }) => {
    const titles = new Set<string>()
    for (const path of ['/', '/projects', '/about', SHOWCASE]) {
      await page.goto(path)
      const title = await page.title()
      expect(title, `${path} title`).not.toBe('')
      titles.add(title)
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/)
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/)
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content', /^https?:\/\//)
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', /.+/)
    }
    expect(titles.size).toBe(4)
  })

  test('AC-9: sitemap lists /about, /projects and every project', async ({ page, request }) => {
    await page.goto('/projects')
    const hrefs = await page.getByTestId('project-card').locator('a').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))])
    const xml = await (await request.get('/sitemap.xml')).text()
    for (const p of ['/about', '/projects', ...hrefs]) expect(xml, p!).toContain(`${p}</loc>`)
    expect(xml).not.toContain('/insights')
  })

  test('AC-9: home has Person JSON-LD', async ({ page }) => {
    await page.goto('/')
    const json = await page.locator('script[type="application/ld+json"]').first().textContent()
    const data = JSON.parse(json!)
    expect(data['@type']).toBe('Person')
    expect(data.name).toBeTruthy()
    expect(data.jobTitle).toBeTruthy()
    expect(JSON.stringify(data.sameAs)).toContain('linkedin.com')
  })
})

test.describe('AC-10: accessibility', () => {
  const widths = [
    { name: '375px', width: 375, height: 812 },
    { name: '1280px', width: 1280, height: 800 },
  ]
  for (const vp of widths) {
    for (const path of ['/', '/projects', 'first-project', '/about', SHOWCASE]) {
      test(`AC-10: ${path} has no serious or critical axe violations at ${vp.name}`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width: vp.width, height: vp.height })
        const target = path === 'first-project' ? await firstProjectPath(page) : path
        await page.goto(target)
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
        const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
        if (blocking.length) {
          await testInfo.attach('axe-violations.json', { body: JSON.stringify(blocking, null, 2), contentType: 'application/json' })
        }
        expect(blocking.map((v) => `${v.impact}: ${v.id} (${v.nodes.length} nodes)`), `${target} at ${vp.name}`).toEqual([])
      })
    }
  }

  test('AC-10: skip link moves focus to main content', async ({ page, browserName }) => {
    await page.goto('/')
    // Safari only tabs to links with Option+Tab unless "Press Tab to highlight each item" is enabled.
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main$/)
  })
})

test.describe('AC-11: motion', () => {
  test('AC-11: reduced motion disables reveal animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const reveal = page.locator('.reveal').first()
    await expect(reveal).toBeVisible()
    const anim = await reveal.evaluate((el) => getComputedStyle(el).animationName)
    expect(anim).toBe('none')
  })
})

test.describe('AC-12: retired routes', () => {
  test('AC-12: /insights returns 404 and is not linked', async ({ page, request }) => {
    expect((await request.get('/insights')).status()).toBe(404)
    await page.goto('/')
    await expect(page.locator('a[href^="/insights"]')).toHaveCount(0)
  })
})
