import { describe, expect, it } from 'vitest'
import type { SculptureVariation } from '@/experience/config/sceneConfig'
import { createLivingMatterGeometry } from '@/experience/geometry/livingMatterGeometries'

const VARIATIONS: SculptureVariation[] = ['loop-a', 'loop-b', 'loop-c']

describe('livingMatterGeometries (Refined Loop Variations)', () => {
  it.each(VARIATIONS)('generates valid %s geometry with normals and zero NaNs', (variation) => {
    const geo = createLivingMatterGeometry(variation, 'medium')
    const pos = geo.getAttribute('position')
    const norm = geo.getAttribute('normal')

    expect(pos).toBeDefined()
    expect(norm).toBeDefined()
    expect(pos.count).toBeGreaterThan(500)
    expect(norm.count).toBe(pos.count)

    for (let i = 0; i < pos.count; i += 1) {
      expect(Number.isFinite(pos.getX(i))).toBe(true)
      expect(Number.isFinite(pos.getY(i))).toBe(true)
      expect(Number.isFinite(pos.getZ(i))).toBe(true)
      expect(Number.isFinite(norm.getX(i))).toBe(true)
      expect(Number.isFinite(norm.getY(i))).toBe(true)
      expect(Number.isFinite(norm.getZ(i))).toBe(true)
    }

    geo.dispose()
  })

  it.each(VARIATIONS)('scales vertex budget from low to ultra for %s', (variation) => {
    const lowGeo = createLivingMatterGeometry(variation, 'low')
    const ultraGeo = createLivingMatterGeometry(variation, 'ultra')

    expect(ultraGeo.getAttribute('position').count).toBeGreaterThan(
      lowGeo.getAttribute('position').count,
    )

    lowGeo.dispose()
    ultraGeo.dispose()
  })
})
