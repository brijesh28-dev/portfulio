# Sculpture Experiments — Living Matter Variations

Three original procedural geometry variations built in `src/experience/geometry/livingMatterGeometries.ts` and deformed in real time by 3D Simplex noise + pointer surface disturbance (`src/shaders/common/simplex3d.glsl.ts`).

---

## 1. Geometry Variations

| ID | Name | Mathematical / Parametric Construction | Visual Character |
| :--- | :--- | :--- | :--- |
| **VAR-A (`loop`)** | Twisted Organic Loop | Closed parametric tube swept along a trefoil-elliptical 3D spine with `1.5` twist turns and modulated cross-sectional radius. | Distinctive hollow silhouette that frames negative space cleanly on desktop. |
| **VAR-B (`ribbon`)** | Folded Fluid Ribbon | Closed asymmetric figure-8 lemniscate spine with flattened elliptical cross-section (`0.34 * |cos(v)| + 0.11`) and `2` twist turns. | Interconnected sweeping ribbon surfaces catching grazing highlights. |
| **VAR-C (`cellular`)** | Organic Cellular Form | Welded (`mergeVertices`) icosahedral shell displaced by coherent spherical harmonic cavities and ridges before `computeVertexNormals()`. | Multi-lobed organic mass with smooth inward cavities and flowing ridges. |

---

## 2. Vertex Budget Scaling (`QualityTier`)

| Tier | `loop` / `ribbon` Segments (`u × v`) | `cellular` Icosahedron Detail | Approximate Triangles |
| :--- | :--- | :--- | :--- |
| `low` | `64 × 20` | `18` | `2,560` (`loop`/`ribbon`) / `6,480` (`cellular`) |
| `medium` | `96 × 28` | `28` | `5,376` / `15,680` |
| `high` | `140 × 36` | `40` | `10,080` / `32,000` |
| `ultra` | `180 × 44` | `52` | `15,840` / `54,080` |

---

## 3. Coherent Deformation & Normal Stability

- **Vertex Displacement:** `livingMatterDisplace(pos, nrm, t, strength, ptr, ptrStrength)` combines two octaves of 3D Simplex noise (`snoise`) with an exponential radial pointer ripple (`exp(-dist * 1.65) * sin(...)`) and localized push.
- **Stable Normals:** Finite-difference tangent sampling (`lmEps = 0.035`) recomputes `objectNormal` in the vertex shader so reflections and Fresnel edges remain coherent under dynamic deformation.
- **Seamless Topology:** Welding `IcosahedronGeometry` vertices via `mergeVertices()` eliminated triangle-edge splitting under vertex displacement.
