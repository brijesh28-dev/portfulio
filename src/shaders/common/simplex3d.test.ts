import * as THREE from 'three'
import { describe, expect, it, vi } from 'vitest'
import {
  applyLivingMatterDisplacement,
  createLivingMatterUniforms,
} from '@/shaders/common/simplex3d.glsl'

describe('simplex3d shader injection (BUG-007)', () => {
  it('composes original customProgramCacheKey instead of overwriting it', () => {
    const material = new THREE.MeshPhysicalMaterial()
    material.customProgramCacheKey = () => 'base-transmission-key'

    const uniforms = createLivingMatterUniforms()
    applyLivingMatterDisplacement(material, uniforms, 'glass-ultra')

    expect(material.customProgramCacheKey()).toBe('base-transmission-key|living-matter-glass-ultra')
    material.dispose()
  })

  it('chains onBeforeCompile idempotently across StrictMode double-invocation', () => {
    const material = new THREE.MeshPhysicalMaterial()
    const originalCompile = vi.fn()
    material.onBeforeCompile = originalCompile

    const uniforms = createLivingMatterUniforms()
    applyLivingMatterDisplacement(material, uniforms, 'metal-high')
    applyLivingMatterDisplacement(material, uniforms, 'metal-high')

    const mockShader = {
      uniforms: {} as Record<string, THREE.IUniform<unknown>>,
      vertexShader: '#include <common>\n#include <beginnormal_vertex>\n#include <begin_vertex>',
      fragmentShader: '',
    } as THREE.WebGLProgramParametersWithUniforms

    material.onBeforeCompile(mockShader, {} as THREE.WebGLRenderer)

    expect(originalCompile).toHaveBeenCalledTimes(1)
    expect(mockShader.vertexShader.match(/livingMatterDisplace/g)?.length).toBeGreaterThanOrEqual(1)
    expect(mockShader.vertexShader.match(/uniform float uTime;/g)?.length).toBe(1)
    material.dispose()
  })
})
