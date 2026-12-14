# TASK 008 — Final Corrections, Production Deployment & Launch Plan

**Goal:** Fix all remaining desktop/mobile spatial collisions using true camera-projected 3D bounding-box containment with cached DOM bay rects, isolate project detail routes from homepage 3D geometry, centralize owner content with `CONTENT_REQUIRED.md`, optimize Lighthouse Performance (targeting 85+), configure GitHub Pages deployment with SPA fallback, and publish the clean-tree review archive.

**Architecture:** `spatialBounds.ts` caches `[data-sculpture-zone]` rects via `ResizeObserver`/scroll listeners and computes projected 3D bounding-box fit against the visible bay; `LivingMatterScene` renders sculpture/particles only on `/` and `/lab`; `App.tsx` defers heavy WebGL initialization until after initial HTML paint so LCP & TBT improve dramatically; `vite.config.ts` + `router.tsx` support `VITE_BASE_PATH` for GitHub Pages.

---

### Task 1: Lighthouse Bottleneck Audit & WebGL Deferral
- Inspect `.ai/lighthouse-task-007.json` audits (`largest-contentful-paint`, `total-blocking-time`, `mainthread-work-breakdown`, `bootup-time`).
- Defer `<SceneCanvas />` mount until after initial paint (`requestIdleCallback` / `150ms` fallback) in `App.tsx` so `DIGITAL MATTER` HTML hero renders immediately without WebGL/Three.js blocking.

### Task 2: True Projected Bounds, Route Isolation & Mobile Bay Fixes
- Replace heuristic `spatialBounds.ts` with cached DOM bay rects + `THREE.Box3` / sphere projection through active `camera` (`project(camera)`), accounting for displacement margin and removing the `0.55` minimum scale floor.
- Restrict `LivingMatterSculpture` and `LivingMatterParticles` to `/` and `/lab` in `LivingMatterScene.tsx` so `/work/:slug` has zero homepage 3D geometry/particles.
- Fix Mobile Arrival (`h-[34dvh]` bay above availability), Mobile Playground (`order-first` bay above controls), Mobile Connection (`order-first` centered Closing Ring bay), and Desktop Playground right-bay centering.

### Task 3: Personal Content Architecture, SEO & Static Assets
- Create `CONTENT_REQUIRED.md`; extend `portfolioContent.ts` with `profileImage`, `resumeUrl`, `isPlaceholder` flags, disabling invalid placeholder external links.
- Add `public/favicon.svg`, `public/og-preview.svg`, `public/robots.txt`, `public/sitemap.xml`, and `noindex, nofollow` in `index.html`.

### Task 4: GitHub Pages Deployment & Clean-Tree Review Archive
- Configure `vite.config.ts` `base`, `BrowserRouter basename={import.meta.env.BASE_URL}`, and `.github/workflows/deploy-pages.yml` (with `dist/404.html` SPA fallback).
- Run full verification gate, commit implementation (`feat: finalize portfolio production readiness and automated deployment`), run `npm run review:publish` (with full Lighthouse JSON + hardware Chrome benchmark), upload to Drive, and record commit + Drive URL in `.ai/STATUS.json` & `.ai/REPORT.md`.
