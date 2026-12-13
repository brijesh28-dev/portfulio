# Project Progress

## TASK 003 — DIGITAL MATTER: Interactive 3D Experience Engine

**Status:** Complete (awaiting architect visual & technical review before TASK 004)  
**Branch:** `main`  
**Commit Message:** `feat: build living matter interactive experience prototype`

---

### Completed Deliverables

1. **Persistent Experience Engine (`src/experience/`)**
   - Extended `SceneCanvas` with `LivingMatterScene`, `CameraRig`, `LightingRig`, shared `pointerState`, and `TelemetryCollector`.
   - Preserved all TASK 002 hardening (`BUG-001` through `BUG-006`): WebGL 2-only probe + context release, preserved `<Canvas>` during context loss + recovery retries, memoized `glConfig`/`cameraConfig`, `frameloop="never"|"demand"|"always"`, R3F declarative ownership, and `scrollMetrics` parity.

2. **Three Procedural Geometry Variations (`src/experience/geometry/livingMatterGeometries.ts`)**
   - **VAR-A (`loop`):** Twisted organic loop (parametric trefoil-elliptical tube).
   - **VAR-B (`ribbon`):** Folded fluid ribbon (asymmetric figure-8 lemniscate).
   - **VAR-C (`cellular`):** Welded (`mergeVertices`) icosahedral cellular shell with coherent cavities/ridges.

3. **Three Physical Material Modes (`src/experience/materials/LivingMatterMaterial.tsx`)**
   - **MAT-01 (`glass`):** `MeshTransmissionMaterial` with chromatic dispersion on `high`/`ultra`; honest single-pass Fresnel shader fallback on `medium`/`low`.
   - **MAT-02 (`metal`):** Polished liquid metal (`MeshPhysicalMaterial`) with procedural studio PMREM `<Lightformer>` reflections.
   - **MAT-03 (`hybrid`):** Hybrid translucent dark obsidian-titanium with subtle metallic edge sheen.
   - Shared `applyLivingMatterDisplacement()` (`WeakSet`-guarded against `StrictMode` double-wrapping) provides 3D Simplex noise + pointer-ripple deformation and finite-difference normals.

4. **Visual Prototype & Dev-Only `/lab`**
   - Production hero (`/`): Paper `#EAE8E1`, Carbon `#111111`, Signal `#C4F82A`, `Space Grotesk` + `JetBrains Mono`, oversized `DIGITAL MATTER` display headline, asymmetrical composition, and scroll choreography section.
   - Dev-only `/lab` (`import.meta.env.DEV`): Interactive comparison of all 9 geometry/material combinations, shader sliders, framing/environment/DPR/tier overrides, and live GPU telemetry.

### Remaining Technical Limitations

- Software SwiftShader in headless Playwright runs `ultra`/`high` transmission/postprocessing at `2–4 FPS` (CPU rasterization); hardware GPU 60 FPS benchmarking in a desktop browser remains to be measured manually.
- Full 6-section portfolio content is deferred to TASK 004 per execution boundary.
