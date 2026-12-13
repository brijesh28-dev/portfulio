# Design System (Foundation Tokens)

> **Status:** Foundation scaffold only. Final typography pairings, brand palette, 3D art direction, and section layouts are deferred to subsequent creative phases under architect direction.

## Base Surface & Contrast Tokens

Defined in `src/styles/index.css` via Tailwind CSS v4 `@theme`:

- `--color-surface-base`: `#07080a` (deep neutral background preventing harsh pure-black OLED smearing)
- `--color-surface-elevated`: `#101218` (card/panel backing with translucency for legibility over WebGL)
- `--color-ink-primary`: `#f4f4f6` (high-contrast foreground text)
- `--color-ink-muted`: `#9ea4b3` (secondary metadata text)
- `--color-accent-primary`: `#7dd3fc` (temporary foundation indicator & focus ring)

## Typography & Layout Conventions

- **Font Stacks**: `--font-sans` system/Inter stack and `--font-mono` technical stack (custom webfont loading deferred until visual direction is approved).
- **Viewport Units**: Use `min-h-dvh` instead of `100vh` to prevent mobile address-bar clipping.
- **Layering**:
  - `z-0`: Background WebGL canvas / fallback backdrop (`pointer-events-none`)
  - `z-10`: Primary document flow (`<header>`, `<main>`, `<footer>`)
  - `z-50`: Skip-to-content link and transient overlays
- **Focus Visibility**: Global `:focus-visible` `2px` outline in `--color-accent-primary` with `3px` offset.
