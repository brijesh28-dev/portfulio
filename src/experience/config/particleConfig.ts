import type { QualityTier } from '@/experience/utils/deviceTier'

const PARTICLE_COUNTS: Record<QualityTier, number> = {
  low: 1200,
  medium: 3000,
  high: 6500,
  ultra: 10000,
}

export function getParticleCountForTier(tier: QualityTier): number {
  return PARTICLE_COUNTS[tier]
}
