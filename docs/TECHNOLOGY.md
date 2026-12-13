# Technology Stack & Integrations

## Runtime Environment

- **Node.js**: `v24.15.0`
- **npm**: `11.12.1`
- **Git Remote**: `https://github.com/brijesh28-dev/portfulio.git` (`main`)

## Installed Dependencies (`package.json`)

### Production Dependencies

| Package | Version Spec | Purpose |
| :--- | :--- | :--- |
| `react` | `^19.3.1` | Core UI runtime |
| `react-dom` | `^19.3.1` | DOM renderer |
| `react-router` | `^8.5.4` | Client-side routing (`BrowserRouter`, `Routes`, `Route`) |
| `zustand` | `^5.1.0` | Lightweight global UI & WebGL capability state |
| `three` | `^0.187.0` | WebGL 3D engine |
| `@react-three/fiber` | `^9.8.2` | React 19 renderer for Three.js |
| `@react-three/drei` | `^10.7.9` | R3F helpers & abstractions |
| `@react-three/postprocessing` | `^3.2.2` | Declarative postprocessing passes for R3F |
| `postprocessing` | `^6.39.6` | Underlying postprocessing composer |
| `gsap` | `^3.15.1` | Timeline & ScrollTrigger choreography |
| `@gsap/react` | `^2.1.2` | `useGSAP` automatic context cleanup hook |
| `lenis` | `^1.3.30` | Smooth scrolling synced to GSAP ticker |
| `motion` | `^15.0.2` | Declarative DOM UI micro-interactions (`motion/react`) |
| `lucide-react` | `^1.91.0` | Accessible SVG icon primitives |

### Development Dependencies

| Package | Version Spec | Purpose |
| :--- | :--- | :--- |
| `typescript` | `~5.9.3` | Strict static typing (`<6.1.0` required by `typescript-eslint@8.75.0`) |
| `vite` | `^8.4.2` | Dev server and production bundler |
| `@vitejs/plugin-react` | `^6.3.1` | Fast Refresh & React JSX transform |
| `tailwindcss` | `^4.3.5` | Utility-first CSS framework |
| `@tailwindcss/vite` | `^4.3.5` | First-party Tailwind CSS v4 Vite plugin |
| `@types/react` | `^19.3.3` | React TypeScript declarations |
| `@types/react-dom` | `^19.3.0` | ReactDOM TypeScript declarations |
| `@types/three` | `^0.187.0` | Three.js TypeScript declarations |
| `@types/node` | `^24.0.0` (`24.19.5`) | Node.js TypeScript declarations |
| `eslint` | `^10.17.0` | Flat-config linter |
| `@eslint/js` | `^10.0.1` | Core ESLint JS ruleset |
| `typescript-eslint` | `^8.75.0` | TypeScript ESLint rules |
| `eslint-plugin-react-hooks` | `^7.1.1` | Hooks & React Compiler immutability rules |
| `eslint-plugin-react-refresh` | `^0.5.8` | Vite Fast Refresh boundary enforcement |
| `eslint-config-prettier` | `^10.2.0` | Disables formatting rules conflicting with Prettier |
| `globals` | `^17.15.0` | Standard browser globals for ESLint |
| `prettier` | `^3.10.2` | Code formatter |
| `vitest` | `^5.1.2` | Unit & component test runner |
| `jsdom` | `^31.3.0` | DOM simulation for Vitest |
| `@testing-library/react` | `^16.3.3` | React component testing |
| `@testing-library/dom` | `^10.4.2` | DOM query utilities |
| `@testing-library/jest-dom` | `^8.0.0` | DOM assertion matchers |
| `@playwright/test` | `^1.66.0` | End-to-end headless browser & WebGL verification |

## Compatibility Notes

1. **TypeScript Pin (`~5.9.3`)**: While `typescript@7.0.2` exists on npm, `typescript-eslint@8.75.0` declares `typescript: >=4.8.4 <6.1.0`. Pinning `~5.9.3` avoids peer conflicts and TS6/7 ecosystem breakage while maintaining full React 19 & Vite 8 support.
2. **React 19 + R3F v9**: `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, and `@react-three/postprocessing@3.2.2` all natively target `react ^19`.
3. **React Compiler ESLint Rules**: `eslint-plugin-react-hooks@7.1.1` includes `react-hooks/immutability` and `react-hooks/set-state-in-effect`. Three.js materials animated in `useFrame` must be referenced via `useRef` (e.g., `<shaderMaterial ref={shaderRef} />`) rather than mutating `useMemo` objects directly.

## AI Development Integrations (MCP Status)

Inspected from local machine configuration (`C:\Users\kachh\.gemini\config\mcp_config.json`) and installed CLI tools:

| Integration | Status | Notes |
| :--- | :--- | :--- |
| **Context7 MCP** | **Configured & Active** | Remote Streamable HTTP (`https://mcp.context7.com/mcp`); used to verify R3F, Tailwind v4, Lenis, Motion, GSAP, React Router, Zustand, and Vitest docs. |
| **Playwright MCP** | **Configured & Active** | Local stdio (`@playwright/mcp@0.0.85` via Node) plus local `@playwright/test` Chromium cache. |
| **Chrome DevTools MCP** | **Not Installed** | Google Chrome is installed locally (`C:\Program Files\Google\Chrome\Application\chrome.exe`), and `antigravity-plugins-official/plugin/chrome-devtools-plugin` is available in Marketplace; requires user approval to install. |
| **GitHub MCP** | **Not Configured (CLI Ready)** | No GitHub MCP server is configured in `mcp_config.json`; `gh` CLI (`v2.103.3`) is installed and authenticated as `brijesh28-dev`. |
| **Figma MCP** | **Not Installed** | `antigravity-plugins-partners/plugin/figma` is available in Marketplace; requires user installation & Figma OAuth sign-in. |
| **Blender MCP** | **Not Available** | Blender is not installed on this system (`C:\Program Files\Blender Foundation` absent), and no Blender MCP server is configured. |
