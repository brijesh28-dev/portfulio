# Animation & Scroll Specification

## Single Authoritative Scroll State

- **Authoritative Source:** `scrollMetrics` in `src/animation/scrollState.ts` (`{ progress, velocity, scrollY, limit, source: 'lenis' | 'native' }`).
- **Dual-Mode Parity (`SmoothScrollProvider.tsx`):** Lenis (`autoRaf: false`) driven by `gsap.ticker` in standard mode; passive native `scroll` + `resize` listeners calling `syncNativeScrollMetrics()` under `prefers-reduced-motion`.

## Camera Choreography (`CameraRig.tsx`)

- **Single Camera Owner:** `CameraRig` reads `scrollMetrics.progress`, `pointerState`, `size.width`, and `experience.cameraFraming` (`hero | closeup | side | top`), smoothing position and target via `THREE.MathUtils.damp` (`delta <= 0.05s`).
- **Responsive Framing:** Desktop frames the sculpture right of center (`targetX: -0.85`) to balance the left-aligned `DIGITAL MATTER` display headline; mobile (`< 768px`) frames centered above/behind with a Paper backing scrim for legibility.
- **Reduced Motion:** Snaps immediately to the resting pose and triggers `invalidate()` under `frameloop="demand"`.

## Sculpture & Pointer Interaction (`LivingMatterSculpture.tsx` + `pointerState.ts`)

- **Pointer Proximity & Ripples:** Passive `pointermove` / `pointerdown` / `pointerup` listeners update `pointerState` (`-1..1` normalized coordinates, velocity, drag deltas).
- **Localized Surface Disturbance:** Damped pointer coordinates drive `uPointer` and `uPointerStrength` in `livingMatterDisplace()`, creating localized surface ripples rather than merely spinning the mesh.
- **Gradual Return to Rest:** When the pointer leaves (`pointerleave`) or drag ends, `dampedStrength` and `dragX/dragY` decay smoothly back to resting idle motion.

## DOM Choreography (`DigitalMatterHeroSection.tsx`)

- `motion/react` handles initial hero entrance inside `<MotionConfig reducedMotion="user">`.
- `useGSAP` + `ScrollTrigger` (`gsap.matchMedia()`) animates Section `02 / Continuous Space` reveal without touching camera or 3D properties.
