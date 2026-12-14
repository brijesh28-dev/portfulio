# TASK 007 — Premium Visual Refinement, Optimization & Production Readiness Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Eliminate all sculpture/text collisions using viewport-aware spatial bounds, refine the hero material from "black plastic" to machined gunmetal-titanium, introduce Paper/Carbon section contrast with 4 distinct Exhibition procedural artworks, fix real WebGL `gl.info.render` telemetry, run hardware-accelerated Chrome + Lighthouse benchmarks, and publish the consolidated TASK 007 review archive to Google Drive.

**Architecture:** `spatialBounds.ts` computes projected 3D-to-screen bounds against the active `[data-sculpture-zone]` rect and hides/reduces decorative geometry when space is insufficient. `LivingMatterScene.tsx` reports real `gl.info.render.calls` and `triangles`. `ExhibitionSection.tsx` shifts to a high-contrast Carbon (`#111111`) gallery band with 4 bespoke procedural canvas artworks, and `/work/:slug` hides the persistent sculpture.

**Tech Stack:** React 19, TypeScript (strict), Three.js / R3F / Drei, GSAP ScrollTrigger + Lenis, Motion, Tailwind CSS v4, Vitest, Playwright, Lighthouse.

**Spec:** User Request — TASK 007 Premium Visual Refinement, Optimization & Production Readiness.

---

### Task 1: Hero Material Refinement, Real GPU Telemetry & Spatial Bounds Guard
- **Files:** Create `src/experience/spatialBounds.ts`, `src/experience/spatialBounds.test.ts`; modify `src/experience/materials/LivingMatterMaterial.tsx`, `src/experience/config/sceneConfig.ts`, `src/experience/LivingMatterSculpture.tsx`, `src/experience/LivingMatterScene.tsx`, `src/experience/CameraRig.tsx`, `src/experience/sceneDirector.ts`.
- **Steps:** Refine `hybrid` material to machined gunmetal-titanium (`metalness: 0.94`, `roughness: 0.16`, `color: '#343840'`, `clearcoat: 0.18`), reduce default `deformationStrength` to `0.11`, read real `gl.info.render.calls` & `triangles` in `LivingMatterScene`, hide sculpture on `/work/:slug`, and enforce `[data-sculpture-zone]` spatial bounds fitting.

### Task 2: Section Visual Rhythm, Carbon Exhibition & Distinct Artworks
- **Files:** Modify `src/sections/DigitalMatterHeroSection.tsx`, `src/sections/IdentitySection.tsx`, `src/sections/ExhibitionSection.tsx`, `src/components/ui/ExhibitionPlate.tsx`, `src/sections/CapabilitiesSection.tsx`, `src/sections/PlaygroundSection.tsx`, `src/sections/ConnectionSection.tsx`, `src/pages/ProjectDetailPage.tsx`, `src/experience/LivingMatterParticles.tsx`.
- **Steps:** Fix mobile Arrival/Playground/Connection & desktop Identity/Connection bays; style Exhibition as a Carbon (`#111111`) gallery with 4 distinct procedural artworks; improve Capabilities particle contrast and readability; separate Playground stage from controls with `touch-action: pan-y`; refine Connection Closing Ring framing and remove noisy technical notices.

### Task 3: Production Optimization (SEO, Route Splitting) & Responsive/E2E Tests
- **Files:** Modify `index.html`, `src/app/router.tsx`, `tests/e2e/foundation.spec.ts`.
- **Steps:** Add SEO/OG metadata in `index.html`, lazy-load `ProjectDetailPage` & `NotFoundPage`, expand Playwright E2E tests across `360x800`, `390x844`, `430x932`, `768x1024`, `1024x768`, `1440x900`, `1920x1080` checking zero overlap/overflow and readability.

### Task 4: Hardware Chrome Benchmark, Lighthouse Audit, `review:publish` & Push
- **Files:** Modify `scripts/review-publish.mjs`, `.ai/TASK.md`, `.ai/DECISIONS.md`, `.ai/REVIEW.md`, `.ai/STATUS.json`, `.ai/REPORT.md`.
- **Steps:** Upgrade `review:publish` with state-based readiness polling, hardware Chrome FPS/p50/p95 benchmark, and Lighthouse report; upload `portfulio-review-task-007.zip` to `Portfulio/Reviews`; run full verification gate; commit & push `feat: polish visual experience and optimize production performance`.
