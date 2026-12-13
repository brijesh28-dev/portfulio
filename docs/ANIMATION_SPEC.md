# Animation & Scroll Specification

## Single Scroll Engine Architecture

This project enforces **one** scroll engine across the entire application:

- **Provider**: `SmoothScrollProvider` (`src/animation/SmoothScrollProvider.tsx`) mounts a single root `<ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>`.
- **Frame Loop**: `gsap.ticker` drives `lenis.raf(time * 1000)` with `gsap.ticker.lagSmoothing(0)`.
- **ScrollTrigger Sync**: `useLenis` updates `scrollMetrics` (`src/animation/scrollState.ts`) and triggers `ScrollTrigger.update()`.
- **Reduced Motion Bypass**: When `useAppStore.reducedMotion` is `true`, `SmoothScrollProvider` renders children directly without Lenis interpolation, and `index.css` collapses CSS animation/transition durations.

## Animation Engine Ownership Matrix

To prevent fighting tweens and layout jitter, each library has a strict non-overlapping scope:

| Engine | Owned Scope | Forbidden Scope |
| :--- | :--- | :--- |
| **GSAP + ScrollTrigger** (`@gsap/react`) | Scroll-scrubbed timelines, pinned sequences, section reveal choreography via `useGSAP` | Never animate the same element properties controlled by `motion/react` |
| **Motion** (`motion/react`) | Declarative mount/unmount presence, hover/tap UI micro-interactions inside `<MotionConfig reducedMotion="user">` | Scroll-driven 3D scene loops or continuous scroll hijacking |
| **R3F `useFrame`** | 3D camera, mesh transforms, particle/shader uniforms (`delta` clamped to `<= 0.05s`) | React `setState` calls or direct DOM layout mutations |
| **Lenis** | Smooth wheel/touch scroll physics synced to `gsap.ticker` | Independent `requestAnimationFrame` loop (`autoRaf` must remain `false`) |

## Cleanup Rules

- All GSAP animations inside React components must use `useGSAP(..., { scope })` from `src/animation/gsapRegistry.ts` so `context.revert()` clears timelines and `ScrollTrigger` instances on unmount.
- Reduced-motion media query listeners in `AppProviders.tsx` and GSAP ticker callbacks in `SmoothScrollProvider.tsx` must unregister on unmount.
