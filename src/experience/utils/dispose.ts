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

export function disposeMaterial(material: THREE.Material): void {
  const record = material as unknown as Record<string, unknown>
  for (const key of TEXTURE_KEYS) {
    const value = record[key]
    if (value instanceof THREE.Texture) {
      value.dispose()
    }
  }
  material.dispose()
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((child) => {
    if (
      child instanceof THREE.Mesh ||
      child instanceof THREE.Line ||
      child instanceof THREE.Points
    ) {
      child.geometry?.dispose()
      if (Array.isArray(child.material)) {
        for (const mat of child.material) {
          disposeMaterial(mat)
        }
      } else if (child.material) {
        disposeMaterial(child.material)
      }
    }
  })
}
