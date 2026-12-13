# Performance Strategy & Measured Benchmarks

**Target:** Smooth 60 FPS (`<= 16.6ms` frame budget) on capable desktop hardware with graceful, oscillation-free degradation on constrained devices.

---

## 1. Architecture Safeguards
- **Progressive WebGL Loading:** `SceneCanvas` is code-split via `React.lazy` in `src/app/App.tsx`; semantic HTML (`DIGITAL MATTER`) paints in the `32.96 kB` (`12.65 kB` gzip) main bundle while `three-vendor` (`1,104.49 kB` / `305.20 kB` gzip) loads asynchronously.
- **5-Tier Adaptive Quality (`deviceTier.ts`):** `ultra` (`[1, 2]`), `high` (`[1, 1.5]`), `medium` (`[1, 1.25]`), `low` (`[1, 1]`), and `fallback` (CSS radial gradient + `FallbackBanner`).
- **Runtime Hysteresis (`FramePerformanceMonitor`):** 90-frame rolling window, `25ms` average threshold, `5000ms` cooldown stepping down at most one tier per interval.
- **Render Loop Gating:** `frameloop="never"` when `document.hidden` or `webglContextLost`; `frameloop="demand"` under `prefers-reduced-motion` with `invalidate()`.

---

## 2. Measured Hardware GPU Benchmarks (Intel UHD Graphics, ANGLE D3D11)

- **Browser / GPU:** Google Chrome `158.0.0.0`, `ANGLE (Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11)` at `1440x900`, `DPR 1`.
- **Hero (`loop + hybrid`, `high`):** Idle `56 FPS` (`17.94ms`), Pointer interaction `61 FPS` (`16.49ms`), Scroll `63 FPS` (`15.83ms`).
- **Quality Tiers (`loop + hybrid`):** `ultra` `54 FPS` (`18.63ms`), `high` `77 FPS` (`12.95ms`), `medium` `120 FPS` (`8.32ms`), `low` `120 FPS` (`8.33ms`).
- **All 9 `/lab` Combinations (`high`, `DPR 1`):** `50–98 FPS` (`10.21ms–20.11ms`).

## 3. Software SwiftShader Baseline (Headless Playwright CI)

- **Driver:** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`
- **Observed:** `2–4 FPS` on `ultra`/`high` multi-pass, `11–45 FPS` on `medium`/`low` single-pass Fresnel fallback.
