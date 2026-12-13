# Design System — Experimental Editorial Futurism

## 1. Color Palette & Typography
- **Palette:** Paper `#EAE8E1`, Carbon `#111111`, Titanium `#96999F`, Signal `#C4F82A`, White `#FFFFFF`.
- **Typography:** `Space Grotesk` (display & body) + `JetBrains Mono` (metadata & editorial indices).
- **Personal Portfolio Identity (`src/config/portfolioIdentity.ts`):** Editable placeholders for owner name, role, introduction, and availability; production-facing technical demo labels are removed from `/` and isolated to `/lab`.

## 2. Three Hero Composition Prototypes (TASK 004)

1. **Layout A — Editorial Exhibition (`layout-a`):** Asymmetrical 12-column editorial grid pairing oversized `DIGITAL MATTER` display typography, intro copy, and right-anchored sculpture; dedicated upper-bay mobile framing (`360px`–`430px`) with zero frosted-glass cards.
2. **Layout B — Immersive Canvas (`layout-b`):** Dominant central sculpture framed by corner-distributed metadata, availability, and bottom-anchored display headline.
3. **Layout C — Spatial Typography (`layout-c`):** Monumental `z-0` display typography layered behind the `z-10` transparent WebGL canvas (`alpha: true`), with foreground editorial metadata at `z-20`.
