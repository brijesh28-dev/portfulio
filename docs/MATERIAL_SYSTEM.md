# Physical Material System

Implemented in `src/experience/materials/LivingMatterMaterial.tsx` and `src/shaders/matter/fresnelFallback.glsl.ts`.

---

## 1. Material Modes

| Code | Mode | `ultra` / `high` Implementation | `medium` / `low` Implementation |
| :--- | :--- | :--- | :--- |
| **MAT-01 (`glass`)** | Optical Glass | Drei `MeshTransmissionMaterial` (`transmission: 0.96`, `thickness: 0.85`, `ior: 1.48`, `chromaticAberration: 0.1 / 0.06`, `resolution: 512 / 256`, `samples: 6 / 4`). | Single-pass custom GLSL Fresnel shader (`fresnelFallback.glsl.ts`) providing a clean translucent rim look without claiming multi-pass refraction. |
| **MAT-02 (`metal`)** | Polished Liquid Metal | `MeshPhysicalMaterial` (`metalness: 0.98`, `roughness: 0.09`, `clearcoat: 0.75`, `envMapIntensity: 1.45`) with chained `onBeforeCompile` Simplex deformation. | Same `MeshPhysicalMaterial` on `medium`; single-pass liquid-chrome Fresnel shader on `low`. |
| **MAT-03 (`hybrid`)** | Hybrid Translucent | `MeshPhysicalMaterial` (`#202226`, `metalness: 0.42`, `roughness: 0.16`, `transmission: 0.42`, `iridescence: 0.55`, `clearcoat: 0.65`). | `transmission: 0` on `medium`; single-pass Carbon + Signal Fresnel shader on `low`. |

---

## 2. Studio PMREM & Lighting (`LightingRig.tsx`)

- **Zero External HDR Fetches:** Uses `<Environment resolution={128} frames={1}>` with procedural `<Lightformer>` panels (`#FFFFFF` key rect, `#EAE8E1` fill rect, `#C4F82A` Signal rim ring, `#111111` ground bounce).
- **Presets:** Supports `editorial` (default), `studio`, and `high-contrast` in the dev-only `/lab` route.
- **Shader Chaining Safety:** `applyLivingMatterDisplacement()` uses a `WeakSet<THREE.Material>` and source-guard check so React 19 `StrictMode` double-invocation never injects duplicate GLSL uniforms or functions.
