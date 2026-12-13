# Creative Research — DIGITAL MATTER

**Working Concept:** *DIGITAL MATTER — An interactive exploration of code, creativity and digital space.*  
**Direction:** Experimental Editorial Futurism  

> **Epistemic Discipline:** Each reference separates **Verified Details** (directly documented or observable) from **Technical Assumptions** (inferred architectural patterns). No reference is cloned; techniques inform original architecture.

---

## 1. Interactive References & Case Studies (10 References)

### 1.1 Lusion Studio (`https://lusion.co/`)
- **Notable Interactions:** Fluid scroll-linked 3D transitions, cursor-reactive metallic/organic shaders, seamless DOM-to-WebGL section continuity.
- **Verified Details:** WebGL/Three.js-based custom rendering pipeline with postprocessing and instanced geometry (referenced in creative dev analyses).
- **Technical Assumptions:** Custom GLSL vertex displacement, FBO/ping-pong fluid or particle passes, and custom scroll progress interpolation driving camera & shader uniforms.
- **Required Technologies:** Three.js, custom GLSL, postprocessing, smooth scroll sync.
- **Estimated Complexity:** High.
- **Performance Considerations:** Heavy postprocessing and multi-pass FBOs require aggressive DPR clamping and mobile quality downscaling.

### 1.2 Bruno Simon Portfolio (`https://bruno-simon.com/`)
- **Notable Interactions:** Physics-driven 3D world navigation, interactive terrain/props, immediate tactile feedback.
- **Verified Details:** Built with Three.js and physics simulation (Cannon/Rapier-class rigid body dynamics) plus custom baked lighting/matcap aesthetics.
- **Technical Assumptions:** Instanced static props, spatial audio triggers, and mobile touch joystick fallback for desktop keyboard driving.
- **Required Technologies:** Three.js, Rapier (`@react-three/rapier` in R3F), instanced meshes.
- **Estimated Complexity:** High.
- **Performance Considerations:** Physics step budgets must stay fixed-timestep; non-essential collisions must sleep when idle.

### 1.3 Active Theory (`https://activetheory.net/`)
- **Notable Interactions:** Dark atmospheric WebGL worlds, asynchronous route transitions synchronized with 3D camera morphs, particle fields.
- **Verified Details:** Custom WebGL/Three.js pipeline with router-driven view transitions and GPGPU particle systems.
- **Technical Assumptions:** Render-target transition wipes between scenes and spatialized pointer raycasting.
- **Required Technologies:** Three.js, custom GLSL, render targets (`WebGLRenderTarget`), React Router.
- **Estimated Complexity:** High.
- **Performance Considerations:** Render-target resolution should scale with DPR tier (`0.5x`–`1.0x` viewport).

### 1.4 Aristide Benoist (`https://aristidebenoist.com/`)
- **Notable Interactions:** Editorial typography-first spatial gallery, ultra-smooth image plane inertia, subtle WebGL distortion on scroll velocity.
- **Verified Details:** Minimalist typography-driven layout combined with WebGL image planes synchronized to smooth scroll.
- **Technical Assumptions:** DOM-rect-to-WebGL-plane projection with scroll-velocity vertex curvature/UV RGB shift.
- **Required Technologies:** Three.js/R3F, Lenis, GSAP, custom vertex/fragment image shaders.
- **Estimated Complexity:** Medium.
- **Performance Considerations:** Only visible gallery planes should sample textures; dispose off-screen render targets.

### 1.5 Maxime Heckel (`https://maximeheckel.com/` & `https://blog.maximeheckel.com/`)
- **Notable Interactions:** Ethereal R3F shader experiments, glass/refraction studies, interactive playgrounds, TSL/WebGPU explorations.
- **Verified Details:** Uses React, React Three Fiber, custom GLSL shaders, FBOs, and Three.js Shading Language (TSL) documented in public technical articles.
- **Technical Assumptions:** Modular shader uniforms driven by `useFrame` refs and selective bloom postprocessing.
- **Required Technologies:** React, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, GLSL/TSL.
- **Estimated Complexity:** Medium–High.
- **Performance Considerations:** Transmission and multi-sample bloom must be gated behind GPU tiering.

### 1.6 Codrops (`https://tympanus.net/codrops/`)
- **Notable Interactions:** Scroll-reactive 3D galleries, velocity-based shader image transitions, kinetic typography experiments, liquid metal & glass demos.
- **Verified Details:** Publishes open-source Three.js/GSAP/Lenis tutorials demonstrating vertex displacement, custom postprocessing, and DOM-WebGL sync.
- **Technical Assumptions:** Individual demo patterns adapt cleanly to R3F when wrapped in declarative `useFrame` + `useGSAP` lifecycles.
- **Required Technologies:** Three.js, GSAP, Lenis, custom GLSL.
- **Estimated Complexity:** Low–Medium per pattern.
- **Performance Considerations:** Demos often omit mobile/reduced-motion fallbacks; must be hardened before production use.

### 1.7 Three.js Official Examples (`https://threejs.org/examples/`)
- **Notable Interactions:** `webgl_materials_physical_transmission` (refraction/thickness), `webgl_gpgpu_birds` (ping-pong FBO flocking), `webgpu_compute_birds` (TSL compute).
- **Verified Details:** Official Three.js reference implementations for `MeshPhysicalMaterial` transmission, GPGPU `GPUComputationRenderer` ping-pong FBOs, and WebGPU TSL compute nodes.
- **Technical Assumptions:** WebGL 2 remains the universal baseline today; WebGPU/TSL can be staged as a progressive enhancement once browser support stabilizes.
- **Required Technologies:** `three@0.187.0`, `@react-three/drei` (`MeshTransmissionMaterial`), custom `WebGLRenderTarget`.
- **Estimated Complexity:** Medium–High.
- **Performance Considerations:** Transmission requires an extra scene render pass; limit to 1 hero/focal mesh and gate samples by quality tier.

### 1.8 Shadertoy (`https://www.shadertoy.com/`)
- **Notable Interactions:** Pure fragment-shader SDF raymarching, procedural 3D noise fields, chromatic dispersion, liquid metal reflections.
- **Verified Details:** Fragment-only GLSL playgrounds demonstrating signed distance fields (SDFs), Simplex/Worley noise, and analytical normals.
- **Technical Assumptions:** Full-screen SDF raymarching is GPU-bound at high resolutions; hybrid SDF-displacement on real meshes or half-res render targets is safer for 60 FPS portfolios.
- **Required Technologies:** Custom GLSL (`src/shaders/`).
- **Estimated Complexity:** High.
- **Performance Considerations:** Cap raymarch step counts (e.g., 32–48 steps) and avoid full-screen raymarching on `low`/`medium` tiers.

### 1.9 React Bits (`https://www.reactbits.dev/`)
- **Notable Interactions:** Variable-font `Text Pressure`, `Split Text`, `Particle Text`, and interactive canvas/grid distortions.
- **Verified Details:** React + Tailwind + Motion/CSS component patterns for kinetic typography and pointer-reactive micro-interactions.
- **Technical Assumptions:** Must wrap kinetic text spans with `aria-label` on the parent heading and collapse under `prefers-reduced-motion`.
- **Required Technologies:** `motion/react`, GSAP, Tailwind CSS v4.
- **Estimated Complexity:** Low–Medium.
- **Performance Considerations:** Avoid per-frame React state updates on pointer movement; drive CSS custom properties or `useMotionValue` directly.

### 1.10 Aceternity UI & Magic UI (`https://ui.aceternity.com/`, `https://magicui.design/`)
- **Notable Interactions:** Canvas-clipped text, morphing text, warp grids, background beams, and subtle reveal choreography.
- **Verified Details:** Built on React, Tailwind CSS, and Motion for declarative UI transitions.
- **Technical Assumptions:** Best used strictly as conceptual inspiration for editorial micro-interactions—avoid copying SaaS card layouts or heavy rounded glassmorphism.
- **Required Technologies:** `motion/react`, Tailwind CSS v4.
- **Estimated Complexity:** Low.
- **Performance Considerations:** Keep decorative canvas overlays `pointer-events-none` and pause off-screen animations.

---

## 2. Synthesis of Core Techniques

| Technique | Viability in Current Stack | Recommended Approach |
| :--- | :--- | :--- |
| **Procedural 3D Sculptures & Organic Deformation** | High | Memoized `IcosahedronGeometry` / parametric `BufferGeometry` + Simplex/curl noise vertex shader + analytical/screen-space normals |
| **Liquid Metal & Physical Glass / Dispersion** | High (Tier-Gated) | `MeshPhysicalMaterial` / Drei `MeshTransmissionMaterial` on `high`/`ultra`; standard metallic/fresnel fallback on `low`/`medium` |
| **GPU FBO Particles & Morphing** | High | Ping-pong `WebGLRenderTarget` (`RGBA16F` with fallback check) or vertex-shader attribute morphing in `THREE.Points` / `InstancedMesh` |
| **Scroll-Driven Camera Choreography** | High | Single camera rig reading `scrollMetrics.progress` + `THREE.MathUtils.damp` inside `useFrame` |
| **Spatial Galleries & Shader Transitions** | High | DOM-anchored layout with `useGSAP` + WebGL plane/texture shader transitions on desktop, clean editorial fallback on mobile/no-WebGL |
| **Kinetic Typography** | High | Oversized grotesk display with `motion/react` & GSAP `useGSAP`, strictly preserving semantic headings and reduced motion |
| **Physics Interactions** | Conditional | `@react-three/rapier@2.2.0` (verified R3F v9 compatible) reserved for Playground/interactive demos, not mandatory for hero |
| **Progressive Asset Loading** | Active | Lazy-loaded `SceneCanvas` (`React.lazy`) + Draco/Meshopt `.glb` + KTX2 textures in Phase 003+ |
