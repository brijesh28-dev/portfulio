import type { QualityTier } from '@/experience/utils/deviceTier'

export type SculptureVariation = 'loop-a' | 'loop-b' | 'loop-c'
export type MaterialMode = 'hybrid' | 'glass' | 'metal'
export type HeroLayout = 'layout-a' | 'layout-b' | 'layout-c'
export type CameraFraming = 'hero' | 'closeup' | 'side' | 'top'
export type EnvironmentPreset = 'editorial' | 'studio' | 'high-contrast'

export interface ExperienceConfig {
  variation: SculptureVariation
  materialMode: MaterialMode
  heroLayout: HeroLayout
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
  variation: 'loop-a',
  materialMode: 'hybrid',
  heroLayout: 'layout-a',
  deformationStrength: 0.11,
  animationSpeed: 0.45,
  pointerInfluence: 0.32,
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
  'loop-a': {
    label: 'Möbius Loop',
    code: 'LOOP-A',
    description: 'Continuous Möbius-inspired elliptical band with smooth half-twist curvature.',
  },
  'loop-b': {
    label: 'Asymmetric Tension',
    code: 'LOOP-B',
    description:
      'Twisted sculptural loop with deliberate thickness modulation and asymmetric tension.',
  },
  'loop-c': {
    label: 'Organic Branching',
    code: 'LOOP-C',
    description:
      'Fluid primary loop bridged by a secondary organic arch with clean negative space.',
  },
}

export const MATERIAL_META: Record<
  MaterialMode,
  { label: string; code: string; description: string }
> = {
  hybrid: {
    label: 'Obsidian-Titanium',
    code: 'MAT-01',
    description: 'Primary obsidian-titanium hybrid with broad studio strip reflections.',
  },
  glass: {
    label: 'Optical Glass',
    code: 'MAT-02',
    description: 'Clear optical glass with controlled chromatic dispersion and clean refraction.',
  },
  metal: {
    label: 'Liquid Titanium',
    code: 'MAT-03',
    description: 'Polished liquid titanium metallic surface for studio reflection comparison.',
  },
}

export const HERO_LAYOUT_META: Record<
  HeroLayout,
  { label: string; code: string; description: string }
> = {
  'layout-a': {
    label: 'Editorial Exhibition',
    code: 'LAY-A',
    description: 'Oversized typography integrated with the sculpture on an asymmetrical grid.',
  },
  'layout-b': {
    label: 'Immersive Canvas',
    code: 'LAY-B',
    description: 'Dominant central sculpture with typography distributed around viewport edges.',
  },
  'layout-c': {
    label: 'Spatial Typography',
    code: 'LAY-C',
    description:
      'Monumental background display typography layered behind the translucent sculpture.',
  },
}
