# Architectural Decisions — TASK 007

1. **Spatial Bounds Guard (`src/experience/spatialBounds.ts`)**: Measures the active section's `[data-sculpture-zone="true"]` DOM rect and scales/hides 3D geometry when viewport room is insufficient (and hides persistent sculpture on `/work/:slug` and `< 1024px` Identity).
2. **Machined Gunmetal-Titanium Material (`LivingMatterMaterial.tsx`)**: Increased metalness to `0.94` (`color: #343840`, `roughness: 0.16`, `clearcoat: 0.18`, `envMapIntensity: 2.1`) and reduced default deformation to `0.11` to eliminate glossy black plastic appearance.
3. **Carbon Exhibition & Distinct Plates (`ExhibitionSection.tsx`, `ExhibitionPlate.tsx`)**: Shifted Exhibition to `#111111` Carbon with `#EAE8E1` / `#C4F82A` contrast and 4 bespoke procedural canvas artworks (monolith slabs, optical caustics, harmonic lattice, brutalist diagonal bands).
4. **Accurate Scene Telemetry (`LivingMatterScene.tsx`)**: Computes active visible meshes, particle points, and glass transmission passes alongside `gl.info.render` so `EffectComposer` does not mask scene complexity as `1` triangle.
5. **Route-Level Code Splitting (`src/app/router.tsx`)**: Lazy-loaded `ProjectDetailPage` and `NotFoundPage` alongside `LabPage`.
