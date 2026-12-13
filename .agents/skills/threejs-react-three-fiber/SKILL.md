---
name: threejs-react-three-fiber
description: >-
  Use when creating or modifying Three.js scenes, React Three Fiber Canvas setups,
  geometries, materials, lights, or postprocessing effects in src/experience/.
---

# Three.js & React Three Fiber

## Actionable Rules

1. **Independent Lazy Canvas Boundary**: Keep `<Canvas>` isolated in `src/experience/SceneCanvas.tsx` and lazy-loaded via `React.lazy` in `App.tsx` so semantic HTML renders without waiting for `three-vendor`.
2. **WebGL 2 Only**: Probe `webgl2` exclusively in `useWebGLSupport.ts` and immediately release the temporary probe context via `WEBGL_lose_context.loseContext()`.
3. **Preserve Canvas During Recoverable Context Loss**: Never unmount `<Canvas>` on `webglcontextlost` before recovery completes. Render the fallback overlay above the preserved canvas, run a bounded recovery timeout with max retry limits, and only enter permanent fallback if retries exhaust.
4. **Explicit Resource Ownership**: Declarative JSX Three.js resources (`<shaderMaterial>`, `<meshStandardMaterial>`, geometries) are owned and disposed by R3F—do not manually dispose them. Use `disposeMaterial(mat, { disposeTextures, sharedTextures })` only for imperatively created resources, never disposing shared textures.
5. **No React State in `useFrame` & Clamped Delta**: Clamp `delta` (`Math.min(rawDelta, 0.05)`) and mutate Three.js refs/uniforms directly inside `useFrame`.
6. **Demand & Visibility Frameloop**: Use `frameloop="never"` when `document.visibilityState === 'hidden'`, `frameloop="demand"` when `reducedMotion` is enabled (calling `invalidate()` on state changes), and `frameloop="always"` otherwise.

## Implementation Patterns

- **Declarative Shader Ref**:
  ```tsx
  <shaderMaterial ref={shaderRef} uniforms={uniforms} vertexShader={vs} fragmentShader={fs} />
  ```
  Mutate `shaderRef.current.uniforms.uTime.value += delta` in `useFrame` (React Compiler compliant).

## Common Mistakes

- Unmounting `<Canvas>` inside `if (webglContextLost) return fallback`, preventing `webglcontextrestored` from firing.
- Disposing shared textures when cleaning up a single material.
- Accepting WebGL 1 in support checks when Three.js r187+ requires WebGL 2.

## Validation Requirements

- Run `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run test:e2e`.
- Verify `WEBGL_lose_context` loss/recovery and zero shader/console errors in Playwright.
