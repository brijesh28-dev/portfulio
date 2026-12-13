# Project Progress

## TASK 002 — Foundation Hardening & Creative Research

**Status:** Complete (awaiting architect review before TASK 003)  
**Branch:** `main`  
**Commit Message:** `chore: harden foundation and document creative research`

---

### BUG-001 through BUG-006 Resolution Matrix

| ID | Root Cause | Changed Files | Implementation Summary | Test Evidence | Remaining Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-001** | `if (!webglSupported \|\| webglContextLost)` unmounted `<Canvas>` before `webglcontextrestored` could fire; unmemoized `glConfig` also risked reconfiguring lost contexts. | `src/experience/SceneCanvas.tsx`, `src/experience/PostProcessing.tsx`, `src/components/ui/FallbackBanner.tsx`, `src/state/useAppStore.ts`, `tests/e2e/foundation.spec.ts` | Preserved `<Canvas>` behind `webgl-fallback` overlay during recoverable loss; added `4000ms` timeout, max `2` remount retries (`canvasKey`), memoized `glConfig`/`cameraConfig`, gated `PostProcessing` on `!webglContextLost`, and cleaned up listeners/timers. | Playwright `preserves canvas and recovers from WebGL context loss (BUG-001)` passed using `WEBGL_lose_context`. | Automatic recovery relies on browser driver firing `webglcontextrestored`; permanent fallback triggers after 2 failed 4s timeouts. |
| **BUG-002** | `package.json` `typecheck` ran `tsc --noEmit` on root `tsconfig.json` (`files: []`), checking zero files; `tests/e2e/` was excluded from TS checks. | `package.json`, `tsconfig.node.json` | Updated `typecheck` to `tsc --noEmit -p tsconfig.app.json && tsc --noEmit -p tsconfig.node.json`; added `tests/**/*.ts` and `DOM` lib to `tsconfig.node.json`. | `npm run typecheck` exited 0 and caught real DOM type issues in `foundation.spec.ts` before adding `DOM` lib. | None. |
| **BUG-003** | `checkWebGLSupport()` accepted WebGL 1 (`webgl`, `experimental-webgl`) and never released the probe context. | `src/experience/hooks/useWebGLSupport.ts`, `src/experience/hooks/useWebGLSupport.test.ts` | Restricted check to `webgl2` only and released temporary probe context via `WEBGL_lose_context.loseContext()`. | Vitest `useWebGLSupport.test.ts` (2/2 passed): verifies WebGL 1 rejection and `loseContext()` call. | `useWebGLSupport` evaluates once on mount; runtime loss is handled by `SceneCanvas` listeners. |
| **BUG-004** | `MinimalScene.tsx` manually disposed a declarative `<shaderMaterial>` owned by R3F; `disposeMaterial()` disposed textures unconditionally without shared-texture protection. | `src/experience/MinimalScene.tsx`, `src/experience/utils/dispose.ts`, `src/experience/utils/dispose.test.ts` | Removed manual `disposeMaterial` from `MinimalScene.tsx`; updated `disposeMaterial` to default `disposeTextures: false` and respect `sharedTextures` set. | Vitest `dispose.test.ts` (3/3 passed): verifies default texture preservation and `sharedTextures` guard. | Callers creating imperative textures must pass `{ disposeTextures: true, sharedTextures }` explicitly. |
| **BUG-005** | `<Canvas>` always ran `frameloop="always"` even under `reducedMotion` or hidden document visibility. | `src/experience/SceneCanvas.tsx`, `src/experience/MinimalScene.tsx` | Added `visibilitychange` listener; set `frameloop="never"` when hidden/lost, `frameloop="demand"` when `reducedMotion` is active, and called `invalidate()` on state changes. | Typecheck, unit tests, and Playwright E2E passed. | Playwright E2E did not explicitly simulate `document.hidden` tab switching. |
| **BUG-006** | Scroll progress existed in both `scrollMetrics` and Zustand `useAppStore`; reduced-motion bypassed Lenis leaving `scrollMetrics` stale. | `src/state/useAppStore.ts`, `src/animation/scrollState.ts`, `src/animation/SmoothScrollProvider.tsx`, `src/animation/scrollState.test.ts` | Removed `scrollProgress` from `useAppStore`; made `scrollMetrics` (`{ progress, velocity, scrollY, limit, source }`) authoritative, with passive native `scroll` + `resize` sync under `reducedMotion`. | Vitest `scrollState.test.ts` (1/1 passed) + Playwright real wheel scroll test (`page.mouse.wheel`). | Native scroll `velocity` is reported as `0` in reduced-motion mode. |

---

### Additional Hardening & Research Deliverables

- **Lazy WebGL & Bundle Splitting:** `SceneCanvas` lazy-loaded via `React.lazy` in `src/app/App.tsx`; verified `three-vendor` (`1,032.57 kB` / `280.85 kB` gzip) loads asynchronously in Playwright.
- **5-Tier Adaptive Quality + Hysteresis:** Upgraded `deviceTier.ts` to `ultra | high | medium | low | fallback` and added `FramePerformanceMonitor` (`90`-frame window, `5000ms` cooldown hysteresis).
- **Skills:** Updated 3 existing skills and added 6 specialized skills (`procedural-geometry`, `gpu-particle-simulation`, `physically-based-materials`, `cinematic-camera-direction`, `creative-typography`, `visual-regression-testing`) — 14 total project skills in `.agents/skills/`.
- **Documentation:** Created/updated `docs/CREATIVE_RESEARCH.md`, `docs/EXPERIENCE_PROPOSAL.md`, `docs/TECHNOLOGY.md`, `docs/DESIGN_SYSTEM.md`, `docs/ANIMATION_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/PERFORMANCE_STRATEGY.md`, `docs/PROGRESS.md`.
