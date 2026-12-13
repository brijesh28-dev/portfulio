# Animation & Scroll Specification

## Coordinated Signature Interactions (TASK 004)

- **Cinematic Entrance:** `motion/react` (`<MotionConfig reducedMotion="user">`) animates hero display typography entrance while `CameraRig` settles smoothly to the active layout pose.
- **Calm Idle Breathing:** Low-frequency sinusoidal sway (`Math.sin(uTime * 0.25) * 0.22`) and macro noise undulation (`animationSpeed: 0.45`).
- **Localized Pointer Disturbance & Physical Drag:** Raycasted `uPointer` (`vec3`) injects localized surface ripples inside `[data-sculpture-zone="true"]`; dragging applies damped torque with spring-like recovery (`THREE.MathUtils.damp`) when released.
- **Scroll Transformation & Typography Parallax:** `useGSAP` + `ScrollTrigger` drives subtle hero typography parallax (`.dm-hero-parallax`) and Section 02 reveal while `CameraRig` arcs smoothly along `scrollMetrics.progress`.
- **Reduced Motion:** Bypasses Lenis interpolation, syncs `scrollMetrics` natively, disables GSAP/Motion transforms, and freezes 3D motion under `frameloop="demand"`.
