# System Architecture

## Directory Structure

```text
portfulio/
├── .agents/skills/          # 8 project-specific Antigravity skills
├── docs/                    # Architecture, tech stack, design system, animation spec, progress
├── src/
│   ├── animation/           # GSAP plugin registry, Lenis smooth scroll provider, shared scroll metrics
│   ├── app/                 # App shell, providers (Router, MotionConfig, Lenis), route definitions
│   ├── components/
│   │   ├── layout/          # RootLayout chrome (skip link, header, main, footer)
│   │   └── ui/              # Reusable DOM UI primitives (FallbackBanner)
│   ├── experience/          # Isolated R3F/Three.js architecture
│   │   ├── hooks/           # WebGL capability detection (useWebGLSupport)
│   │   └── utils/           # GPU tiering (deviceTier.ts) & resource disposal (dispose.ts)
│   ├── pages/               # Route entry components (HomePage, NotFoundPage)
│   ├── sections/            # Scrollable DOM sections decoupled from Canvas
│   ├── shaders/             # Modular GLSL shader chunks and typed uniform factories
│   ├── state/               # Zustand global store (useAppStore.ts)
│   ├── styles/              # Tailwind CSS v4 entry, theme variables, reduced-motion base rules
│   ├── test/                # Vitest jsdom setup
│   └── main.tsx             # React root mount
├── tests/e2e/               # Playwright browser & WebGL smoke tests
├── AGENTS.md                # Repository engineering rules
├── eslint.config.js         # ESLint 10 flat config
├── playwright.config.ts     # Playwright Chromium + WebGL SwiftShader config
├── tsconfig.*.json          # Strict TypeScript project references
├── vite.config.ts           # Vite 8 + React + Tailwind v4 + manual chunk splitting
└── vitest.config.ts         # Vitest 5 jsdom test config
```

## Architectural Boundaries

### 1. Canvas vs. DOM Decoupling
- `SceneCanvas` (`src/experience/SceneCanvas.tsx`) renders in a fixed `z-0 pointer-events-none` container with `aria-hidden="true"`.
- Ordinary semantic DOM content (`RootLayout`, `src/pages/`, `src/sections/`) flows naturally in `z-10` with standard browser scrollbars and full keyboard/screen-reader accessibility.
- High-frequency scroll state for 3D scenes is written to a mutable object (`src/animation/scrollState.ts`) inside Lenis's RAF callback and read inside `useFrame`, avoiding React re-renders during scroll.

### 2. Resilience & Fallbacks
- `useWebGLSupport` checks WebGL2/WebGL availability before mounting `<Canvas>`.
- `CanvasErrorBoundary` catches runtime Three.js/R3F initialization failures.
- `webglcontextlost` and `webglcontextrestored` listeners toggle `webglContextLost` in Zustand, swapping seamlessly to the CSS gradient fallback and surfacing `FallbackBanner` (`role="status"`).

### 3. Adaptive GPU Quality
- `detectQualityTier()` evaluates `prefers-reduced-motion`, `hardwareConcurrency`, `deviceMemory`, coarse pointer input, and viewport width.
- `getQualityProfile(tier)` maps `low | medium | high` to bounded `dpr` (`[1,1]`, `[1,1.5]`, `[1,2]`) and postprocessing flags (`enablePostprocessing`, `multisampling`).
- `PostProcessing.tsx` disables `<EffectComposer>` automatically on `low` tier or when `reducedMotion` is enabled.

### 4. Resource Disposal
- `src/experience/utils/dispose.ts` provides `disposeMaterial` (disposing attached textures + material) and `disposeObject3D` (traversing meshes/lines/points).
- Custom `ShaderMaterial` instances clean up via `useEffect` unmount hooks.
