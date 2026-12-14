import { expect, test } from '@playwright/test'

interface DiagnosticsSnapshot {
  fps: number
  frameTimeMs: number
  drawCalls: number
  triangles: number
  dpr: number
  tier: string
  renderCount: number
  cameraPosition: [number, number, number]
  uTime: number
  uPointerStrength: number
  uPointer3D: [number, number, number]
  variation: string
  materialMode: string
}

test.describe('DIGITAL MATTER prototype & hardening checks', () => {
  test('verifies pointer surface disturbance, zone isolation, camera scroll, and zero shader errors (BUG-008, BUG-010, BUG-011)', async ({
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

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    await expect(page.getByRole('heading', { name: /digital matter/i })).toBeVisible()
    const layer = page.locator('[data-testid="scene-canvas-layer"]')
    await expect(layer).toHaveAttribute('data-webgl-ready', 'true')
    const canvas = layer.locator('canvas')
    await expect(canvas).toBeVisible()
    expect(loadedThreeChunks.length).toBeGreaterThan(0)

    // BUG-008: Pointer over header navigation must NOT trigger sculpture disturbance
    await page.mouse.move(140, 24)
    await page.waitForTimeout(250)
    const headerDiag = await page.evaluate(() =>
      (
        window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
      ).__PORTFULIO_DIAGNOSTICS__?.(),
    )
    expect(headerDiag?.uPointerStrength ?? 0).toBeLessThan(0.05)

    // BUG-010 & BUG-011: Pointer inside sculpture zone drives surface disturbance
    const zoneBox = await page
      .locator('#arrival [data-sculpture-zone="true"]:visible')
      .first()
      .boundingBox()
    expect(zoneBox).not.toBeNull()
    const targetX = zoneBox!.x + zoneBox!.width * 0.5
    const targetY = zoneBox!.y + zoneBox!.height * 0.5

    await page.mouse.move(targetX, targetY, { steps: 6 })
    await expect
      .poll(
        async () =>
          await page.evaluate(
            () =>
              (
                window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
              ).__PORTFULIO_DIAGNOSTICS__?.()?.uPointerStrength ?? 0,
          ),
        { timeout: 5000 },
      )
      .toBeGreaterThan(0.05)

    const activeDiag = await page.evaluate(() =>
      (
        window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
      ).__PORTFULIO_DIAGNOSTICS__?.(),
    )
    expect(activeDiag).toBeDefined()

    const beforeCamZ = activeDiag!.cameraPosition[2]

    // BUG-011: Wheel scroll moves camera along scroll arc
    await page.mouse.wheel(0, 480)
    await page.waitForTimeout(450)
    const scrolledY = await page.evaluate(() => window.scrollY)
    expect(scrolledY).toBeGreaterThan(0)

    const afterScrollDiag = await page.evaluate(() =>
      (
        window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
      ).__PORTFULIO_DIAGNOSTICS__?.(),
    )
    expect(afterScrollDiag!.cameraPosition[2]).not.toBe(beforeCamZ)

    expect(consoleErrors).toEqual([])
    expect(shaderWarnings).toEqual([])
    expect(pageErrors).toEqual([])
  })

  test('supports 360px, 390px, 430px, tablet 768px, desktop 1920px, keyboard navigation, and reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')

    for (const vp of [
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(vp)
      const noOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      )
      expect(noOverflow).toBe(true)
    }

    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: /skip to content/i })).toBeFocused()

    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible()
    await page.getByRole('link', { name: /return home/i }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { name: /digital matter/i })).toBeVisible()
  })

  test('pauses rendering when document is hidden (BUG-005)', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-testid="scene-canvas-layer"]')).toHaveAttribute(
      'data-webgl-ready',
      'true',
    )
    await page.waitForTimeout(300)

    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' })
      Object.defineProperty(document, 'hidden', { configurable: true, value: true })
      document.dispatchEvent(new Event('visibilitychange'))
    })

    await page.waitForTimeout(150)
    const countWhenHidden = await page.evaluate(
      () =>
        (
          window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
        ).__PORTFULIO_DIAGNOSTICS__?.()?.renderCount ?? 0,
    )
    await page.waitForTimeout(400)
    const countAfterWait = await page.evaluate(
      () =>
        (
          window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
        ).__PORTFULIO_DIAGNOSTICS__?.()?.renderCount ?? 0,
    )

    expect(countAfterWait).toBe(countWhenHidden)
  })

  test('renders accessible fallback when WebGL 2 is unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        type: string,
        ...args: unknown[]
      ): RenderingContext | null {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') {
          return null
        }
        return orig.apply(this, [type, ...args] as never)
      } as typeof HTMLCanvasElement.prototype.getContext
    })

    await page.goto('/')
    await expect(page.getByTestId('webgl-fallback')).toBeVisible()
    await expect(page.getByRole('status')).toHaveText(/webgl 2 is unavailable/i)
    await expect(page.getByRole('heading', { name: /digital matter/i })).toBeVisible()
  })

  test('supports genuine touch interaction without blocking scroll', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    })
    const page = await context.newPage()
    await page.goto('/')
    await expect(page.locator('[data-testid="scene-canvas-layer"]')).toHaveAttribute(
      'data-webgl-ready',
      'true',
    )

    await page.touchscreen.tap(240, 260)
    await page.waitForTimeout(200)
    await page.mouse.wheel(0, 320)
    await page.waitForTimeout(250)
    const scrolled = await page.evaluate(() => window.scrollY)
    expect(scrolled).toBeGreaterThan(0)
    await context.close()
  })

  test('preserves canvas and verifies active frame rendering after WebGL context recovery (BUG-001, BUG-012)', async ({
    page,
  }) => {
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

    const renderCountBeforeRestore = await page.evaluate(
      () =>
        (
          window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
        ).__PORTFULIO_DIAGNOSTICS__?.()?.renderCount ?? 0,
    )

    await page.evaluate(() => {
      ;(window as unknown as { __loseExt?: WEBGL_lose_context }).__loseExt?.restoreContext()
    })

    await expect(page.getByTestId('webgl-fallback')).toHaveCount(0)
    await expect(canvas).toBeVisible()

    // BUG-012: Verify frames actively render after context restoration
    await page.waitForTimeout(450)
    const renderCountAfterRestore = await page.evaluate(
      () =>
        (
          window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
        ).__PORTFULIO_DIAGNOSTICS__?.()?.renderCount ?? 0,
    )
    expect(renderCountAfterRestore).toBeGreaterThan(renderCountBeforeRestore)
  })

  test('navigates all six Living Matter sections, Playground controls, and /work/:slug detail route', async ({
    page,
  }) => {
    test.setTimeout(60000)
    const consoleErrors: string[] = []
    const pageErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await expect(page.locator('[data-testid="scene-canvas-layer"]')).toHaveAttribute(
      'data-webgl-ready',
      'true',
    )

    for (const id of [
      'arrival',
      'identity',
      'exhibition',
      'capabilities',
      'playground',
      'connection',
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    await page.locator('#capabilities').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /cap-02/i }).click()
    await expect(page.getByText(/particle focus: 72%/i)).toBeVisible()
    await expect(page.getByText(/formation: helix/i)).toBeVisible()

    await page.locator('#playground').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /optical matter/i }).click()

    await expect
      .poll(
        async () =>
          await page.evaluate(
            () =>
              (
                window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
              ).__PORTFULIO_DIAGNOSTICS__?.()?.variation,
          ),
        { timeout: 5000 },
      )
      .toBe('loop-b')

    const diag = await page.evaluate(() =>
      (
        window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
      ).__PORTFULIO_DIAGNOSTICS__?.(),
    )
    expect(diag?.materialMode).toBe('glass')

    // Connection transitions to closing-ring
    await page.locator('#connection').scrollIntoViewIfNeeded()
    await expect
      .poll(
        async () =>
          await page.evaluate(
            () =>
              (
                window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
              ).__PORTFULIO_DIAGNOSTICS__?.()?.variation,
          ),
        { timeout: 5000 },
      )
      .toBe('closing-ring')

    // Reverse scroll restores Arrival loop-a + hybrid
    await page.locator('#arrival').scrollIntoViewIfNeeded()
    await expect
      .poll(
        async () =>
          await page.evaluate(
            () =>
              (
                window as unknown as { __PORTFULIO_DIAGNOSTICS__?: () => DiagnosticsSnapshot }
              ).__PORTFULIO_DIAGNOSTICS__?.()?.variation,
          ),
        { timeout: 5000 },
      )
      .toBe('loop-a')

    await page.locator('#exhibition').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /next exhibition study/i }).click()
    await page.getByRole('link', { name: /open case study/i }).click()
    await expect(page.getByRole('heading', { name: /refraction atlas/i })).toBeVisible()
    await page.getByRole('link', { name: /back to portfolio/i }).click()
    await expect(page.getByRole('heading', { name: /digital matter/i })).toBeVisible()

    expect(consoleErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })
})
