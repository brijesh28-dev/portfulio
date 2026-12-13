---
name: glsl-shader-engineering
description: >-
  Use when writing, organizing, or debugging GLSL vertex/fragment shaders,
  ShaderMaterial uniforms, or postprocessing passes in src/shaders/.
---

# GLSL Shader Engineering

## Actionable Rules

1. **Centralize Shaders in `src/shaders/`**: Store reusable GLSL chunks under `src/shaders/common/` and effect shaders under dedicated subdirectories with typed uniform interfaces.
2. **Respect Precision & WebGL2 Compatibility**: Keep fragment math explicit (`float` literals like `0.0`, `1.0`—never implicit int-to-float casts) and clamp `pow()` bases with `max(base, 0.0001)` to prevent `NaN` artifacts on mobile GPUs.
3. **Mutate Uniforms by Reference**: Update `material.uniforms.uTime.value` in `useFrame` rather than recreating `uniforms` objects or `ShaderMaterial` instances on render.
4. **Reduced Motion Uniforms**: Expose a `uMotionScale` (0.0 when `reducedMotion` is true, 1.0 otherwise) or freeze `uTime` advancement when reduced motion is active.
5. **Dispose Materials on Unmount**: Always call `material.dispose()` in `useEffect` cleanup for custom `ShaderMaterial` instances.

## Implementation Patterns

- **Typed Uniform Factory**:
  - Define an explicit TypeScript `Uniforms` interface alongside each shader module so `useFrame` updates remain type-safe.
  - Keep `uTime`, `uResolution`, and `uPixelRatio` standardized across shaders.
- **Safe Smoothstep & Branching**: Prefer `smoothstep`, `mix`, and `step` over dynamic `if` branches in fragment shaders where possible.

## Common Mistakes

- Using integer literals (`0`, `1`, `2`) in float expressions (`x * 2` fails GLSL ES compilation on strict drivers; use `2.0`).
- Passing un-normalized coordinates without aspect-ratio correction (`uv.x *= uResolution.x / uResolution.y`).
- Leaving debug `NaN` / `discard` paths untested across ANGLE/SwiftShader and mobile GPUs.

## Validation Requirements

- Verify shader compilation with zero WebGL warnings or `THREE.WebGLProgram: Shader Error` messages in Playwright Chromium console output.
- Confirm `npm run typecheck` passes for all shader uniform wrappers.
