---
name: cinematic-camera-direction
description: >-
  Use when designing scroll-driven camera rigs, section waypoints, damped parallax,
  or camera transitions in src/experience/.
---

# Cinematic Camera Direction

## Actionable Rules

1. **Single Authoritative Camera Rig**: Control the active R3F camera from one dedicated rig component reading `scrollMetrics.progress` (`src/animation/scrollState.ts`) and passive pointer coordinates.
2. **Damped Interpolation**: Use `THREE.MathUtils.damp` with clamped `delta <= 0.05` for position and `lookAt` target smoothing so camera motion feels weighted and frame-rate independent.
3. **No Camera Traps**: Camera rigs must follow scroll progress and subtle pointer offsets without locking scroll or hijacking user navigation.
4. **Reduced Motion Snap**: Under `reducedMotion`, snap directly to the section's resting camera pose using `frameloop="demand"` + `invalidate()`.

## Common Mistakes

- Combining `<OrbitControls>` with a scroll-driven camera rig without disabling conflicting controls.
- Allocating new `THREE.Vector3` instances inside `useFrame` for `lookAt` interpolation.

## Validation Requirements

- Verify camera transitions cleanly across scroll progress `0..1` and snaps under `reducedMotion`.
