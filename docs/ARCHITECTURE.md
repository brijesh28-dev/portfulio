# System Architecture

## Directory Structure

```text
portfulio/
├── .agents/skills/          # 14 project-specific Antigravity skills
├── docs/                    # Research, design system, architecture, performance, progress
├── src/
│   ├── animation/           # GSAP plugin registry, Lenis + native scroll sync, scrollMetrics
│   ├── app/                 # App shell, providers (Router, MotionConfig, Lenis), lazy SceneCanvas
│   ├── components/
│   │   ├── layout/          # RootLayout chrome (skip link, header, main, footer)
│   │   └── ui/              # Reusable DOM UI primitives (FallbackBanner)
│   ├── experience/          # Isolated R3F/Three.js architecture
│   │   ├── hooks/           # WebGL 2 capability detection (useWebGLSupport)
│   │   └── utils/           # 5-tier GPU scaling, FramePerformanceMonitor, ownership-safe disposal
│   ├── pages/               # Route entry components (HomePage, NotFoundPage)
│   ├── sections/            # Scrollable DOM sections decoupled from Canvas
│   ├── shaders/             # Modular GLSL shader chunks and typed uniform factories
│   ├── state/               # Zustand global store (useAppStore.ts)
│   ├── styles/              # Tailwind CSS v4 entry, theme variables, reduced-motion base rules
│   ├── test/                # Vitest jsdom setup (including ResizeObserver stub)
│   └── main.tsx             # React root mount
├── tests/e2e/               # Playwright browser, keyboard, scroll, and WebGL context-loss tests
├── AGENTS.md                # Repository engineering rules
├── eslint.config.js         # ESLint 10 flat config (React Compiler hooks rules + Prettier)
├── playwright.config.ts     # Playwright Chromium + WebGL SwiftShader config
├── tsconfig.*.json          # Strict TypeScript project references (app + node + tests/e2e)
├── vite.config.ts           # Vite 8 + React + Tailwind v4 + manual chunk splitting
└── vitest.config.ts         # Vitest 5 jsdom test config
```

## Architectural Boundaries & Hardening (TASK 002)

### 1. Lazy WebGL & Canvas/DOM Decoupling
- `SceneCanvas` (`src/experience/SceneCanvas.tsx`) is lazy-loaded via `React.lazy` in `src/app/App.tsx` so semantic HTML renders immediately without blocking on `three-vendor`.
- Mounted in a fixed `z-0 pointer-events-none` container with `aria-hidden="true"`, while semantic DOM content (`RootLayout`, `src/pages/`, `src/sections/`) flows in `z-10`.

### 2. WebGL 2 Support & Context Lifecycle (BUG-001, BUG-003)
- `checkWebGLSupport()` probes `webgl2` exclusively (no WebGL 1 fallback) and immediately releases the probe context via `WEBGL_lose_context.loseContext()`.
- On `webglcontextlost`, `<Canvas>` remains mounted behind the `webgl-fallback` overlay so `webglcontextrestored` can fire cleanly.
- Bounded recovery runs with a `4000ms` timeout and max `2` remount retries (`canvasKey`); if exhausted, `webglRecoveryExhausted` switches to permanent accessible fallback.
- `glConfig` and `cameraConfig` are memoized (`useMemo`) so re-renders never re-configure `WebGLRenderer` on an active or lost context.

### 3. GPU Resource Ownership (BUG-004)
- **Declarative JSX Ownership:** R3F owns and disposes declarative `<shaderMaterial>` / `<meshStandardMaterial>` / geometry nodes automatically on unmount.
- **Imperative Ownership:** `disposeMaterial(material, { disposeTextures, sharedTextures })` and `disposeObject3D` in `src/experience/utils/dispose.ts` preserve textures by default (`disposeTextures: false`) and skip any texture registered in `sharedTextures`.

### 4. Rendering Efficiency & Runtime Adaptation (BUG-005)
- `SceneCanvas` sets `frameloop="never"` when `document.visibilityState === 'hidden'` or `webglContextLost`, `frameloop="demand"` when `reducedMotion` is true (calling `invalidate()` on state changes), and `frameloop="always"` otherwise.
- `FramePerformanceMonitor` tracks a rolling 90-frame window with a 5000ms cooldown hysteresis to step down `qualityTier` (`ultra -> high -> medium -> low`) on sustained frame drops.
