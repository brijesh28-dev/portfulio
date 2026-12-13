# Design System — Experimental Editorial Futurism

**Working Direction:** *DIGITAL MATTER* — Experimental editorial futurism contrasting stark architectural typography with living, reactive 3D matter.

---

## 1. Color Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-carbon` | `#111111` | Primary deep canvas/page ground (replaces generic pure `#000000`) |
| `--color-paper` | `#EAE8E1` | Warm editorial light surface / inverted contrast sections |
| `--color-titanium` | `#96999F` | Secondary metadata, hairline rules, muted captions |
| `--color-signal` | `#C4F82A` | High-voltage focal accent, active indicators, `:focus-visible` rings |
| `--color-white` | `#FFFFFF` | Primary high-contrast headlines and active foreground ink on Carbon |

### Contrast Guardrails
- Body copy on Carbon (`#111111`) uses White (`#FFFFFF`) or Paper (`#EAE8E1`) for >= 12:1 contrast.
- Signal (`#C4F82A`) is paired with Carbon (`#111111`) ink when used as a filled badge/button (`#111111` on `#C4F82A`), never `#FFFFFF` on `#C4F82A`.

---

## 2. Typography Combinations (Verified Open-Source / SIL OFL v1.1)

All three combinations pair an oversized grotesk display face with a crisp technical monospace face, licensed under the **SIL Open Font License (OFL v1.1)** via Google Fonts / Fontsource:

### Option 1 (Recommended): **Space Grotesk + JetBrains Mono**
- **Display / Editorial Sans:** `Space Grotesk` (weights 400, 500, 700) — geometric grotesk with subtle engineered quirks that pair naturally with generative 3D geometry.
- **Technical Monospace:** `JetBrains Mono` (weights 400, 500) — tall x-height and crisp numerals for coordinates, FPS/tier telemetry, and index labels (`01 / ARRIVAL`).
- **License:** SIL OFL v1.1 (free commercial & web embedding).

### Option 2: **Syne + IBM Plex Mono**
- **Display / Avant-Garde Sans:** `Syne` (weights 600, 700, 800) — wide, sculptural letterforms for brutalist/editorial hero headlines.
- **Technical Monospace:** `IBM Plex Mono` (weights 400, 500) — Swiss/engineered clarity for metadata and navigation indices.
- **License:** SIL OFL v1.1.

### Option 3: **Plus Jakarta Sans + Space Mono**
- **Display / Body Sans:** `Plus Jakarta Sans` (weights 400, 600, 700) — clean neo-grotesk legibility for long-form case studies.
- **Technical Monospace:** `Space Mono` (weights 400, 700) — retro-futuristic technical accent for section markers and interactive tags.
- **License:** SIL OFL v1.1.

---

## 3. Composition & Layout Principles

- **Asymmetrical Editorial Grids:** 12-column responsive grid with intentional negative space (35–50% open breathing room) and offset typographic anchors.
- **Sharp Geometry:** `0px`–`2px` border radii (`rounded-none` / `rounded-xs`), `1px` architectural hairlines (`border-white/15` or `border-[#111111]/15`).
- **Layered DOM + WebGL:** Full-bleed WebGL canvas (`z-0`) behind editorial DOM typography (`z-10`), using subtle scrims only where text crosses high-luminance 3D highlights.
- **Anti-Patterns Explicitly Forbidden:**
  - Generic SaaS hero + 3-column feature card grids
  - Excessive blurred glassmorphism blobs
  - Decorative multi-stop neon gradients
  - Rounded pill-card bloat
