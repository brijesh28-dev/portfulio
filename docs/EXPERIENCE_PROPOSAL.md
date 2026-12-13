# Experience Proposal — DIGITAL MATTER

**Working Concept:** *DIGITAL MATTER — An interactive exploration of code, creativity and digital space.*

---

## 1. Signature 3D Hero Exploration (Three Concepts)

### Concept A — Parametric Matter
- **Visual Direction:** Precision-machined procedural metallic monolith morphing smoothly between mathematical topologies (torus-knot, superellipsoid, faceted icosahedron) against Carbon `#111111` with subtle Signal `#C4F82A` rim highlights.
- **Geometry Generation Technique:** Memoized high-segment `BufferGeometry` with mathematical parametric/spherical harmonic displacement in GLSL vertex shader.
- **Material & Shader Architecture:** Custom-extended `MeshPhysicalMaterial` (`metalness: 0.92`, `roughness: 0.18`, `clearcoat: 0.8`) or custom PBR-lit `ShaderMaterial` with procedural micro-brushed normal perturbation.
- **Lighting & Environment Setup:** Lightweight procedural `<Environment resolution={128}>` PMREM + 1 key directional light + cool Titanium rim light.
- **Camera Choreography:** Slow orbital drift (`useFrame` + `damp`) responding to scroll progress (`0..0.2`) by pulling back and tilting to reveal editorial Identity typography.
- **Pointer & Touch Interactions:** Pointer velocity applies damped torque and localized surface ripple; touch drag tilts sculpture without blocking vertical page scroll.
- **Scroll Behavior:** Scroll morphs harmonic frequency and transitions camera from Hero framing into Section 2 (`Identity`).
- **Transition Possibilities:** Facets/vertices can explode into Section 3 spatial gallery anchors or flatten into Section 4 capability nodes.
- **Required Libraries:** Already installed (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`).
- **Estimated GPU Cost:** Low–Medium (single mesh + PMREM env, ~1–2 draw calls).
- **Mobile Adaptation:** Reduce subdivisions (`detail: 3` -> `2`), disable clearcoat/postprocessing on `low`/`medium`.
- **Implementation Complexity:** Medium.
- **Technical Limitations:** Less "fluid/liquid" than shader-driven metaballs; relies on strong lighting/PMREM contrast to avoid looking flat.

### Concept B — Living Matter (Recommended Primary Concept)
- **Visual Direction:** An organic, liquid-mercury / refractive obsidian sculpture that breathes, ripples on pointer proximity, and exhibits chromatic dispersion along grazing Fresnel edges—embodying "Digital Matter" directly.
- **Geometry Generation Technique:** High-detail `IcosahedronGeometry(1.35, detail)` (`detail: 64` on `ultra`/`high`, `32` on `medium`, `16` on `low`) deformed in real time by 3D Simplex/curl noise in a custom GLSL vertex shader with finite-difference or analytical normal recalculation.
- **Material & Shader Architecture:**
  - `high`/`ultra`: Hybrid physical glass/liquid-metal shader or `@react-three/drei` `MeshTransmissionMaterial` (`chromaticAberration`, `thickness`, `anisotropy`) paired with custom noise displacement (`onBeforeCompile` or dedicated `ShaderMaterial` with equirectangular/PMREM reflection + Fresnel dispersion).
  - `medium`/`low`: Single-pass custom GLSL iridescent/metallic Fresnel shader (zero multi-pass transmission overhead).
- **Lighting & Environment Setup:** Procedural studio `<Environment resolution={128}>` (lightformers in Carbon/White/Signal) + 2 directional lights; zero dynamic shadow maps.
- **Camera Choreography:** Framed slightly off-center right on desktop to balance asymmetrical left-aligned oversized grotesk `<h1>`, centering on mobile; damped scroll arc transitions into Identity.
- **Pointer & Touch Interactions:** Raycast/projected pointer target injects a damped radial disturbance (`uPointer`, `uPointerStrength`) into the vertex displacement field; touch tap triggers a clean pulse wave.
- **Scroll Behavior:** As user scrolls from `Arrival` -> `Identity`, sculpture scales down, shifts depth (`z`), and calms noise amplitude so editorial typography commands focus.
- **Transition Possibilities:** Uniform `uStateMix` (`0..1`) smoothly morphs Living Matter from liquid sculpture (`Arrival`) -> ambient horizon (`Identity`) -> faceted spatial carrier (`Exhibition`) -> particle/node field (`Capabilities`).
- **Required Libraries:** Already installed (`three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `gsap`). Zero new packages required.
- **Estimated GPU Cost:** Medium (1–3 draw calls on `medium`/`low`; +1 transmission pass on `high`/`ultra`).
- **Mobile Adaptation:** Automatic single-pass Fresnel fallback (`medium`/`low`), lower icosahedron subdivisions, touch-tap pulse instead of hover tracking.
- **Implementation Complexity:** Medium–High.
- **Technical Limitations:** Multi-pass `MeshTransmissionMaterial` + vertex displacement can cost >8ms on integrated GPUs; tier-gating transmission to `high`/`ultra` solves this cleanly.

### Concept C — Digital Formation
- **Visual Direction:** 10k–20k GPU particles that coalesce from chaotic noise into typographic silhouettes or architectural lattices on pointer/scroll interaction.
- **Geometry Generation Technique:** `THREE.Points` / `InstancedMesh` driven by GPGPU ping-pong FBO `WebGLRenderTarget` (`RGBA16F`) or attribute-based target morphing.
- **Material & Shader Architecture:** Custom `ShaderMaterial` simulation pass + additive/alpha-blended point sprite fragment shader with Signal `#C4F82A` & White `#FFFFFF` depth attenuation.
- **Lighting & Environment Setup:** Self-illuminated particle palette over Carbon `#111111` (optional subtle bloom on `high`/`ultra`).
- **Camera Choreography:** Camera flies through particle volume on scroll, shifting focal plane per section.
- **Pointer & Touch Interactions:** Cursor acts as a curl-noise attractor/repulsor field in world space.
- **Scroll Behavior:** Scroll interpolates particle target buffers between abstract cloud, project constellations, and contact ring.
- **Transition Possibilities:** Natural morphing between any pre-sampled mesh or text point cloud.
- **Required Libraries:** Already installed (`three`, `@react-three/fiber`, `@react-three/postprocessing`).
- **Estimated GPU Cost:** Medium–High (memory bandwidth + overdraw on overlapping particles + FBO float-texture compatibility edge cases).
- **Mobile Adaptation:** Cap particle count at `1,500`–`3,000` and replace FBO ping-pong with pure vertex attribute morphing on `low`/`medium`.
- **Implementation Complexity:** High.
- **Technical Limitations:** Floating-point FBO support varies on older mobile WebGL2 drivers; particle overdraw can cause fill-rate bottlenecks on high-DPR phones.

### Primary Recommendation: **Concept B — Living Matter** (with Concept C Particle Accents in Section 4)
**Reasoning:** Concept B directly embodies *Digital Matter* with the strongest visual distinction (liquid metal / refractive obsidian + Signal `#C4F82A` Fresnel edge) while requiring **zero additional npm dependencies**, keeping draw calls minimal (1–3 calls), and scaling predictably from `ultra` (transmission/dispersion) down to `low` (single-pass Fresnel shader) and `fallback` (editorial CSS composition).

---

## 2. Connected 6-Section Website Experience

All six sections share one persistent `<SceneCanvas />` and one `scrollMetrics.progress` timeline:

1. **01 / Arrival (Hero):** Full-viewport Carbon `#111111` canvas with *Living Matter* sculpture + asymmetrical oversized grotesk display headline (`<h1>`) and minimal Signal `#C4F82A` status telemetry.
2. **02 / Identity:** Scroll transitions the sculpture into a calm background horizon while kinetic editorial typography introduces engineering + creative practice on an asymmetrical grid (brief Paper `#EAE8E1` contrast shift or crisp Carbon editorial spread).
3. **03 / Exhibition (Spatial Project Gallery):** Interactive project index where hovering/focusing a project updates a 3D shader-displaced preview plane and camera tilt, while clicking navigates smoothly to project detail without trapping scroll.
4. **04 / Capabilities (Technology Universe):** Interactive 3D constellation / orbital matrix (using Concept C instanced nodes) grouping WebGL, Shaders, Motion, and Architecture—fully keyboard-selectable via semantic DOM tabs/list.
5. **05 / Playground (Experimental Demos):** Focused sandbox cards linking to live shader/physics micro-experiments (e.g. optional `@react-three/rapier` demo lazy-loaded only on interaction).
6. **06 / Connection (Contact):** Clean editorial closure with direct links, copy-to-clipboard feedback, and a calm resting 3D horizon state.
