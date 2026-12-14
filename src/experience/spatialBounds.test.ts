import * as THREE from 'three'
import { afterEach, describe, expect, it } from 'vitest'
import {
  clearZoneCache,
  computeProjectedBoundsFit,
  getCachedSculptureZone,
} from '@/experience/spatialBounds'

describe('spatialBounds projected containment', () => {
  afterEach(() => {
    clearZoneCache()
    document.body.innerHTML = ''
  })

  it('returns null when no sculpture zone exists in DOM', () => {
    expect(getCachedSculptureZone('arrival', 1440, 900)).toBeNull()
  })

  it('scales down projected geometry to fit within a constrained mobile DOM bay', () => {
    const section = document.createElement('section')
    section.id = 'arrival'
    const zone = document.createElement('div')
    zone.setAttribute('data-sculpture-zone', 'true')
    zone.getBoundingClientRect = () =>
      ({
        left: 20,
        top: 60,
        right: 370,
        bottom: 260,
        width: 350,
        height: 200,
        x: 20,
        y: 60,
        toJSON: () => ({}),
      }) as DOMRect
    section.appendChild(zone)
    document.body.appendChild(section)

    const camera = new THREE.PerspectiveCamera(42, 390 / 844, 0.1, 100)
    camera.position.set(0, 0, 4.9)
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld()

    const geo = new THREE.BoxGeometry(2.8, 2.8, 1.0)
    const fit = computeProjectedBoundsFit(
      geo,
      camera,
      new THREE.Vector3(0, 0, 0),
      new THREE.Euler(0, 0, 0),
      1.0,
      'arrival',
      390,
      844,
    )

    expect(fit.visible).toBe(true)
    expect(fit.fitScale).toBeLessThan(1.0)
    expect(fit.fitScale).toBeGreaterThan(0.1)
    geo.dispose()
  })
})
