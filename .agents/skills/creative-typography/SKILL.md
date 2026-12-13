---
name: creative-typography
description: >-
  Use when implementing oversized grotesk display typography, monospace metadata,
  editorial grids, or kinetic text reveals in src/sections/ and src/components/.
---

# Creative Typography

## Actionable Rules

1. **Design System Discipline**: Follow `docs/DESIGN_SYSTEM.md` (Experimental Editorial Futurism: Carbon `#111111`, Paper `#EAE8E1`, Titanium `#96999F`, Signal `#C4F82A`, White `#FFFFFF`) and sharp-cornered asymmetrical editorial grids.
2. **Fluid Scale & Line Height**: Use `clamp(...)` for display headlines (`h1`–`h2`) with tight tracking (`-0.03em`) and controlled line-height (`0.95`–`1.05`), paired with crisp uppercase monospace technical metadata.
3. **Accessible Kinetic Text**: Split-character or masked text reveals must keep full readable text accessible to screen readers (`aria-label` on the parent heading and `aria-hidden="true"` on decorative split spans) and render statically when `reducedMotion` is true.
4. **Font Loading Hygiene**: Preload/host properly licensed SIL OFL fonts cleanly (`font-display: swap`) to avoid invisible text (`FOIT`).

## Common Mistakes

- Splitting `<h1>` into dozens of unlabelled `<span>` elements, breaking screen-reader pronunciation.
- Using generic SaaS card grids, heavy glassmorphism, or excessive rounded corners.

## Validation Requirements

- Verify accessible heading queries (`getByRole('heading', { name })`) succeed in Vitest and Playwright even when kinetic text effects are active.
- Verify WCAG AA contrast across `#111111` / `#EAE8E1` / `#FFFFFF` / `#C4F82A`.
