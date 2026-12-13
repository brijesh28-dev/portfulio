---
name: gsap-scroll-animation
description: >-
  Use when configuring Lenis smooth scrolling, GSAP timelines, ScrollTrigger,
  or useGSAP hooks in src/animation/ or page sections.
---

# GSAP & Scroll Animation

## Actionable Rules

1. **Single Scroll Engine**: Use a single root `Lenis` instance (`lenis/react`) configured with `autoRaf: false` and driven exclusively by `gsap.ticker` inside `src/animation/SmoothScrollProvider.tsx`.
2. **Synchronize ScrollTrigger**: Call `ScrollTrigger.update` via `useLenis(ScrollTrigger.update)` and disable `gsap.ticker.lagSmoothing(0)` so scrubbed timelines never drift from Lenis.
3. **Scope & Revert with `useGSAP`**: Always use `useGSAP(..., { scope: containerRef })` from `@gsap/react` (registered once in `src/animation/gsapRegistry.ts`) so GSAP contexts revert cleanly on unmount and route changes.
4. **Respect `prefers-reduced-motion`**: Use `gsap.matchMedia()` (`"(prefers-reduced-motion: no-preference)"`) to gate scroll scrubs and kinetic reveals, and bypass Lenis smooth interpolation when reduced motion is enabled.
5. **No Competing Property Control**: Never let GSAP and Motion (`motion/react`) animate the same DOM element's `transform` or `opacity` simultaneously.

## Implementation Patterns

- **Centralized Registration**: Register `ScrollTrigger` and `useGSAP` once in `src/animation/gsapRegistry.ts` and import from there.
- **Scroll-to-3D Bridge**: Write normalized scroll progress (`0..1`) into a transient mutable ref or Zustand action throttled outside React render loops, and let R3F read it inside `useFrame`.

## Common Mistakes

- Leaving `autoRaf: true` on `<ReactLenis>` while also calling `lenis.raf()` on `gsap.ticker` (double-ticks Lenis every frame).
- Calling `gsap.to()` inside raw `useEffect` without `gsap.context().revert()`, leaking `ScrollTrigger` instances across React StrictMode double-mounts.
- Pinning huge sections without testing mobile viewport height changes (`100dvh` vs `100vh`) or keyboard focus scrolling.

## Validation Requirements

- Verify `ScrollTrigger.getAll()` leaves zero stale triggers after route navigation in tests.
- Verify in Playwright that `window.scrollY` advances smoothly and normal scroll is never locked.
