---
name: webgl-performance-optimization
description: >-
  Use when configuring DPR scaling, GPU quality tiers, postprocessing budgets,
  geometry instancing, or bundle splitting for WebGL scenes.
---

# WebGL Performance Optimization

## Actionable Rules

1. **Five-Tier Adaptive Quality Model**: Support `ultra | high | medium | low` WebGL tiers plus `fallback` (non-WebGL) in `src/experience/utils/deviceTier.ts`, mapping DPR (`[1, 2]`, `[1, 1.5]`, `[1, 1.25]`, `[1, 1]`) and postprocessing availability.
2. **Runtime Adaptation with Hysteresis**: Use `FramePerformanceMonitor` (`src/experience/utils/performanceMonitor.ts`) with a rolling frame window and cooldown before stepping down one tier (`stepDownQualityTier`), preventing oscillation on transient spikes.
3. **Selective Postprocessing**: Enable `<EffectComposer>` only on `high` (`multisampling={0}`) and `ultra` (`multisampling={4}`), disabled on `medium`, `low`, and `reducedMotion`.
4. **Pause Hidden & Static Rendering**: Set `frameloop="never"` when `document.hidden` and `frameloop="demand"` when `reducedMotion` is active.
5. **Lazy-Load 3D Engine**: Split `three-vendor` into an async chunk loaded via `React.lazy(() => import('@/experience/SceneCanvas'))` so initial DOM paint is never blocked.

## Implementation Patterns

- **Draw Call & Memory Discipline**: Prefer `InstancedMesh`, merged static geometry, Draco/Meshopt `.glb` compression, and KTX2 textures when 3D assets are introduced.

## Common Mistakes

- Relying solely on static CPU/memory heuristics without runtime frame-time monitoring.
- Stepping down/up quality every few frames without cooldown hysteresis.
- Leaving `EffectComposer` active on low/medium mobile GPUs.

## Validation Requirements

- Verify `FramePerformanceMonitor` hysteresis and `deviceTier` mappings in Vitest.
- Verify `three-vendor` loads as a separate chunk in `vite build` and Playwright network assertions.
