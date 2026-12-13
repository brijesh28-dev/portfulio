import { expect, test } from '@playwright/test'

test.describe('Foundation smoke tests', () => {
  test('renders minimal R3F canvas, loads lazy 3D chunk, and has zero shader/console errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = []
    const shaderWarnings: string[] = []
    const pageErrors: string[] = []
    const loadedThreeChunks: string[] = []

    page.on('console', (msg) => {
      const text = msg.text()
      if (msg.type() === 'error') {
        consoleErrors.push(text)
      }
      if (/shader error|webglprogram/i.test(text)) {
        shaderWarnings.push(text)
      }
    })

    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    page.on('response', (res) => {
      if (res.url().includes('three-vendor') && res.status() === 200) {
        loadedThreeChunks.push(res.url())
      }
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
    expect(loadedThreeChunks.length).toBeGreaterThan(0)

    // Real wheel scrolling verification
    await page.mouse.wheel(0, 360)
    await page.waitForTimeout(300)
    const scrolledY = await page.evaluate(() => window.scrollY)
    expect(scrolledY).toBeGreaterThan(0)

    expect(consoleErrors).toEqual([])
    expect(shaderWarnings).toEqual([])
    expect(pageErrors).toEqual([])
  })

  test('supports keyboard navigation and responsive resizing without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    )
    expect(mobileOverflow).toBe(true)

    await page.setViewportSize({ width: 1280, height: 720 })
    await page.keyboard.press('Tab')
    const skipLink = page.getByRole('link', { name: /skip to content/i })
    await expect(skipLink).toBeFocused()

    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible()
    await page.getByRole('link', { name: /return home/i }).focus()
    await page.keyboard.press('Enter')
    await expect(
      page.getByRole('heading', { name: /portfulio 3d architecture foundation/i }),
    ).toBeVisible()
  })

  test('preserves canvas and recovers from WebGL context loss (BUG-001)', async ({ page }) => {
    await page.goto('/')

    const layer = page.locator('[data-testid="scene-canvas-layer"]')
    await expect(layer).toHaveAttribute('data-webgl-ready', 'true')
    const canvas = layer.locator('canvas')
    await expect(canvas).toBeVisible()

    const contextLossSimulated = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="scene-canvas-layer"] canvas')
      if (!(el instanceof HTMLCanvasElement)) return false
      const gl = el.getContext('webgl2')
      const ext = gl?.getExtension('WEBGL_lose_context')
      if (!ext) return false
      ;(window as unknown as { __loseExt?: WEBGL_lose_context }).__loseExt = ext
      ext.loseContext()
      return true
    })

    test.skip(!contextLossSimulated, 'WEBGL_lose_context extension unavailable in this driver')

    await expect(page.getByTestId('webgl-fallback')).toBeVisible()
    await expect(page.getByRole('status')).toHaveText(/attempting recovery/i)
    await expect(canvas).toBeAttached()

    await page.evaluate(() => {
      ;(window as unknown as { __loseExt?: WEBGL_lose_context }).__loseExt?.restoreContext()
    })

    await expect(page.getByTestId('webgl-fallback')).toHaveCount(0)
    await expect(canvas).toBeVisible()
  })
})
