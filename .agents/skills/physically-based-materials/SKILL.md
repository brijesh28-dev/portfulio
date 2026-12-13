---
name: physically-based-materials
description: >-
  Use when authoring metallic, glass, refractive, or custom physical materials
  (MeshPhysicalMaterial, MeshTransmissionMaterial, PMREM lighting) in R3F.
---

# Physically Based Materials

## Actionable Rules

1. **PMREM Environment Discipline**: Supply a single lightweight procedural or HDR environment map via `@react-three/drei` `<Environment>` with bounded resolution (`128`–`256`) so metallic and refractive surfaces reflect cleanly without large HDR downloads.
2. **Gate Transmission & Dispersion**: `MeshTransmissionMaterial` / multi-pass refraction is expensive on mobile; restrict transmission resolution and samples by `QualityTier`, and fall back to standard `MeshPhysicalMaterial` or `MeshStandardMaterial` on `low` tier.
3. **Tone Mapping & Color Space**: Keep `THREE.ACESFilmicToneMapping` (default in R3F) and `SRGBColorSpace` consistent across custom shaders and PBR meshes.

## Common Mistakes

- Rendering multiple `MeshTransmissionMaterial` objects with high `samples` and full-screen `resolution` simultaneously on mobile.
- Using pure `#000000` or `#ffffff` albedo values that break PBR energy conservation.

## Validation Requirements

- Verify fallback materials render cleanly on `low` tier without transmission passes.
- Verify zero shader compilation warnings across ANGLE/SwiftShader in Playwright.
