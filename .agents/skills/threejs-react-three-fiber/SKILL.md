---
name: threejs-react-three-fiber
description: >-
  Use when creating or modifying Three.js scenes, React Three Fiber Canvas setups,
  geometries, materials, lights, or postprocessing effects in src/experience/.
---

# Three.js & React Three Fiber

## Actionable Rules

1. **Independent Canvas Boundary**: Keep `<Canvas>` mounted inside `src/experience/SceneCanvas.tsx` wrapped in a dedicated React ErrorBoundary and WebGL support gate (`useWebGLSupport`).
2. **No React State in `useFrame`**: Never call `setState` or Zustand `set` inside `useFrame`. Mutate Three.js object refs or shader uniforms directly inside `useFrame((_, delta) => ...)`.
3. **Clamp Frame Delta**: Always clamp `delta` (`Math.min(delta, 0.05)`) in `useFrame` so tab switches or frame hiccups do not cause huge simulation jumps.
4. **Explicit Resource Disposal**: Any imperatively created `BufferGeometry`, `Material`, `Texture`, or `WebGLRenderTarget` must be disposed on unmount using `src/experience/utils/dispose.ts`.
5. **Version-Matched R3F Stack**: This project runs React 19 with `@react-three/fiber` v9, `@react-three/drei` v10, and `@react-three/postprocessing` v3. Do not import legacy v8/React-18 patterns.

## Implementation Patterns

- **Frame-Rate Independent Motion**:
  ```tsx
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    if (!meshRef.current || reducedMotion) return
    meshRef.current.rotation.y += delta * 0.35
  })
  ```
- **Context Loss Recovery**: Listen for `webglcontextlost` (call `event.preventDefault()`) and `webglcontextrestored` on `gl.domElement` inside `onCreated` to surface graceful fallback UI if the GPU context drops.

## Common Mistakes

- Allocating `new THREE.Vector3()`, `new THREE.Color()`, or `new THREE.Matrix4()` inside `useFrame` (causes GC spikes). Pre-allocate module or `useMemo` scratch objects.
- Mounting multiple `<Canvas>` instances across routes when a single persistent canvas with scene switching suffices.
- Forgetting `dpr` clamping, causing 4K/Retina mobile devices to render at `dpr=3+` and drop frames.

## Validation Requirements

- Run `npm run typecheck` and `npm run build` after any 3D change.
- Verify in Playwright (`npm run test:e2e`) that `<canvas>` mounts with non-zero bounding box (`width > 0 && height > 0`) and zero WebGL/console errors.
- Test the non-WebGL fallback path in Vitest (`SceneCanvas` renders accessible fallback when WebGL is unavailable).
