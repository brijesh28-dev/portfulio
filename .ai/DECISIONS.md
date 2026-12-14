# Architectural Decisions — TASK 006

1. **Centralized Scene Director (`src/experience/sceneDirector.ts`)**: Consolidated all per-section 3D directives (visibility, geometry, material, scale, position, camera pose, lighting mood, particle formation/opacity, background tone) into a single pure resolver so transitions are deterministic and bidirectional.
2. **4-Target GPU Particle Morphing (`LivingMatterParticles.tsx`)**: Added vertex-shader morph attributes (`orbital`, `aTorus`, `aHelix`, `aLattice`) driven by damped `uWeights` (`vec4`) so Capabilities technology clusters morph thousands of particles in a single draw call without CPU buffer uploads.
3. **Exhibition Procedural Artwork Plates (`ExhibitionPlate.tsx`)**: Used lightweight 2D canvas harmonic plates with explicit `PLACEHOLDER ARTWORK` labels instead of additional WebGL contexts, keeping 1 authoritative `<Canvas>`.
4. **Playground Artwork Exhibits (`PlaygroundSection.tsx`)**: Replaced developer-style sliders/dropdowns with three curated artworks (`Harmonic Field`, `Optical Matter`, `Parametric Form`), keeping raw parameter tuning in `/lab`.
5. **Honest Connection Section (`ConnectionSection.tsx`)**: Removed misleading fake form submission and replaced with unobstructed Closing Ring framing, copyable placeholder email, and explicit static-build notice.
