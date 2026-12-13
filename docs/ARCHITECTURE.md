# System Architecture

## Directory Structure

```text
portfulio/
├── .agents/skills/          # 14 project-specific Antigravity skills
├── docs/                    # Research, sculpture, materials, architecture, performance, progress
├── src/
│   ├── animation/           # GSAP plugin registry, Lenis + native scroll sync, scrollMetrics
│   ├── app/                 # App shell, providers, lazy SceneCanvas, dev-gated /lab route
│   ├── components/
│   │   ├── layout/          # RootLayout chrome (skip link, header, main, footer)
│   │   └── ui/              # Reusable DOM UI primitives (FallbackBanner)
│   ├── experience/          # Isolated persistent R3F/Three.js engine
│   │   ├── config/          # Centralized sceneConfig & variation/material metadata
│   │   ├── geometry/        # Procedural Living Matter geometries (loop, ribbon, cellular)
│   │   ├── hooks/           # WebGL 2 capability detection (useWebGLSupport)
│   │   ├── input/           # Passive shared pointer & touch state (zero React re-renders)
│   │   ├── materials/       # LivingMatterMaterial (glass, metal, hybrid + Fresnel fallbacks)
│   │   └── utils/           # 5-tier GPU scaling, FramePerformanceMonitor, telemetry, disposal
│   ├── pages/               # HomePage, dev-only LabPage (/lab), NotFoundPage
│   ├── sections/            # DigitalMatterHeroSection (Paper #EAE8E1 / Carbon #111111 / Signal #C4F82A)
│   ├── shaders/             # GLSL Simplex3D displacement + Fresnel fallback shaders
│   ├── state/               # Zustand global store (useAppStore.ts)
│   ├── styles/              # Tailwind CSS v4 entry, editorial theme tokens, reduced-motion rules
│   ├── test/                # Vitest jsdom setup
│   └── main.tsx             # React root mount
├── tests/e2e/               # Playwright browser, viewport, scroll, and WebGL context-loss tests
└── ...config files
```

## Persistent Experience Engine (TASK 003)

1. **Single Persistent Canvas:** `SceneCanvas` (`src/experience/SceneCanvas.tsx`) mounts `LivingMatterScene` once across routes via `React.lazy`, with `CameraRig`, `LightingRig`, `LivingMatterSculpture`, and tier-gated `PostProcessing`.
2. **Dev-Only Experience Laboratory:** `/lab` (`LabPage.tsx`) is gated behind `import.meta.env.DEV` in `router.tsx`, allowing live comparison of all 9 geometry/material combinations, shader parameters, camera framing, DPR/tier overrides, and GPU telemetry without shipping debug UI in production.
3. **Preserved TASK 002 Hardening:** WebGL 2-only probe + `loseContext()` release, preserved `<Canvas>` during recoverable context loss (`4000ms` timeout, `2` retries), memoized `glConfig`/`cameraConfig`, `frameloop="never"|"demand"|"always"`, R3F declarative material ownership, and `scrollMetrics` parity.
