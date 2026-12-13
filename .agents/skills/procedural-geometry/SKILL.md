---
name: procedural-geometry
description: >-
  Use when generating mathematical, parametric, or procedural 3D meshes,
  BufferGeometry attributes, or SDF-inspired surfaces in src/experience/.
---

# Procedural Geometry

## Actionable Rules

1. **Memoize & Dispose Geometry**: Generate `THREE.BufferGeometry` inside `useMemo` keyed only on structural parameters (subdivisions, topology), never per-frame. Dispose old geometries on parameter change or unmount.
2. **Pre-allocate Attribute Buffers**: For dynamic vertex updates, mutate existing `BufferAttribute` typed arrays and set `needsUpdate = true` rather than allocating new `Float32Array` buffers each frame.
3. **Prefer GPU Vertex Displacement for High Frequency**: Move continuous organic or wave deformation into GLSL vertex shaders whenever topology stays constant, reserving CPU geometry generation for structural form changes.
4. **Compute Valid Normals**: Call `geometry.computeVertexNormals()` after CPU vertex generation so physically based lighting and fresnel reflections remain accurate.

## Common Mistakes

- Rebuilding `BufferGeometry` inside `useFrame` or React render on pointer movement.
- Exceeding mobile vertex budgets (>60k vertices on `low`/`medium` tiers) when high-subdivision icosahedrons or parametric grids suffice at lower segments.

## Validation Requirements

- Verify vertex count scaling per `QualityTier` (`low` -> `ultra`).
- Verify zero `NaN` positions/normals and proper `dispose()` in unit tests.
