# AGENTS.md — Portfulio Engineering Rules

## Project Role & Governance

- **Architect / Creative Director / Reviewer**: ChatGPT
- **Lead Implementation Engineer**: Antigravity (local implementation, testing, verification, GitHub commits)
- Follow the assigned phase strictly. Do not invent final visual branding, hero artwork, or out-of-scope features before they are approved.

## Non-Negotiable Architecture Constraints

1. **Strict TypeScript**: `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `noUnusedLocals: true`, `noUnusedParameters: true`.
2. **Independent 3D Canvas**: Keep `<Canvas>` and Three.js logic isolated under `src/experience/` and `src/shaders/`. Semantic DOM content lives under `src/sections/` and `src/pages/` in a normal scrollable layer stack above the canvas.
3. **Single Scroll Engine**: `Lenis` (`lenis/react`, `autoRaf: false`) driven exclusively by `gsap.ticker` with `ScrollTrigger.update`. Never attach a second scroll hijacker or `overflow: hidden` lock on normal pages.
4. **Clear Animation Ownership**:
   - `gsap` + `ScrollTrigger`: Scroll-linked timelines and section choreography (via `useGSAP` from `@gsap/react`).
   - `motion/react`: Declarative UI component transitions inside `<MotionConfig reducedMotion="user">`.
   - R3F `useFrame`: 3D mesh, camera, and shader uniform updates (clamping `delta <= 0.05`, zero `setState` inside `useFrame`).
5. **Accessibility & Fallbacks**:
   - Detect `prefers-reduced-motion` dynamically and disable/minimize kinetic motion.
   - Detect WebGL availability (`useWebGLSupport`) and guard `<Canvas>` with an `ErrorBoundary` + `webglcontextlost` listener, rendering `FallbackBanner` and gradient fallback when unavailable.
6. **Adaptive GPU Scaling & Disposal**:
   - Classify device capability via `detectQualityTier` (`low` | `medium` | `high`) to clamp `dpr` and gate `@react-three/postprocessing`.
   - Dispose imperatively created Three.js geometries, materials, and textures via `src/experience/utils/dispose.ts`.
7. **Git & Quality Gate**:
   - Never expose API keys or credentials.
   - Never force push (`git push --force`).
   - Run `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`, and `npm run test:e2e` after the final edit before committing.

## Workspace Skills

Project skills live in `.agents/skills/<name>/SKILL.md` and cover:
- `creative-frontend-development`
- `threejs-react-three-fiber`
- `glsl-shader-engineering`
- `gsap-scroll-animation`
- `advanced-interaction-design`
- `webgl-performance-optimization`
- `responsive-accessible-development`
- `git-code-review-discipline`
