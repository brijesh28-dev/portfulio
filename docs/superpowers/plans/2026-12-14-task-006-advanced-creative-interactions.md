# TASK 006 — Advanced Creative Interactions & Visual Transformation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the six-section portfolio from a single-sculpture demo into a section-aware interactive exhibition with distinct geometries, GPU particle morphing, shader-driven exhibition previews, three interactive Playground artworks, a minimal closing ring, bidirectional scroll choreography, and an upgraded `review:publish` pipeline.

**Architecture:** A centralized `sceneDirector.ts` maps each section (`arrival`..`connection`) and local scroll progress (`0..1`) to object visibility, geometry (`loop-a`, `parametric`, `closing-ring`), material, scale, position, camera pose, lighting mood, background tone, and particle morph target. `LivingMatterParticles.tsx` morphs between 4 spatial formations (`torus`, `helix`, `lattice`, `orbital`) in the vertex shader. DOM sections use deliberate negative space and non-overlapping bays across desktop, tablet, and mobile.

**Tech Stack:** React 19, TypeScript (strict), Three.js / R3F / Drei, GLSL, GSAP ScrollTrigger + Lenis, Motion, Tailwind CSS v4, Vitest, Playwright.

**Spec:** User Request — TASK 006 Advanced Creative Interactions & Visual Transformation.

---

### Task 1: Centralized Scene Director & State
- **Files:** Create `src/experience/sceneDirector.ts`, `src/experience/sceneDirector.test.ts`; modify `src/state/useAppStore.ts`.
- **Steps:** Define `SectionSceneDirective` for all 6 sections, `directorMetrics` (`activeSection`, `localProgress`, `direction`), and store `playgroundArtwork` (`'harmonic' | 'optical' | 'parametric'`). Write and run unit tests.

### Task 2: Procedural Geometries (Parametric Form & Closing Ring) + GPU Particle Morphing
- **Files:** Modify `src/experience/geometry/livingMatterGeometries.ts`, `src/experience/LivingMatterParticles.tsx`, `src/experience/LivingMatterSculpture.tsx`, `src/experience/CameraRig.tsx`, `src/experience/LightingRig.tsx`, `src/experience/LivingMatterScene.tsx`.
- **Steps:** Add `parametric` and `closing-ring` procedural geometries; add 4-target GPU vertex morphing (`aTarget1..3`) to `LivingMatterParticles.tsx`; wire `sceneDirector` into `CameraRig`, `LightingRig`, `LivingMatterSculpture`, and `LivingMatterScene`.

### Task 3: Six-Section Visual Overhaul & Collision-Free Layout
- **Files:** Modify `src/sections/DigitalMatterHeroSection.tsx`, `src/sections/IdentitySection.tsx`, `src/sections/ExhibitionSection.tsx`, `src/sections/CapabilitiesSection.tsx`, `src/sections/PlaygroundSection.tsx`, `src/sections/ConnectionSection.tsx`, `src/pages/HomePage.tsx`; create `src/components/ui/ExhibitionPlate.tsx`.
- **Steps:** Fix mobile Arrival cropping; make Identity typography dominant with bidirectional GSAP animation; build shader-driven Exhibition plates + forward/reverse controls; wire Capabilities clusters to GPU particle morphs; replace Playground dev sliders with 3 interactive artworks (`Harmonic Field`, `Optical Matter`, `Parametric Form`); update Connection with minimal closing ring framing and honest static contact UI.

### Task 4: Upgraded `review:publish`, Bidirectional E2E Tests & `.ai/` Handoff
- **Files:** Modify `scripts/review-publish.mjs`, `tests/e2e/foundation.spec.ts`, `.ai/TASK.md`, `.ai/DECISIONS.md`, `.ai/REVIEW.md`, `.ai/STATUS.json`, `.ai/REPORT.md`.
- **Steps:** Wait for camera/section settle in `review:publish`, capture desktop + mobile screenshots for all 6 sections, generate `contact-sheet.png` + short interaction `.webm` video + hardware/SwiftShader performance report, upload ZIP to `Portfulio/Reviews` on Google Drive, run full verification gate, and commit/push.
