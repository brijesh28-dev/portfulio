import { describe, expect, it } from 'vitest'
import { getParticleCountForTier } from '@/experience/config/particleConfig'

describe('LivingMatterParticles', () => {
  it('scales particle counts monotonically across quality tiers', () => {
    const low = getParticleCountForTier('low')
    const medium = getParticleCountForTier('medium')
    const high = getParticleCountForTier('high')
    const ultra = getParticleCountForTier('ultra')

    expect(low).toBeLessThan(medium)
    expect(medium).toBeLessThan(high)
    expect(high).toBeLessThan(ultra)
    expect(low).toBeGreaterThanOrEqual(1000)
  })
})
