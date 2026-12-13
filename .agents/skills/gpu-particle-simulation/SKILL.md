---
name: gpu-particle-simulation
description: >-
  Use when building instanced particle systems, GPGPU ping-pong FBO simulations,
  or point-cloud morphing in Three.js / R3F.
---

# GPU Particle Simulation

## Actionable Rules

1. **Single Draw Call**: Use `THREE.InstancedMesh` or `THREE.Points` with custom `ShaderMaterial`; never render individual `<mesh>` nodes per particle.
2. **Ping-Pong FBO Ownership**: When using `WebGLRenderTarget` pairs for GPGPU position/velocity textures, dispose both render targets and simulation materials explicitly on unmount.
3. **Adaptive Particle Counts**: Scale particle counts by `QualityTier` (e.g., `low`: 1.5k, `medium`: 4k, `high`: 10k, `ultra`: 20k) and freeze simulation time under `reducedMotion`.
4. **Half-Float Fallback Check**: Verify `OES_texture_float` / WebGL 2 `RGBA16F` renderability before relying on floating-point FBOs.

## Common Mistakes

- Using `FloatType` render targets without checking device support on mobile GPUs.
- Updating thousands of particle positions on the CPU every frame instead of in vertex/FBO shaders.

## Validation Requirements

- Verify frame budget (<16.6ms desktop target) and FBO cleanup on route unmount.
- Verify zero WebGL framebuffer completeness errors in Playwright.
