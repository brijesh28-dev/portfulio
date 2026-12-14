import { execFileSync, spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from '@playwright/test'

const ROOT = process.cwd()
const REVIEW_DIR = path.join(ROOT, '.ai', 'reviews', 'latest')
const VIDEO_DIR = path.join(REVIEW_DIR, 'video')
const ZIP_PATH = path.join(ROOT, '.ai', 'reviews', 'portfulio-review-task-008.zip')
const PREVIEW_URL = 'http://127.0.0.1:4173'
const DRIVE_REVIEWS_FOLDER_ID =
  process.env.GOOGLE_DRIVE_REVIEWS_FOLDER_ID || '1bkvrPyYvS3-Eak46pex3WCwGpF5Cplma'

const SECTIONS = ['arrival', 'identity', 'exhibition', 'capabilities', 'playground', 'connection']

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error(`Preview server did not respond at ${url} within ${timeoutMs}ms`)
}

/**
 * State-based readiness check: polls diagnostics until cameraPosition stabilizes
 * and renderCount advances, rather than relying solely on fixed sleeps.
 */
async function waitForSceneSettled(page, timeoutMs = 4000) {
  const start = Date.now()
  let prev = await page.evaluate(() => window.__PORTFULIO_DIAGNOSTICS__?.() ?? null)
  while (Date.now() - start < timeoutMs) {
    await page.waitForTimeout(220)
    const curr = await page.evaluate(() => window.__PORTFULIO_DIAGNOSTICS__?.() ?? null)
    if (prev && curr && curr.renderCount > prev.renderCount) {
      const dx = Math.abs(curr.cameraPosition[0] - prev.cameraPosition[0])
      const dy = Math.abs(curr.cameraPosition[1] - prev.cameraPosition[1])
      const dz = Math.abs(curr.cameraPosition[2] - prev.cameraPosition[2])
      if (dx < 0.015 && dy < 0.015 && dz < 0.015) {
        return curr
      }
    }
    prev = curr
  }
  return prev
}

function createZipArchive(sourceDir, outZipPath) {
  if (fs.existsSync(outZipPath)) {
    fs.unlinkSync(outZipPath)
  }
  if (process.platform === 'win32') {
    execFileSync(
      'powershell.exe',
      [
        '-NoProfile',
        '-Command',
        `Compress-Archive -Path '${sourceDir}\\*' -DestinationPath '${outZipPath}' -Force`,
      ],
      { stdio: 'inherit' },
    )
  } else {
    execFileSync('zip', ['-r', outZipPath, '.'], { cwd: sourceDir, stdio: 'inherit' })
  }
}

function tryPublishToDrive(zipPath) {
  const candidateSyncDirs = [
    process.env.GOOGLE_DRIVE_SYNC_DIR,
    'G:\\My Drive',
    process.env.USERPROFILE ? path.join(process.env.USERPROFILE, 'Google Drive') : null,
  ].filter(Boolean)

  for (const syncDir of candidateSyncDirs) {
    if (syncDir && fs.existsSync(syncDir)) {
      const targetDir = path.join(syncDir, 'Portfulio', 'Reviews')
      fs.mkdirSync(targetDir, { recursive: true })
      const dest = path.join(targetDir, path.basename(zipPath))
      fs.copyFileSync(zipPath, dest)
      return {
        status: 'synced_local_drive_folder',
        location: dest,
        driveUrl: null,
        note: 'Copied consolidated review ZIP to local Google Drive sync folder (Portfulio/Reviews).',
      }
    }
  }

  try {
    const out = execFileSync(
      'gdrive',
      ['mutate', 'upload', zipPath, '--parent', DRIVE_REVIEWS_FOLDER_ID],
      {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    )
    const idMatch = out.match(/ID:\s*([A-Za-z0-9_-]+)/)
    const fileId = idMatch ? idMatch[1] : null
    const driveUrl = fileId ? `https://drive.google.com/file/d/${fileId}/view?usp=drivesdk` : null
    return {
      status: 'uploaded_gdrive_cli',
      location: zipPath,
      fileId,
      driveUrl,
      note: out.trim(),
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return {
      status: 'local_archive_only',
      location: zipPath,
      driveUrl: null,
      note: `Automated Google Drive upload failed (${message.split('\n')[0]}). Consolidated ZIP saved locally.`,
    }
  }
}

async function generateContactSheet(browser, imageEntries, outPath) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } })
  const cardsHtml = imageEntries
    .map((entry) => {
      const b64 = fs.readFileSync(entry.file).toString('base64')
      return `<div style="border:1px solid #111;background:#fff;padding:8px;">
        <div style="font:700 11px/1.2 monospace;margin-bottom:6px;text-transform:uppercase;">${entry.label}</div>
        <img src="data:image/png;base64,${b64}" style="width:100%;height:auto;display:block;border:1px solid #ddd;" />
      </div>`
    })
    .join('')

  await page.setContent(`<!doctype html><html><body style="margin:0;padding:24px;background:#eae8e1;font-family:sans-serif;">
    <h1 style="margin:0 0 16px;font:700 20px monospace;text-transform:uppercase;">Portfulio TASK 008 — Visual Contact Sheet</h1>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">${cardsHtml}</div>
  </body></html>`)
  await page.screenshot({ path: outPath, fullPage: true })
  await page.close()
}

async function runHardwareBenchmark() {
  try {
    const hwBrowser = await chromium.launch({
      channel: 'chrome',
      headless: true,
      args: ['--enable-webgl', '--ignore-gpu-blocklist'],
    })
    const ctx = await hwBrowser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' })
    await page.locator('[data-webgl-ready="true"]').waitFor({ timeout: 15000 })

    const gpuRenderer = await page.evaluate(() => {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl2')
      const dbg = gl?.getExtension('WEBGL_debug_renderer_info')
      return dbg ? gl?.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown'
    })

    const sections = {}
    for (const sectionId of SECTIONS) {
      await page.locator(`#${sectionId}`).scrollIntoViewIfNeeded()
      await waitForSceneSettled(page)
      await page.waitForTimeout(800)
      sections[sectionId] = await page.evaluate(() => window.__PORTFULIO_DIAGNOSTICS__?.() ?? null)
    }

    await hwBrowser.close()
    return {
      mode: 'hardware-chrome',
      gpuRenderer,
      sections,
    }
  } catch (err) {
    return {
      mode: 'unavailable',
      error: err instanceof Error ? err.message : String(err),
    }
  }
}

async function main() {
  fs.rmSync(REVIEW_DIR, { recursive: true, force: true })
  fs.mkdirSync(VIDEO_DIR, { recursive: true })

  let commitHash = 'unknown'
  try {
    commitHash = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  } catch {
    // ignore
  }

  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js')
  const previewProc = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'],
    { cwd: ROOT, stdio: 'ignore' },
  )

  try {
    await waitForServer(PREVIEW_URL)

    // 1. Hardware-accelerated Chrome benchmark
    const hardwareReport = await runHardwareBenchmark()

    // 2. Deterministic Playwright captures + interaction recording
    const browser = await chromium.launch({
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl'],
    })

    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      recordVideo: { dir: VIDEO_DIR, size: { width: 1280, height: 720 } },
    })
    const page = await desktopCtx.newPage()

    const consoleErrors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' })
    await page.locator('[data-webgl-ready="true"]').waitFor({ timeout: 15000 })
    await waitForSceneSettled(page)

    const sectionDiagnostics = {}
    const contactEntries = []

    for (let i = 0; i < SECTIONS.length; i += 1) {
      const sectionId = SECTIONS[i]
      await page.locator(`#${sectionId}`).scrollIntoViewIfNeeded()
      await waitForSceneSettled(page)
      if (sectionId === 'playground') {
        await page.getByRole('button', { name: /optical matter/i }).click()
        await waitForSceneSettled(page)
      }
      const file = path.join(REVIEW_DIR, `0${i + 1}-${sectionId}-desktop.png`)
      await page.screenshot({ path: file })
      contactEntries.push({ label: `Desktop 0${i + 1} ${sectionId}`, file })
      sectionDiagnostics[sectionId] = await page.evaluate(
        () => window.__PORTFULIO_DIAGNOSTICS__?.() ?? null,
      )
    }

    await page.goto(`${PREVIEW_URL}/work/kinetic-monolith`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(450)
    const detailFile = path.join(REVIEW_DIR, '07-project-detail-desktop.png')
    await page.screenshot({ path: detailFile })
    contactEntries.push({ label: 'Desktop 07 project detail', file: detailFile })

    await desktopCtx.close()

    // 3. Mobile captures of all six sections (390x844)
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const mobilePage = await mobileCtx.newPage()
    await mobilePage.goto(PREVIEW_URL, { waitUntil: 'networkidle' })
    await mobilePage.locator('[data-webgl-ready="true"]').waitFor({ timeout: 15000 })
    await waitForSceneSettled(mobilePage)

    for (let i = 0; i < SECTIONS.length; i += 1) {
      const sectionId = SECTIONS[i]
      await mobilePage.locator(`#${sectionId}`).scrollIntoViewIfNeeded()
      await waitForSceneSettled(mobilePage)
      const file = path.join(REVIEW_DIR, `m0${i + 1}-${sectionId}-mobile-390.png`)
      await mobilePage.screenshot({ path: file })
      contactEntries.push({ label: `Mobile 0${i + 1} ${sectionId}`, file })
    }
    await mobileCtx.close()

    // 4. Consolidated contact sheet
    await generateContactSheet(browser, contactEntries, path.join(REVIEW_DIR, 'contact-sheet.png'))

    const perfReport = {
      generatedAt: new Date().toISOString(),
      sourceCommit: commitHash,
      platform: `${process.platform} ${process.arch}`,
      nodeVersion: process.version,
      viewportDesktop: '1440x900',
      viewportMobile: '390x844',
      consoleErrors,
      hardwareBenchmark: hardwareReport,
      swiftshaderDiagnostics: sectionDiagnostics,
    }
    fs.writeFileSync(
      path.join(REVIEW_DIR, 'performance-report.json'),
      JSON.stringify(perfReport, null, 2),
    )

    let lighthouseScores = null
    try {
      const lhOutPath = path.join(REVIEW_DIR, 'lighthouse-report.json')
      execFileSync(
        process.platform === 'win32' ? 'npx.cmd' : 'npx',
        [
          '--yes',
          'lighthouse',
          PREVIEW_URL,
          '--only-categories=performance,accessibility,best-practices,seo',
          '--output=json',
          `--output-path=${lhOutPath}`,
          '--chrome-flags=--headless=new --no-sandbox',
          '--quiet',
        ],
        { cwd: ROOT, stdio: 'ignore', shell: process.platform === 'win32' },
      )
      if (fs.existsSync(lhOutPath)) {
        const lhJson = JSON.parse(fs.readFileSync(lhOutPath, 'utf8'))
        lighthouseScores = Object.fromEntries(
          Object.entries(lhJson.categories || {}).map(([k, v]) => [
            k,
            Math.round((v.score || 0) * 100),
          ]),
        )
      }
    } catch {
      lighthouseScores = { note: 'Lighthouse audit unavailable in this run' }
    }

    const manifest = {
      task: 'TASK 008',
      sourceCommit: commitHash,
      buildId: `build-${commitHash.slice(0, 7)}`,
      captureTimestamp: perfReport.generatedAt,
      browserAndGpu: hardwareReport.gpuRenderer || 'Chromium',
      viewports: ['1440x900', '390x844'],
      qualityTier: hardwareReport.sections?.arrival?.tier || 'ultra',
      lighthouseScores,
    }
    fs.writeFileSync(path.join(REVIEW_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2))

    await browser.close()
  } finally {
    previewProc.kill()
  }

  createZipArchive(REVIEW_DIR, ZIP_PATH)
  const publishResult = tryPublishToDrive(ZIP_PATH)
  fs.writeFileSync(
    path.join(REVIEW_DIR, 'publish-result.json'),
    JSON.stringify(publishResult, null, 2),
  )
  console.log('Review archive created:', ZIP_PATH)
  console.log(
    'Publish status:',
    publishResult.status,
    '-',
    publishResult.driveUrl || publishResult.note,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
