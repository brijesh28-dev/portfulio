import * as THREE from 'three'
import { describe, expect, it, vi } from 'vitest'
import { disposeMaterial, disposeObject3D } from '@/experience/utils/dispose'

describe('dispose utilities', () => {
  it('disposes attached textures and material', () => {
    const texture = new THREE.Texture()
    const texDispose = vi.spyOn(texture, 'dispose')
    const material = new THREE.MeshStandardMaterial({ map: texture })
    const matDispose = vi.spyOn(material, 'dispose')

    disposeMaterial(material)

    expect(texDispose).toHaveBeenCalledTimes(1)
    expect(matDispose).toHaveBeenCalledTimes(1)
  })

  it('disposes geometry and materials across an Object3D hierarchy', () => {
    const group = new THREE.Group()
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshBasicMaterial()
    const geoDispose = vi.spyOn(geometry, 'dispose')
    const matDispose = vi.spyOn(material, 'dispose')

    group.add(new THREE.Mesh(geometry, material))
    disposeObject3D(group)

    expect(geoDispose).toHaveBeenCalledTimes(1)
    expect(matDispose).toHaveBeenCalledTimes(1)
  })
})
