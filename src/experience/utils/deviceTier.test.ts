import { describe, expect, it } from 'vitest'
import {
  detectQualityTier,
  getQualityProfile,
  stepDownQualityTier,
} from '@/experience/utils/deviceTier'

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

  it('returns high tier for capable mid-high desktop environments', () => {
    expect(
      detectQualityTier({
        hardwareConcurrency: 6,
        deviceMemory: 6,
        isCoarsePointer: false,
        viewportWidth: 1440,
      }),
    ).toBe('high')
  })

  it('returns ultra tier for high-spec desktop environments', () => {
    expect(
      detectQualityTier({
        hardwareConcurrency: 8,
        deviceMemory: 8,
        isCoarsePointer: false,
        viewportWidth: 1440,
      }),
    ).toBe('ultra')
  })

  it('steps down quality tiers monotonically and stops at low', () => {
    expect(stepDownQualityTier('ultra')).toBe('high')
    expect(stepDownQualityTier('high')).toBe('medium')
    expect(stepDownQualityTier('medium')).toBe('low')
    expect(stepDownQualityTier('low')).toBeNull()
  })

  it('maps quality profiles with bounded dpr and postprocessing gates', () => {
    expect(getQualityProfile('low').dpr).toEqual([1, 1])
    expect(getQualityProfile('low').enablePostprocessing).toBe(false)
    expect(getQualityProfile('medium').dpr).toEqual([1, 1.25])
    expect(getQualityProfile('medium').enablePostprocessing).toBe(false)
    expect(getQualityProfile('high').dpr).toEqual([1, 1.5])
    expect(getQualityProfile('high').enablePostprocessing).toBe(true)
    expect(getQualityProfile('ultra').dpr).toEqual([1, 2])
    expect(getQualityProfile('ultra').multisampling).toBe(4)
  })
})
