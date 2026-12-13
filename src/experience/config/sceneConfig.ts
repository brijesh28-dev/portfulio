import type { QualityTier } from '@/experience/utils/deviceTier'

export type SculptureVariation = 'loop' | 'ribbon' | 'cellular'
export type MaterialMode = 'glass' | 'metal' | 'hybrid'
export type CameraFraming = 'hero' | 'closeup' | 'side' | 'top'
export type EnvironmentPreset = 'studio' | 'editorial' | 'high-contrast'

export interface ExperienceConfig {
  variation: SculptureVariation
  materialMode: MaterialMode
  deformationStrength: number
  animationSpeed: number
  pointerInfluence: number
  cameraFraming: CameraFraming
  environmentPreset: EnvironmentPreset
  environmentIntensity: number
  qualityOverride: QualityTier | 'auto'
  dprOverride: number | 'auto'
}

export const DEFAULT_EXPERIENCE_CONFIG: ExperienceConfig = {
  variation: 'loop',
  materialMode: 'hybrid',
  deformationStrength: 0.22,
  animationSpeed: 0.65,
  pointerInfluence: 0.38,
  cameraFraming: 'hero',
  environmentPreset: 'editorial',
  environmentIntensity: 1.15,
  qualityOverride: 'auto',
  dprOverride: 'auto',
}

export const VARIATION_META: Record<
  SculptureVariation,
  { label: string; code: string; description: string }
> = {
  loop: {
    label: 'Twisted Organic Loop',
    code: 'VAR-A',
    description: 'Closed parametric trefoil-elliptical loop with modulated hollow silhouette.',
  },
  ribbon: {
    label: 'Folded Fluid Ribbon',
    code: 'VAR-B',
    description: 'Asymmetric figure-8 folded ribbon with interconnected sweeping surfaces.',
  },
  cellular: {
    label: 'Organic Cellular Form',
    code: 'VAR-C',
    description: 'Harmonic multi-lobed shell with smooth inward cavities and flowing ridges.',
  },
}

export const MATERIAL_META: Record<
  MaterialMode,
  { label: string; code: string; description: string }
> = {
  glass: {
    label: 'Optical Glass',
    code: 'MAT-01',
    description:
      'Refractive transmission with controlled chromatic dispersion (Fresnel fallback on medium/low).',
  },
  metal: {
    label: 'Polished Liquid Metal',
    code: 'MAT-02',
    description: 'High-reflectance liquid chrome-titanium surface driven by studio PMREM.',
  },
  hybrid: {
    label: 'Hybrid Translucent',
    code: 'MAT-03',
    description: 'Semi-translucent dark obsidian-titanium body with metallic edge sheen.',
  },
}
