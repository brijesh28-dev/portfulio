# Performance Strategy

**Target:** Smooth 60 FPS (`<= 16.6ms` frame budget) on capable desktop hardware with graceful, oscillation-free degradation on constrained devices. *(No runtime FPS claims are made until measured in Phase 003+ scenes.)*

---

## 1. Progressive WebGL Loading
- `SceneCanvas` is code-split via `React.lazy` in `src/app/App.tsx` and wrapped in `<Suspense fallback={null}>`.
- Semantic HTML (`RootLayout`, `<h1>`, navigation) renders immediately in the main bundle (`index.js` ~31 kB / ~12 kB gzip) while `three-vendor` loads asynchronously.

## 2. Adaptive DPR & Five-Tier GPU Scaling
Implemented in `src/experience/utils/deviceTier.ts`:

| Tier | DPR Range | Postprocessing | Multisampling | Target Profile |
| :--- | :--- | :--- | :--- | :--- |
| `ultra` | `[1, 2]` | Enabled | `4` | High-spec desktop (>=8 cores, >=8 GB RAM, fine pointer) |
| `high` | `[1, 1.5]` | Enabled | `0` | Standard desktop GPU |
| `medium` | `[1, 1.25]` | Disabled | `0` | Mobile / coarse pointer / mid-range |
| `low` | `[1, 1]` | Disabled | `0` | Constrained hardware or `prefers-reduced-motion` |
| `fallback` | N/A | N/A | N/A | No WebGL 2 or exhausted context recovery |

## 3. Runtime Quality Adaptation with Hysteresis
Implemented in `src/experience/utils/performanceMonitor.ts`:
- `FramePerformanceMonitor` tracks a rolling window of `90` frame deltas.
- Triggers `stepDownQualityTier` (at most one tier per `5000ms` cooldown) only when sustained average frame time exceeds `25ms` (`< 40 FPS`).
- Clears samples during cooldown so transient spikes never cause quality oscillation.

## 4. Rendering Loop & Visibility Gating
- `SceneCanvas.tsx` listens to `document.visibilitychange`.
- `frameloop="never"` when the tab is hidden (`document.hidden`).
- `frameloop="demand"` when `reducedMotion` is enabled (`invalidate()` called on state changes).
- `frameloop="always"` during active desktop/mobile viewing.

## 5. Geometry, Texture & Shader Complexity Budgets
- Future 3D `.glb` assets must be compressed with `@gltf-transform/cli` (Draco/Meshopt) and power-of-two KTX2/WebP textures.
- **Shader Budgets:** Keep hero fragment shaders <= 40–60 instructions on `medium`/`low`; gate `MeshTransmissionMaterial` and `EffectComposer` to `high`/`ultra`.
- **Draw Calls:** Target <= 20 draw calls across the persistent scene using `InstancedMesh` and merged static geometry.

## 6. Resource Ownership, Context Recovery & Accessibility
- **Ownership:** R3F owns declarative JSX materials/geometries; `dispose.ts` disposes only imperative resources and protects `sharedTextures`.
- **Context Recovery:** Preserves `<Canvas>` during `webglcontextlost`, overlays `FallbackBanner`, retries up to `2` times with a `4000ms` timeout, and switches to permanent `fallback` if exhausted.
- **Reduced Motion & Mobile:** Disables Lenis interpolation, syncs `scrollMetrics` via native scroll listeners, and uses touch-tap interactions instead of hover tracking.
