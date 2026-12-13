---
name: responsive-accessible-development
description: >-
  Use when implementing layouts, navigation, typography, reduced-motion handling,
  non-WebGL fallbacks, or keyboard/screen-reader accessibility.
---

# Responsive & Accessible Development

## Actionable Rules

1. **Reduced Motion First**: Always subscribe to `(prefers-reduced-motion: reduce)` in Zustand (`useAppStore`), wrap the app in `<MotionConfig reducedMotion="user">`, disable Lenis smooth interpolation when active, and freeze/minimize continuous 3D motion.
2. **Non-WebGL Fallback**: Detect WebGL availability (`useWebGLSupport`) and wrap `<Canvas>` in an ErrorBoundary so devices without WebGL receive a clean, high-contrast fallback UI with full page functionality.
3. **Keyboard & Landmark Semantics**: Use semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`), maintain a single `<h1>` per page, provide a skip-to-content link, and preserve visible `:focus-visible` outlines.
4. **Responsive Viewport Units**: Prefer `min-h-dvh` over `100vh` for full-bleed sections so mobile browser chrome does not clip content, and ensure readable fluid typography (`clamp(...)` or responsive Tailwind scales).
5. **Contrast & Legibility**: Guarantee WCAG AA contrast (4.5:1 body, 3:1 large text) over any 3D canvas backdrop using surface scrims or solid/translucent backing panels.

## Implementation Patterns

- **Aria-Hidden Canvas**: Mark decorative 3D canvas containers `aria-hidden="true"` so screen readers focus on the semantic DOM experience.
- **Media Query Listener**: Listen to `MediaQueryList.addEventListener('change', ...)` in root providers so live OS reduced-motion toggles apply immediately without page reload.

## Common Mistakes

- Suppressing focus rings (`outline-none`) without providing a `:focus-visible` replacement.
- Placing critical project information exclusively inside WebGL `<canvas>` text with no DOM equivalent.
- Using `user-scalable=no` in viewport meta tags (blocks accessibility zoom).

## Validation Requirements

- Run Vitest DOM tests verifying `FallbackBanner` renders when WebGL is disabled and reduced-motion state updates cleanly.
- Verify in Playwright across desktop and mobile viewports that no horizontal overflow occurs (`document.documentElement.scrollWidth <= window.innerWidth`).
