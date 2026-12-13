---
name: webgl-performance-optimization
description: >-
  Use when configuring DPR scaling, GPU quality tiers, postprocessing budgets,
  geometry instancing, or bundle splitting for WebGL scenes.
---

# WebGL Performance Optimization

## Actionable Rules

1. **Adaptive Quality Tiers**: Classify devices into `low`, `medium`, or `high` tiers via `src/experience/utils/deviceTier.ts` (checking hardware concurrency, device memory, coarse pointer/mobile viewport, and `prefers-reduced-motion`).
2. **Clamp Device Pixel Ratio**: Cap `<Canvas dpr={...}>` based on quality tier (`[1, 1]` for `low`, `[1, 1.5]` for `medium`, `[1, 2]` for `high`). Never allow unbounded `window.devicePixelRatio`.
3. **Gate Postprocessing**: Mount `@react-three/postprocessing` `<EffectComposer>` only on `medium` / `high` tiers (with `multisampling={0}` on `medium` and reduced pass counts), and disable heavy bloom/DOF passes on `low` tier or `reducedMotion`.
4. **Keep Draw Calls Low**: Merge static meshes, use `InstancedMesh` for repeated particles/primitives, and avoid dynamic shadow maps unless strictly required.
5. **Code-Split Heavy Dependencies**: Keep Three.js/R3F in dedicated manual chunks (`three-vendor`) in `vite.config.ts` and support lazy loading non-critical 3D sub-scenes.

## Implementation Patterns

- **Frame Budget**: Target 16.6ms (60 FPS) on desktop and < 33ms on mobile; clamp `useFrame` delta to `0.05`s.
- **Asset Hygiene**: Compress textures (KTX2/Basis or WebP sized to power-of-two), compress GLTF with Draco/Meshopt when models are introduced, and dispose unused GPU buffers via `disposeObject3D`.

## Common Mistakes

- Leaving `shadows` and high-resolution `PCFSoftShadowMap` active on every light for simple ambient scenes.
- Creating new `ShaderMaterial`, `BufferGeometry`, or `CanvasTexture` instances inside component render bodies without `useMemo` + `useEffect` disposal.
- Running full-screen `EffectComposer` with `multisampling={8}` on mobile GPUs.

## Validation Requirements

- Run `npm run build` and inspect chunk sizes in `dist/assets/`.
- Run `npm run test` to verify `detectQualityTier` edge cases (mobile, low memory, reduced motion).
