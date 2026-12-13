import * as THREE from 'three'

const TEXTURE_KEYS = [
  'map',
  'alphaMap',
  'aoMap',
  'bumpMap',
  'displacementMap',
  'emissiveMap',
  'envMap',
  'lightMap',
  'metalnessMap',
  'normalMap',
  'roughnessMap',
  'specularMap',
] as const

export interface DisposeOptions {
  /**
   * Set true only when the caller exclusively owns textures attached to the material.
   * Defaults to false to avoid disposing textures shared across materials.
   */
  disposeTextures?: boolean
  /**
   * Optional registry of shared textures that must never be disposed by material cleanup.
   */
  sharedTextures?: WeakSet<THREE.Texture> | Set<THREE.Texture>
}

export function disposeMaterial(material: THREE.Material, options: DisposeOptions = {}): void {
  const { disposeTextures = false, sharedTextures } = options

  if (disposeTextures) {
    const record = material as unknown as Record<string, unknown>
    for (const key of TEXTURE_KEYS) {
      const value = record[key]
      if (value instanceof THREE.Texture && !sharedTextures?.has(value)) {
        value.dispose()
      }
    }
  }

  material.dispose()
}

export function disposeObject3D(root: THREE.Object3D, options: DisposeOptions = {}): void {
  root.traverse((child) => {
    if (
      child instanceof THREE.Mesh ||
      child instanceof THREE.Line ||
      child instanceof THREE.Points
    ) {
      child.geometry?.dispose()
      if (Array.isArray(child.material)) {
        for (const mat of child.material) {
          disposeMaterial(mat, options)
        }
      } else if (child.material) {
        disposeMaterial(child.material, options)
      }
    }
  })
}
