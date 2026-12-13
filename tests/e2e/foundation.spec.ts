import { expect, test } from '@playwright/test'

test.describe('Foundation smoke tests', () => {
  test('renders minimal R3F canvas, accessible DOM, and supports normal scrolling with no errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = []
    const pageErrors: string[] = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    await page.goto('/')

    const heading = page.getByRole('heading', {
      name: /portfulio 3d architecture foundation/i,
    })
    await expect(heading).toBeVisible()

    const canvas = page.locator('[data-testid="scene-canvas-layer"] canvas')
    await expect(canvas).toBeVisible()

    const box = await canvas.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.width).toBeGreaterThan(0)
    expect(box!.height).toBeGreaterThan(0)

    const initialScrollY = await page.evaluate(() => window.scrollY)
    expect(initialScrollY).toBe(0)

    await page.evaluate(() => window.scrollTo(0, 400))
    await page.waitForTimeout(200)
    const scrolledY = await page.evaluate(() => window.scrollY)
    expect(scrolledY).toBeGreaterThan(0)

    const noHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    )
    expect(noHorizontalOverflow).toBe(true)

    expect(consoleErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })

  test('navigates unknown routes to fallback 404 view and back home', async ({ page }) => {
    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible()
    await page.getByRole('link', { name: /return home/i }).click()
    await expect(
      page.getByRole('heading', { name: /portfulio 3d architecture foundation/i }),
    ).toBeVisible()
  })
})
