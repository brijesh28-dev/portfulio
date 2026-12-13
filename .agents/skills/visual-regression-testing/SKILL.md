---
name: visual-regression-testing
description: >-
  Use when writing Playwright visual/rendering checks, WebGL context-loss tests,
  viewport checks, or console/shader error gates in tests/e2e/.
---

# Visual & Rendering Verification

## Actionable Rules

1. **Zero Console/Shader Error Gate**: Every Playwright E2E spec must fail on `pageerror`, `console.error`, and WebGL shader compilation warnings (`Shader Error`, `WebGLProgram`).
2. **Canvas & Pixel Presence**: Verify `<canvas>` bounding box (`width > 0 && height > 0`) and async `three-vendor` chunk loading.
3. **Context-Loss Simulation**: Test `WEBGL_lose_context` (`loseContext()` -> fallback overlay -> `restoreContext()` -> recovery) in headless Chromium with SwiftShader enabled.
4. **Viewport & Input Coverage**: Assert zero horizontal overflow across mobile (`390x844`) and desktop (`1280x720`), real wheel scrolling (`page.mouse.wheel`), and keyboard `Tab` / `Enter` navigation.

## Common Mistakes

- Relying on brittle pixel-exact screenshots across different GPU drivers without masking or tolerance thresholds.
- Testing only `window.scrollTo()` instead of real wheel/keyboard input.

## Validation Requirements

- Run `npm run test:e2e` against the production preview build (`vite preview`) after final edits.
