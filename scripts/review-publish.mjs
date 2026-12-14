import { execFileSync, spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from '@playwright/test'

const ROOT = process.cwd()
const REVIEW_DIR = path.join(ROOT, '.ai', 'reviews', 'latest')
const ZIP_PATH = path.join(ROOT, '.ai', 'reviews', 'portfulio-review-task-005.zip')
const PREVIEW_URL = 'http://127.0.0.1:4173'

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
    const versionOut = execFileSync('gdrive', ['--version'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    return {
      status: 'gdrive_cli_ready_manual_folder',
      location: zipPath,
      driveUrl: null,
      note: `gdrive CLI available (${versionOut.trim()}). Run gdrive mutate upload when target folder ID is configured.`,
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return {
      status: 'local_archive_only',
      location: zipPath,
      driveUrl: null,
      note: `Automated Google Drive upload unavailable in this environment (${message.split('\n')[0]}). Consolidated ZIP saved locally.`,
    }
  }
}

async function main() {
  fs.mkdirSync(REVIEW_DIR, { recursive: true })

  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js')
  const previewProc = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'],
    { cwd: ROOT, stdio: 'ignore' },
  )

  try {
    await waitForServer(PREVIEW_URL)

    const browser = await chromium.launch({
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl'],
    })

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()

    const consoleErrors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' })
    await page.locator('[data-webgl-ready="true"]').waitFor({ timeout: 15000 })
    await page.waitForTimeout(500)

    const sectionDiagnostics = {}

    for (let i = 0; i < SECTIONS.length; i += 1) {
      const sectionId = SECTIONS[i]
      await page.locator(`#${sectionId}`).scrollIntoViewIfNeeded()
      await page.waitForTimeout(450)
      await page.screenshot({
        path: path.join(REVIEW_DIR, `0${i + 1}-${sectionId}-desktop.png`),
      })
      sectionDiagnostics[sectionId] = await page.evaluate(
        () => window.__PORTFULIO_DIAGNOSTICS__?.() ?? null,
      )
    }

    await page.goto(`${PREVIEW_URL}/work/kinetic-monolith`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(400)
    await page.screenshot({
      path: path.join(REVIEW_DIR, '07-project-detail-desktop.png'),
    })

    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' })
    await page.waitForTimeout(450)
    await page.screenshot({
      path: path.join(REVIEW_DIR, '08-arrival-mobile-390.png'),
    })

    const perfReport = {
      generatedAt: new Date().toISOString(),
      viewportDesktop: '1440x900',
      viewportMobile: '390x844',
      consoleErrors,
      sectionDiagnostics,
    }
    fs.writeFileSync(
      path.join(REVIEW_DIR, 'performance-report.json'),
      JSON.stringify(perfReport, null, 2),
    )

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
  console.log('Publish status:', publishResult.status, '-', publishResult.note)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
