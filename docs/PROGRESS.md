# Project Progress

## TASK 003 — Final Review Addendum Resolution

**Status:** Hardened & visually verified (awaiting architect final visual selection for TASK 004)  
**Branch:** `main`  

### BUG-007 through BUG-012 Resolution Matrix

| ID | Root Cause | Changed Files | Implementation Summary | Test Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **BUG-007** | `applyLivingMatterDisplacement()` overwrote `material.customProgramCacheKey`. | `src/shaders/common/simplex3d.glsl.ts`, `src/shaders/common/simplex3d.test.ts` | Preserved and composed original `customProgramCacheKey()` (`baseKey\|living-matter-${suffix}`) alongside `WeakSet` idempotency guard. | Vitest `simplex3d.test.ts` (`2/2` passed). |
| **BUG-008** | Global `window` pointer listeners fired over nav links, buttons, and UI controls. | `src/experience/input/pointerState.ts`, `src/sections/DigitalMatterHeroSection.tsx`, `src/pages/LabPage.tsx`, `src/experience/input/pointerState.test.ts` | Restricted disturbance/drag to `[data-sculpture-zone="true"]` and ignored interactive controls (`header`, `footer`, `a`, `button`, `input`, `select`, `[data-sculpture-ignore="true"]`). | Vitest `pointerState.test.ts` + Playwright header isolation check (`uPointerStrength < 0.05` on header). |
| **BUG-009** | Missing `pointercancel` and `window` `blur` cleanup left stale `isDown`/drag states. | `src/experience/input/pointerState.ts`, `src/experience/input/pointerState.test.ts` | Added `resetPointerState()` on `pointercancel`, `blur`, `pointerleave`, and listener detach. | Vitest `pointerState.test.ts` (`2/2` passed). |
| **BUG-010** | Approximate `vec2` screen-to-object mapping instead of raycasted local surface hit. | `src/experience/LivingMatterSculpture.tsx`, `src/shaders/common/simplex3d.glsl.ts` | Added pre-allocated `THREE.Raycaster` + `worldToLocal()` hit conversion (`uPointer` `vec3`) with camera-facing plane fallback at `0.35` strength. | Playwright `uPointerStrength > 0.05` & `uPointer3D` tracking on hardware Chrome (`[0.88, 0.412, 0.302]`). |
| **BUG-011** | Playwright checked pointer movement without asserting deformation or camera movement. | `tests/e2e/foundation.spec.ts`, `src/experience/LivingMatterScene.tsx`, `src/experience/utils/telemetry.ts` | Exposed read-only `__PORTFULIO_DIAGNOSTICS__` in dev/webdriver and asserted `uPointerStrength`, `cameraPosition` change on scroll, WebGL-unavailable fallback, hidden-tab pause, and touch tap. | Playwright `6/6` tests passed (`18.9s`). |
| **BUG-012** | Context recovery test checked canvas visibility, not active post-recovery rendering. | `tests/e2e/foundation.spec.ts`, `src/experience/utils/telemetry.ts` | Asserted `renderCount` advances after `restoreContext()` in `WEBGL_lose_context` test. | Playwright `preserves canvas and verifies active frame rendering after WebGL context recovery` passed. |

### Remaining Technical Limitations

- Raycasting intersects the undeformed resting `BufferGeometry` before GPU vertex displacement; exact per-vertex GPU-displaced picking is deferred unless needed in Phase 004+.
- On `high`/`ultra` tiers with `EffectComposer` active, `gl.info.render.triangles` reflects the final postprocessing pass (`130` tris) rather than the underlying sculpture mesh (`5,376`–`54,080` tris).
