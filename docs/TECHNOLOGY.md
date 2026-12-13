# Technology Stack, Compatibility Matrix & Integrations

## Runtime Environment
- **Node.js:** `v24.15.0` | **npm:** `11.12.1` | **Git Remote:** `https://github.com/brijesh28-dev/portfulio.git` (`main`)

---

## 1. Technology Compatibility Matrix

### Category 1 — Installed & Ready
| Technology | Exact Version | Role | Compatibility Notes |
| :--- | :--- | :--- | :--- |
| `react` / `react-dom` | `19.3.1` | UI runtime & DOM renderer | Pairs with R3F v9 |
| `typescript` | `5.9.3` (`~5.9.3`) | Strict static typing | Pinned `<6.1.0` for `typescript-eslint@8.75.0` |
| `vite` / `@vitejs/plugin-react` | `8.4.2` / `6.3.1` | Dev server & Rolldown bundler | Async `SceneCanvas` + `three-vendor` chunking |
| `tailwindcss` / `@tailwindcss/vite` | `4.3.5` | Utility CSS & `@theme` tokens | First-party Vite plugin |
| `react-router` | `8.5.4` | Client routing | Declarative `BrowserRouter` + `Routes` |
| `zustand` | `5.1.0` | UI & WebGL capability state | No high-frequency scroll state |
| `three` / `@types/three` | `0.187.0` | WebGL 2 3D engine | Requires WebGL 2 (`useWebGLSupport.ts`) |
| `@react-three/fiber` | `9.8.2` | React 19 Three.js renderer | `frameloop` demand/never/always support |
| `@react-three/drei` | `10.7.9` | R3F helpers (`Environment`, `MeshTransmissionMaterial`) | Native React 19 peer match |
| `@react-three/postprocessing` / `postprocessing` | `3.2.2` / `6.39.6` | Selective bloom/effects | Gated to `high`/`ultra` tiers & `!webglContextLost` |
| `gsap` / `@gsap/react` | `3.15.1` / `2.1.2` | ScrollTrigger & `useGSAP` cleanup | Registered once in `gsapRegistry.ts` |
| `lenis` | `1.3.30` | Smooth scroll (`lenis/react`) | `autoRaf: false` driven by `gsap.ticker` |
| `motion` | `15.0.2` | Declarative UI transitions | Wrapped in `<MotionConfig reducedMotion="user">` |
| `lucide-react` | `1.91.0` | Accessible SVG icons | Tree-shaken ES imports |
| `eslint` / `typescript-eslint` / `prettier` | `10.17.0` / `8.75.0` / `3.10.2` | Linting & formatting | Includes React Compiler `react-hooks` v7 rules |
| `vitest` / `@testing-library/react` / `jsdom` | `5.1.2` / `16.3.3` / `31.3.0` | Unit & DOM integration tests | Includes `ResizeObserver` stub |
| `@playwright/test` | `1.66.0` | E2E browser & WebGL tests | Chromium `v1259` + SwiftShader WebGL 2 |

### Category 2 — Required for Upcoming Phases (Zero/Minimal New Runtime Deps)
- **Custom GLSL Noise Functions** (`src/shaders/`): Simplex/curl 3D noise for *Living Matter* deformation (no package needed).
- **Render Targets (`THREE.WebGLRenderTarget`)**: Built into `three@0.187.0` for off-screen reflections/transitions.
- **Mesh Transmission Materials (`MeshTransmissionMaterial`)**: Already included in `@react-three/drei@10.7.9` (gate to `high`/`ultra` tiers).
- **glTF Asset Optimization (`@gltf-transform/cli@4.5.1`)**: Dev/CLI asset pipeline tool when `.glb` models are added in Phase 003+.

### Category 3 — Experimental Candidates (Install Only When Needed)
- **`@react-three/rapier` (`2.2.0`)**: Verified compatible with `react@^19` and `@react-three/fiber@^9.0.4`. Candidate for Section 5 (`Playground`) physics experiment, lazy-loaded on demand.
- **GPU Computation / FBO Particles**: Implement via Three.js `WebGLRenderTarget` ping-pong passes in Phase 004 (`Capabilities`) if particle constellations are selected; verify `RGBA16F` support at runtime.
- **WebGPU & Three.js Shading Language (TSL)**: Available in `three@0.187.0`, kept as a future progressive enhancement while WebGL 2 remains the universal cross-browser baseline.
- **Signed Distance Fields (SDFs)**: Best used selectively for custom fragment effects or 2D/3D UI accents rather than full-screen raymarching on mobile.

### Category 4 — Optional Alternatives
- **Blender Procedural Geometry**: Useful external authoring tool for custom sculpted `.glb` accents if needed later (Blender is not installed locally).

### Category 5 — Redundant or Unsuitable
- **`@theatre/r3f` (`0.7.2`)**: **Unsuitable currently** — `peerDependencies` require `@react-three/fiber@^8.13.6` (incompatible with R3F v9 / React 19 without peer overrides). GSAP + `useFrame` camera rigs cover all choreography cleanly.
- **Secondary Scroll / UI Animation Engines** (`locomotive-scroll`, `framer-motion` duplicate): Redundant; `lenis` + `gsap` + `motion` already cover all motion layers.

---

## 2. AI Development Integrations (MCP Status)

| Integration | Status | Notes |
| :--- | :--- | :--- |
| **Context7 MCP** | **Configured & Active** | `https://mcp.context7.com/mcp` in `mcp_config.json`. |
| **Playwright MCP** | **Configured & Active** | `@playwright/mcp@0.0.85` stdio + local Chromium `v1259`. |
| **Chrome DevTools MCP** | **Not Installed** | Local Chrome present; `antigravity-plugins-official/plugin/chrome-devtools-plugin` requires user approval to install. |
| **GitHub MCP** | **Not Configured** | `gh` CLI `v2.103.3` authenticated as `brijesh28-dev`. |
| **Figma MCP** | **Not Installed** | `antigravity-plugins-partners/plugin/figma` requires user approval + Figma sign-in. |
| **Blender MCP** | **Not Available** | Blender is not installed locally; no MCP server configured. |
