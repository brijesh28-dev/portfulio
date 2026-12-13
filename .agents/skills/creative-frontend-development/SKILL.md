---
name: creative-frontend-development
description: >-
  Use when architecting or implementing UI components, typography, spatial layouts,
  motion choreography, or interactive DOM layers in this 3D portfolio project.
---

# Creative Frontend Development

## Actionable Rules

1. **Decouple DOM from WebGL**: Never embed semantic page copy, navigation, or interactive form controls inside Three.js/R3F HTML overlays unless an explicit 3D anchor is required. Keep the 3D `<Canvas>` in `src/experience/` and semantic DOM sections in `src/sections/` and `src/pages/`.
2. **Respect Creative Direction**: Implement only the approved phase design tokens and visual direction in `docs/DESIGN_SYSTEM.md`. Do not invent brand styles, palettes, or final hero layouts during infrastructure phases.
3. **Single Source of Visual Tokens**: Define colors, spacing, radii, typography scales, and z-index layers in `src/styles/index.css` via Tailwind v4 `@theme` rather than scattered magic numbers.
4. **GPU-Composited Transitions Only**: Animate `transform` and `opacity` for DOM UI transitions; avoid animating `width`, `height`, `top`, `left`, or `box-shadow` on scroll.
5. **Non-Blocking Overlays**: Any decorative canvas, grain, or cursor overlay must carry `pointer-events-none` and `aria-hidden="true"` so native selection and scrolling remain intact.

## Implementation Patterns

- **Layer Stacking**:
  - `z-0`: Fixed background `<SceneCanvas />` container (`pointer-events-none` by default).
  - `z-10`: Main semantic `<main>` scrollable document flow.
  - `z-20+`: Persistent header, modal drawers, and accessible skip links.
- **Declarative UI Motion**: Use `motion/react` inside `<MotionConfig reducedMotion="user">` for hover/press micro-interactions and route/panel presence transitions.

## Common Mistakes

- Locking `overflow: hidden` on `body` during normal browsing, breaking native and Lenis scroll.
- Letting React re-render heavy component trees on high-frequency scroll or pointer events (read transient values via refs or Zustand `subscribe` instead).
- Mixing inline arbitrary hex colors across components instead of semantic tokens.

## Validation Requirements

- Run `npm run typecheck` and `npm run lint` with zero errors.
- Verify in Playwright that semantic landmarks (`main`, `header`, `h1`) exist and DOM elements remain clickable and scrollable over the `<canvas>`.
