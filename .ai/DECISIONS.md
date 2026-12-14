# Architectural Decisions — TASK 005

1. **Single Authoritative WebGL Context**: Kept one `<Canvas>` (`SceneCanvas`) across all 6 sections and `/work/:slug` so route and section transitions never allocate duplicate WebGL contexts or trigger context-loss limits.
2. **Editorial Exhibition Hero Default (`layout-a`)**: Preserved `layout-a` (`loop-a` + `hybrid` Obsidian-Titanium) as the provisional signature hero, keeping `layout-b` and `layout-c` available in `/lab`.
3. **Single-Draw-Call GPU Particles (`LivingMatterParticles`)**: Used `THREE.Points` + custom `ShaderMaterial` scaled by `QualityTier` (`1200`–`10000` particles) with zero per-frame CPU buffer uploads and frozen time under `reducedMotion`.
4. **Placeholder Content Discipline**: All personal details, case studies, and contact endpoints in `src/config/portfolioContent.ts` are explicitly marked placeholders without invented achievements or clients.
5. **Automated Review Publishing (`scripts/review-publish.mjs`)**: Captures unique section screenshots (`01`–`06`), `/work/:slug`, mobile `390x844`, and `performance-report.json`, bundles a consolidated ZIP, and attempts Drive sync/upload gracefully.
