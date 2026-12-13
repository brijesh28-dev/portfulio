# Physical Material System (TASK 004)

Implemented in `src/experience/materials/LivingMatterMaterial.tsx` and `src/experience/LightingRig.tsx`.

---

## 1. Material Modes

- **Primary — Obsidian-Titanium Hybrid (`hybrid`):** `MeshPhysicalMaterial` (`#1b1c20`, `metalness: 0.68`, `roughness: 0.14`, `clearcoat: 0.85`, `clearcoatRoughness: 0.08`, `iridescence: 0.28`, `envMapIntensity: 1.65`) catching broad studio strip reflections without looking like black plastic.
- **Secondary — Clear Optical Glass (`glass`):** Drei `MeshTransmissionMaterial` (`transmission: 0.98`, `thickness: 0.62`, `roughness: 0.03`, `ior: 1.45`, `chromaticAberration: 0.03 / 0.045`, `attenuationDistance: 5.0`, `background: #eae8e1`) on `high`/`ultra`; single-pass Fresnel fallback on `medium`/`low`.
- **Lab Comparison — Liquid Titanium (`metal`):** `MeshPhysicalMaterial` (`#cfd3da`, `metalness: 0.98`, `roughness: 0.07`, `clearcoat: 0.65`).

## 2. Broad Studio Strip Lighting (`LightingRig.tsx`)

- Procedural `<Environment resolution={256} frames={1}>` with wide overhead softbox strip, vertical right key strip, cool-titanium left fill strip, rear glass-rim strip, and Carbon `#111111` negative-fill floor.
- Signal `#C4F82A` directional rim reduced to `0.12–0.25` so Signal remains a subtle editorial UI accent rather than dominating reflections.
