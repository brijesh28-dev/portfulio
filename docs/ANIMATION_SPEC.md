# Animation & Scroll Specification

## Single Authoritative Scroll State (BUG-006)

- **Authoritative Source:** `scrollMetrics` in `src/animation/scrollState.ts` (`{ progress, velocity, scrollY, limit, source: 'lenis' | 'native' }`).
- **Zero Per-Frame React Re-renders:** Scroll progress is never stored in Zustand or React state; 3D `useFrame` loops read `scrollMetrics.progress` directly.
- **Dual-Mode Parity (`SmoothScrollProvider.tsx`):**
  - **Standard Mode:** Single root `<ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>` driven by `gsap.ticker` (`lagSmoothing(0)`). `useLenis` updates `scrollMetrics` (`source: 'lenis'`) and invokes `ScrollTrigger.update()`.
  - **Reduced-Motion Mode:** Lenis is bypassed; passive `window` `scroll` and `resize` listeners call `syncNativeScrollMetrics()` (`source: 'native'`) and `ScrollTrigger.update()` so scroll-linked triggers remain consistent.

## Animation Engine Ownership Matrix

| Engine | Owned Scope | Forbidden Scope |
| :--- | :--- | :--- |
| **GSAP + ScrollTrigger** (`@gsap/react`) | Scroll-scrubbed timelines, section reveal choreography via `useGSAP` | Animating elements/properties already owned by `motion/react` |
| **Motion** (`motion/react`) | Declarative mount/unmount presence, hover/tap UI transitions inside `<MotionConfig reducedMotion="user">` | Scroll-driven 3D scene loops or scroll hijacking |
| **R3F `useFrame`** | 3D camera, mesh transforms, shader uniforms (`delta <= 0.05s`) | React `setState` calls or direct DOM layout mutations |
| **Lenis** | Smooth wheel/touch scroll physics synced to `gsap.ticker` | Independent `requestAnimationFrame` loop (`autoRaf` must remain `false`) |

## Planned Section-to-Section Choreography (Phase 003+)

- **01 Arrival -> 02 Identity:** Camera pulls back smoothly along `scrollMetrics.progress` while *Living Matter* displacement amplitude dampens and editorial typography enters.
- **02 Identity -> 03 Exhibition:** Scroll aligns camera to spatial gallery axis; hovering/focusing a project updates shader plane displacement without trapping page scroll.
- **03 Exhibition -> 04 Capabilities:** Geometry transitions into an orbital node constellation; keyboard tabs sync active node focus.
- **05 Playground -> 06 Connection:** Interactive demos remain opt-in; footer settles into a calm, low-frequency resting horizon.
