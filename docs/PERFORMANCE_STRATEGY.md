# Performance Strategy & Measured Benchmarks

**Target:** Smooth 60 FPS (`<= 16.6ms` frame budget) on capable desktop hardware with graceful, oscillation-free degradation on constrained devices.

---

## 1. Architecture Safeguards
- **Progressive WebGL Loading:** `SceneCanvas` is code-split via `React.lazy` in `src/app/App.tsx`; semantic HTML (`DIGITAL MATTER`) paints in the `32.80 kB` (`12.59 kB` gzip) main bundle while `three-vendor` (`1,103.29 kB` / `304.69 kB` gzip) loads asynchronously.
- **5-Tier Adaptive Quality (`deviceTier.ts`):** `ultra` (`[1, 2]`), `high` (`[1, 1.5]`), `medium` (`[1, 1.25]`), `low` (`[1, 1]`), and `fallback` (CSS radial gradient + `FallbackBanner`).
- **Runtime Hysteresis (`FramePerformanceMonitor`):** 90-frame rolling window, `25ms` average threshold, `5000ms` cooldown stepping down at most one tier per interval.
- **Render Loop Gating:** `frameloop="never"` when `document.hidden` or `webglContextLost`; `frameloop="demand"` under `prefers-reduced-motion` with `invalidate()`.
- **Shader & Material Budgets:** `MeshTransmissionMaterial` (`resolution: 256/512`, `samples: 4/6`) gated to `high`/`ultra`; `medium`/`low` glass and `low` tier fall back to single-pass `fresnelFallback.glsl.ts`.

---

## 2. Measured Runtime Benchmarks (TASK 003)

**Test Environment:**
- **OS / CPU Runtime:** Windows 11 (`Node v24.15.0`)
- **Browser:** Playwright Headless Chromium `160.0.8195.19`
- **GPU Driver:** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` — **CPU software rasterizer** (not hardware GPU)

**Observed Telemetry (`/lab`, `1440x900`, `DPR 1`):**
- **Software SwiftShader (`ultra` / `high` with `MeshPhysicalMaterial` / `MeshTransmissionMaterial` + `EffectComposer`):** `2–4 FPS` (`252ms–602ms` frame time) — expected under CPU software rasterization of multi-pass transmission/bloom.
- **Automatic Step-Down Verification:** `FramePerformanceMonitor` detected sustained >25ms frames and stepped down `ultra -> high -> medium` cleanly.
- **Software SwiftShader (`medium` single-pass Fresnel fallback, `21,780` triangles):** `11–45 FPS` (`22.1ms–87.7ms` frame time) even on CPU SwiftShader.

> **Measurement Note:** Hardware GPU (desktop dGPU/iGPU) 60 FPS measurements have not yet been captured in a non-headless hardware-accelerated browser session and are not claimed here.
