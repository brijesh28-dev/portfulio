# TASK 005 — Complete Immersive Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete 6-section connected Living Matter portfolio experience (`Arrival`, `Identity`, `Exhibition`, `Capabilities`, `Playground`, `Connection`), centralized editable content system, project detail route, automated `npm run review:publish` workflow, `.ai/` handoff files, and GitHub Actions CI.

**Architecture:** One persistent R3F `<Canvas>` (`SceneCanvas`) drives the `LivingMatterSculpture`, `LivingMatterParticles` (single-draw-call `THREE.Points` GPU particle field), and `CameraRig` across 6 scroll-linked section waypoints (`scrollMetrics.progress` + `activeSection` in Zustand). Semantic DOM sections (`01`–`06`) live in a normal scrollable layer stack above the canvas with `Lenis` + `GSAP ScrollTrigger` choreography, `motion/react` UI transitions, and a dedicated `/work/:slug` project detail route.

**Tech Stack:** React 19, TypeScript (strict), Three.js / React Three Fiber / Drei / Postprocessing, GSAP + ScrollTrigger + Lenis, Motion, Tailwind CSS v4, Vitest, Playwright.

**Spec:** User Request — TASK 005 Complete Immersive Portfolio.

## Global Constraints

- Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `noUnusedLocals: true`, `noUnusedParameters: true`).
- Single `<Canvas>` in `src/experience/`; semantic DOM in `src/sections/` and `src/pages/`.
- Single scroll engine: `Lenis` (`autoRaf: false`) driven by `gsap.ticker` + `ScrollTrigger.update`.
- `prefers-reduced-motion` disables kinetic motion and snaps camera poses; WebGL fallback preserved.
- Zero invented personal achievements, clients, or credentials; use clear placeholders.
- Full verification gate (`typecheck`, `lint`, `format:check`, `test`, `build`, `test:e2e`) before commit & push.

## Review Focus

- **Scroll & Camera Sync:** Scrolling from `01` to `06` via wheel or keyboard must smoothly transition `activeSection` and camera waypoints without locking scroll or causing NaN/zero-delta jumps.
- **Reduced Motion & Accessibility:** All 6 sections + `/work/:slug` must maintain WCAG AA contrast, keyboard navigation (`Tab`/`Enter`/`Escape`), and static accessible layout under `prefers-reduced-motion: reduce`.
- **Single WebGL Context & GPU Budget:** Adding `LivingMatterParticles` and Playground controls must stay within 1 WebGL context, scale particle counts by `QualityTier`, and dispose geometries/materials cleanly.
- **Responsive Zero Overflow:** `360px`, `390px`, `430px`, `768px`, `1440px`, and `1920px` viewports must have zero horizontal overflow (`scrollWidth <= innerWidth`).
- **Automated Review & Handoff:** `npm run review:publish` must capture unique section screenshots + performance report into one consolidated ZIP and handle Drive upload or TLS blocker gracefully without leaking credentials.

---

### Task 1: Centralized Content & State Extensions
- **Files:**
  - Create: `src/config/portfolioContent.ts`
  - Modify: `src/config/portfolioIdentity.ts`
  - Modify: `src/state/useAppStore.ts`
  - Test: `src/config/portfolioContent.test.ts`
- **Steps:** Define typed `PortfolioContent` (Identity, Exhibition projects with slugs/presets, Capabilities nodes, Playground experiments, Connection metadata) with honest placeholders; extend `useAppStore` with `activeSection`, `activeProjectSlug`, `playgroundExperiment`, and `playgroundParams`. Write and run unit test.

### Task 2: Connected 3D Experience (Camera Waypoints, GPU Particles, Playground Sync)
- **Files:**
  - Create: `src/experience/LivingMatterParticles.tsx`
  - Modify: `src/experience/CameraRig.tsx`
  - Modify: `src/experience/LivingMatterSculpture.tsx`
  - Modify: `src/experience/LivingMatterScene.tsx`
  - Test: `src/experience/LivingMatterParticles.test.ts`
- **Steps:** Implement single-draw-call `THREE.Points` GPU particle system with custom `ShaderMaterial` scaled by `QualityTier` (`low`: 1200, `medium`: 3000, `high`: 6500, `ultra`: 10000) and frozen under `reducedMotion`. Add 6-section camera waypoints + smooth section/playground parameter interpolation in `CameraRig` and `LivingMatterSculpture`. Write and run unit test.

### Task 3: Six-Section Editorial DOM & Project Detail Route
- **Files:**
  - Modify: `src/sections/DigitalMatterHeroSection.tsx` (01 — Arrival)
  - Create: `src/sections/IdentitySection.tsx` (02 — Identity)
  - Create: `src/sections/ExhibitionSection.tsx` (03 — Exhibition)
  - Create: `src/sections/CapabilitiesSection.tsx` (04 — Capabilities)
  - Create: `src/sections/PlaygroundSection.tsx` (05 — Playground)
  - Create: `src/sections/ConnectionSection.tsx` (06 — Connection)
  - Create: `src/components/ui/SectionNav.tsx`
  - Create: `src/pages/ProjectDetailPage.tsx`
  - Modify: `src/pages/HomePage.tsx`
  - Modify: `src/components/layout/RootLayout.tsx`
  - Modify: `src/app/router.tsx`
  - Test: `src/app/App.test.tsx`
- **Steps:** Build all 6 coordinated sections with GSAP ScrollTrigger section tracking, kinetic typography (`aria-label` + `aria-hidden` spans), spatial Exhibition showcase + `/work/:slug` detail page, interactive Capabilities constellation, live Playground shader/geometry controls, and Connection experience. Update unit/integration tests.

### Task 4: Automated Review Publishing, `.ai/` Handoff Files & GitHub Actions
- **Files:**
  - Create: `scripts/review-publish.mjs`
  - Modify: `package.json` (add `"review:publish": "node scripts/review-publish.mjs"`)
  - Create: `.github/workflows/ci.yml`
  - Create: `.ai/TASK.md`, `.ai/STATUS.json`, `.ai/DECISIONS.md`, `.ai/REVIEW.md`, `.ai/REPORT.md`
  - Modify: `.gitignore` (ensure `.ai/reviews/*.zip` or temp artifacts are handled cleanly if needed)
- **Steps:** Implement `review:publish` script (Playwright capture of 6 sections + mobile + performance JSON, ZIP creation, automated Drive upload attempt to `Portfulio/Reviews` with graceful fallback logging). Add GitHub Actions CI workflow.

### Task 5: End-to-End Tests, Full Verification Gate, Review Publish & Git Push
- **Files:**
  - Modify: `tests/e2e/foundation.spec.ts`
- **Steps:** Expand E2E tests for all 6 sections, Playground interaction, `/work/:slug` navigation, reduced motion, and multi-viewport zero-overflow. Run `typecheck`, `lint`, `format:check`, `test`, `build`, `test:e2e`, and `npm run review:publish`. Update `.ai/REPORT.md` and `.ai/STATUS.json`, commit with `feat: build complete immersive portfolio and automated review workflow`, push to GitHub, and update report with commit hash if needed.
