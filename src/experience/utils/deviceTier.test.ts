import { describe, expect, it } from 'vitest'
import { detectQualityTier, getQualityProfile } from '@/experience/utils/deviceTier'

describe('deviceTier', () => {
  it('forces low tier when prefersReducedMotion is enabled', () => {
    expect(
      detectQualityTier({
        hardwareConcurrency: 16,
        deviceMemory: 32,
        viewportWidth: 1920,
        prefersReducedMotion: true,
      }),
    ).toBe('low')
  })

  it('returns low tier for constrained hardware', () => {
    expect(
      detectQualityTier({
        hardwareConcurrency: 2,
        deviceMemory: 2,
        viewportWidth: 1440,
      }),
    ).toBe('low')
  })

  it('returns medium tier for mobile or mid-range devices', () => {
    expect(
      detectQualityTier({
        hardwareConcurrency: 8,
        deviceMemory: 8,
        isCoarsePointer: true,
        viewportWidth: 390,
      }),
    ).toBe('medium')
  })

  it('returns high tier for capable desktop environments', () => {
    expect(
      detectQualityTier({
        hardwareConcurrency: 8,
        deviceMemory: 8,
        isCoarsePointer: false,
        viewportWidth: 1440,
      }),
    ).toBe('high')
  })

  it('maps quality profiles with bounded dpr and postprocessing gates', () => {
    expect(getQualityProfile('low')).toEqual({
      tier: 'low',
      dpr: [1, 1],
      enablePostprocessing: false,
      multisampling: 0,
    })
    expect(getQualityProfile('medium').dpr).toEqual([1, 1.5])
    expect(getQualityProfile('high').dpr).toEqual([1, 2])
  })
})
