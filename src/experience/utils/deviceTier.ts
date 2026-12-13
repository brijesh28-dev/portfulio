export type QualityTier = 'low' | 'medium' | 'high' | 'ultra'
export type RenderTier = QualityTier | 'fallback'

export interface DeviceCapabilities {
  hardwareConcurrency?: number
  deviceMemory?: number
  isCoarsePointer?: boolean
  prefersReducedMotion?: boolean
  viewportWidth?: number
}

export interface QualityProfile {
  tier: QualityTier
  dpr: [number, number]
  enablePostprocessing: boolean
  multisampling: number
}

const TIER_ORDER: readonly QualityTier[] = ['low', 'medium', 'high', 'ultra']

export function detectDeviceCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {}
  }

  const nav = navigator as Navigator & { deviceMemory?: number }
  const isCoarsePointer =
    typeof window.matchMedia === 'function' ? window.matchMedia('(pointer: coarse)').matches : false
  const prefersReducedMotion =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false

  return {
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    isCoarsePointer,
    prefersReducedMotion,
    viewportWidth: window.innerWidth,
  }
}

export function detectQualityTier(
  capabilities: DeviceCapabilities = detectDeviceCapabilities(),
): QualityTier {
  if (capabilities.prefersReducedMotion) {
    return 'low'
  }

  const cores = capabilities.hardwareConcurrency ?? 4
  const memory = capabilities.deviceMemory ?? 4
  const isSmallOrTouch =
    Boolean(capabilities.isCoarsePointer) || (capabilities.viewportWidth ?? 1280) < 768

  if (cores <= 2 || memory <= 2) {
    return 'low'
  }

  if (isSmallOrTouch || cores <= 4 || memory <= 4) {
    return 'medium'
  }

  if (cores >= 8 && memory >= 8 && !isSmallOrTouch) {
    return 'ultra'
  }

  return 'high'
}

export function stepDownQualityTier(current: QualityTier): QualityTier | null {
  const index = TIER_ORDER.indexOf(current)
  if (index <= 0) {
    return null
  }
  return TIER_ORDER[index - 1] ?? null
}

export function getQualityProfile(tier: QualityTier): QualityProfile {
  switch (tier) {
    case 'low':
      return {
        tier: 'low',
        dpr: [1, 1],
        enablePostprocessing: false,
        multisampling: 0,
      }
    case 'medium':
      return {
        tier: 'medium',
        dpr: [1, 1.25],
        enablePostprocessing: false,
        multisampling: 0,
      }
    case 'high':
      return {
        tier: 'high',
        dpr: [1, 1.5],
        enablePostprocessing: true,
        multisampling: 0,
      }
    case 'ultra':
      return {
        tier: 'ultra',
        dpr: [1, 2],
        enablePostprocessing: true,
        multisampling: 4,
      }
  }
}
