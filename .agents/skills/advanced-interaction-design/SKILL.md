---
name: advanced-interaction-design
description: >-
  Use when designing or implementing pointer tracking, magnetic controls, 3D raycasting,
  micro-interactions, or route transitions in this portfolio.
---

# Advanced Interaction Design

## Actionable Rules

1. **Animation Ownership Boundaries**:
   - `motion/react`: UI micro-interactions (buttons, cards, drawers, route shells) inside `<MotionConfig reducedMotion="user">`.
   - `gsap` + `ScrollTrigger`: Scroll-choreographed timelines and section sequences.
   - R3F `useFrame`: 3D mesh/camera/shader interpolation.
   Never assign two engines to the same CSS or Three.js property.
2. **Coarse Pointer Awareness**: Disable hover-only magnetic effects and custom pointer cursors when `(pointer: coarse)` or `(hover: none)` matches; touch users must get immediate, clear tap feedback.
3. **Non-Blocking 3D Interaction**: Keep the background `<Canvas>` non-blocking (`pointer-events-none`) for standard document browsing; enable pointer raycasting only on explicit interactive 3D targets or via normalized window pointer coordinates.
4. **Input Smoothness**: Damp pointer-driven parallax/camera offsets inside `useFrame` with `THREE.MathUtils.damp(current, target, lambda, delta)` so pointer spikes feel weighted and frame-rate independent.
5. **Cleanup Listeners**: Remove any `pointermove`, `resize`, or `keydown` listeners on unmount.

## Implementation Patterns

- **Pointer Coordinates Without Re-renders**: Store normalized `(-1..1)` pointer coordinates in a module-level or ref-backed mutable object updated by a passive `pointermove` listener; read directly in `useFrame`.
- **Keyboard Parity**: Every interactive 3D showcase item or trigger must have a corresponding focusable DOM button/link with visible `:focus-visible` styling.

## Common Mistakes

- Attaching `onMouseMove` React handlers that call `setState` at 120Hz.
- Using `pointer-events-auto` on a full-screen overlay `<Canvas>`, swallowing clicks and text selection on DOM content beneath/above.
- Relying exclusively on hover states to reveal essential navigation or project details.

## Validation Requirements

- Verify pointer and keyboard interactions do not trigger React render loops or console warnings.
- Verify links, buttons, and text selection work normally over the 3D scene in Playwright.
