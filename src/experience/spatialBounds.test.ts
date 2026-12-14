import { describe, expect, it } from 'vitest'
import { measureSculptureZoneFit } from '@/experience/spatialBounds'

describe('measureSculptureZoneFit', () => {
  it('returns hasZone false when no sculpture zone element exists in DOM', () => {
    const result = measureSculptureZoneFit('arrival', 1440, 900)
    expect(result.hasZone).toBe(false)
    expect(result.scaleFactor).toBe(1)
  })

  it('computes scaleFactor and NDC center from an active sculpture zone rect', () => {
    const section = document.createElement('section')
    section.id = 'arrival'
    const zone = document.createElement('div')
    zone.setAttribute('data-sculpture-zone', 'true')
    zone.getBoundingClientRect = () =>
      ({
        left: 720,
        top: 100,
        right: 1320,
        bottom: 600,
        width: 600,
        height: 500,
        x: 720,
        y: 100,
        toJSON: () => ({}),
      }) as DOMRect
    section.appendChild(zone)
    document.body.appendChild(section)

    const result = measureSculptureZoneFit('arrival', 1440, 900)
    expect(result.hasZone).toBe(true)
    expect(result.scaleFactor).toBe(1)
    expect(result.centerNdcX).toBeGreaterThan(0)

    document.body.removeChild(section)
  })
})
