import { describe, expect, it } from 'vitest'
import { SECTION_ORDER } from '@/config/portfolioContent'
import { resolveDirective } from '@/experience/sceneDirector'

describe('sceneDirector', () => {
  it('defines distinct visual directives across all six sections', () => {
    const directives = SECTION_ORDER.map((s) =>
      resolveDirective(s.id, 'parametric', 'webgl-shaders'),
    )

    expect(directives).toHaveLength(6)
    // Identity shrinks & retreats away from typography
    expect(directives[1]!.sculptureScale).toBeLessThan(0.6)
    // Exhibition retreats primary sculpture
    expect(directives[2]!.sculptureScale).toBeLessThan(0.4)
    // Capabilities hides solid sculpture in favor of GPU particle universe
    expect(directives[3]!.sculptureVisible).toBe(false)
    expect(directives[3]!.particleOpacity).toBeGreaterThan(0.8)
    // Connection transitions to closing-ring
    expect(directives[5]!.geometryMode).toBe('closing-ring')
  })

  it('switches Playground directives across Harmonic Field, Optical Matter, and Parametric Form', () => {
    const harmonic = resolveDirective('playground', 'harmonic', 'webgl-shaders')
    const optical = resolveDirective('playground', 'optical', 'webgl-shaders')
    const parametric = resolveDirective('playground', 'parametric', 'webgl-shaders')

    expect(harmonic.sculptureVisible).toBe(false)
    expect(harmonic.particleOpacity).toBeGreaterThan(0.9)

    expect(optical.sculptureVisible).toBe(true)
    expect(optical.materialMode).toBe('glass')

    expect(parametric.sculptureVisible).toBe(true)
    expect(parametric.geometryMode).toBe('parametric')
  })

  it('maps Capabilities clusters to distinct GPU particle formations', () => {
    expect(resolveDirective('capabilities', 'harmonic', 'webgl-shaders').particleFormation).toBe(
      'torus',
    )
    expect(
      resolveDirective('capabilities', 'harmonic', 'motion-choreography').particleFormation,
    ).toBe('helix')
    expect(
      resolveDirective('capabilities', 'harmonic', 'editorial-systems').particleFormation,
    ).toBe('lattice')
    expect(resolveDirective('capabilities', 'harmonic', 'gpu-performance').particleFormation).toBe(
      'orbital',
    )
  })
})
