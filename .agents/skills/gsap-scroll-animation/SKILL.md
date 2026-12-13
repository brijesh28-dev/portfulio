---
name: gsap-scroll-animation
description: >-
  Use when configuring Lenis smooth scrolling, GSAP timelines, ScrollTrigger,
  or useGSAP hooks in src/animation/ or page sections.
---

# GSAP & Scroll Animation

## Actionable Rules

1. **Single Authoritative Scroll State**: `scrollMetrics` in `src/animation/scrollState.ts` (`{ progress, velocity, scrollY, limit, source }`) is the sole high-frequency scroll source. Never duplicate `scrollProgress` in React/Zustand state.
2. **Single Scroll Engine**: Run a single root `<ReactLenis root options={{ autoRaf: false }}>` driven by `gsap.ticker` with `gsap.ticker.lagSmoothing(0)`.
3. **Reduced-Motion Native Scroll Parity**: When `reducedMotion` is enabled and Lenis is bypassed, attach passive `scroll` and `resize` listeners calling `syncNativeScrollMetrics()` and `ScrollTrigger.update()` so scroll-linked 3D/GSAP consumers stay accurate.
4. **Scope & Revert with `useGSAP`**: Use `useGSAP(..., { scope })` from `src/animation/gsapRegistry.ts` for automatic cleanup on unmount.
5. **No Competing Property Control**: Never let GSAP and `motion/react` animate the same DOM element's `transform` or `opacity`.

## Implementation Patterns

- **3D Scroll Reading**: Read `scrollMetrics.progress` directly inside R3F `useFrame`—zero React re-renders per scroll frame.

## Common Mistakes

- Storing scroll progress in Zustand and triggering 60fps React re-renders.
- Bypassing Lenis under `reducedMotion` without syncing `scrollMetrics` from native `window.scrollY`.

## Validation Requirements

- Verify `syncNativeScrollMetrics()` in Vitest (`scrollState.test.ts`).
- Verify real wheel scrolling (`page.mouse.wheel`) advances `window.scrollY` in Playwright.
