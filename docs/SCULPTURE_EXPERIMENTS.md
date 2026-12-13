# Sculpture Experiments — Refined Loop Variations (TASK 004)

Three refined, intentionally designed Loop variations in `src/experience/geometry/livingMatterGeometries.ts`, paired with low-frequency coherent surface deformation (`src/shaders/common/simplex3d.glsl.ts`).

---

## 1. Three Refined Loop Forms

| ID | Name | Geometric Construction | Visual Character |
| :--- | :--- | :--- | :--- |
| **`loop-a`** | **Continuous Möbius Loop** | Smooth closed elliptical-harmonic spine (`x = 1.16 cos(u) + 0.14 cos(2u)`, `y = 0.92 sin(u) + 0.16 sin(2u)`, `z = 0.38 sin(2u)`) with elliptical cross-section (`0.33 × 0.15`) and `1.0` continuous twist. | Clean infinity-band silhouette with generous negative space and uninterrupted highlights. |
| **`loop-b`** | **Twisted Asymmetric Tension** | Asymmetric closed curve with modulated thickness (`0.16 + 0.15 * (0.5 + 0.5 sin(u - 0.7))`) and `1.5` smooth twists. | Deliberate weighted sweep on one side tapering to a taut sculpted arc. |
| **`loop-c`** | **Fluid Organic Branching** | Primary loop merged (`mergeGeometries`) with a secondary bridging organic arch (`0.5` twist) and coherent thickness modulation. | Interconnected dual-arch silhouette with clean negative space. |

---

## 2. Coherent Deformation & Normal Stability

- **Reduced High-Frequency Noise:** `livingMatterDisplace()` uses low-frequency 3D Simplex (`pos * 0.58`) + smooth directional `sin(...)` flow wave so surfaces undulate like liquid obsidian/glass rather than crumpled foil.
- **Localized Pointer Disturbance:** Pre-allocated `THREE.Raycaster` + `worldToLocal()` maps pointer hits to `uPointer` (`vec3`) with an exponential ripple (`exp(-dist * 1.85)`).
- **Stable Normals:** Finite-difference tangent sampling (`lmEps = 0.05`) recomputes `objectNormal` cleanly across all 3 variations.
