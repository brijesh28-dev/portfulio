# Architectural Decisions — TASK 008

1. **Projected 3D Bounding-Box Containment (`src/experience/spatialBounds.ts`)**: Replaced heuristic scaling with cached `[data-sculpture-zone]` rects and `THREE.Box3` projection through the active camera (including displacement margin), removing the `0.55` minimum scale floor.
2. **Strict Route Isolation (`src/experience/LivingMatterScene.tsx`, `RootLayout.tsx`)**: Synced `currentRoute` in Zustand so `LivingMatterSculpture` and `LivingMatterParticles` mount only on `/` and `/lab`, keeping `/work/:slug` completely free of homepage 3D geometry.
3. **WebGL Boot Deferral (`src/app/App.tsx`, `LightingRig.tsx`)**: Deferred `<SceneCanvas />` mount by `60ms` so HTML hero typography paints first without blocking initial load, and reduced `<Environment>` PMREM resolution to `128`.
4. **Placeholder Content Discipline (`CONTENT_REQUIRED.md`, `portfolioContent.ts`)**: Disabled invalid placeholder social/resume links (`aria-disabled="true"`) and added `noindex, nofollow` + `robots.txt` `Disallow: /` until real owner content is supplied.
5. **GitHub Pages SPA Deployment (`.github/workflows/deploy-pages.yml`, `vite.config.ts`)**: Configured `VITE_BASE_PATH=/portfulio/`, `<BrowserRouter basename={import.meta.env.BASE_URL}>`, and `dist/404.html` SPA fallback.
