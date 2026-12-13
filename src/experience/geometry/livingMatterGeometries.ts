import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { SculptureVariation } from '@/experience/config/sceneConfig'
import type { QualityTier } from '@/experience/utils/deviceTier'

interface SegmentBudget {
  uSegments: number
  vSegments: number
}

export function getGeometryBudget(tier: QualityTier): SegmentBudget {
  switch (tier) {
    case 'low':
      return { uSegments: 64, vSegments: 20 }
    case 'medium':
      return { uSegments: 96, vSegments: 28 }
    case 'high':
      return { uSegments: 140, vSegments: 36 }
    case 'ultra':
      return { uSegments: 180, vSegments: 44 }
  }
}

function buildParametricTube(
  uSegments: number,
  vSegments: number,
  spineFn: (u: number, out: THREE.Vector3) => void,
  radiusFn: (u: number, v: number) => number,
  twistTurns: number,
): THREE.BufferGeometry {
  const positions = new Float32Array((uSegments + 1) * (vSegments + 1) * 3)
  const uvs = new Float32Array((uSegments + 1) * (vSegments + 1) * 2)
  const indices: number[] = []

  const p = new THREE.Vector3()
  const pNext = new THREE.Vector3()
  const tangent = new THREE.Vector3()
  const normal = new THREE.Vector3()
  const binormal = new THREE.Vector3()
  const up = new THREE.Vector3(0, 1, 0)
  const altUp = new THREE.Vector3(1, 0, 0)

  const eps = 0.001

  for (let i = 0; i <= uSegments; i += 1) {
    const uNorm = i / uSegments
    const u = uNorm * Math.PI * 2
    spineFn(u, p)
    spineFn(u + eps, pNext)

    tangent.subVectors(pNext, p).normalize()
    const refUp = Math.abs(tangent.dot(up)) > 0.94 ? altUp : up
    normal.crossVectors(tangent, refUp).normalize()
    binormal.crossVectors(tangent, normal).normalize()

    const twist = uNorm * Math.PI * 2 * twistTurns

    for (let j = 0; j <= vSegments; j += 1) {
      const vNorm = j / vSegments
      const v = vNorm * Math.PI * 2
      const angle = v + twist
      const r = radiusFn(u, v)

      const cosA = Math.cos(angle)
      const sinA = Math.sin(angle)

      const vx = p.x + (normal.x * cosA + binormal.x * sinA) * r
      const vy = p.y + (normal.y * cosA + binormal.y * sinA) * r
      const vz = p.z + (normal.z * cosA + binormal.z * sinA) * r

      const idx = i * (vSegments + 1) + j
      positions[idx * 3] = vx
      positions[idx * 3 + 1] = vy
      positions[idx * 3 + 2] = vz
      uvs[idx * 2] = uNorm
      uvs[idx * 2 + 1] = vNorm
    }
  }

  for (let i = 0; i < uSegments; i += 1) {
    for (let j = 0; j < vSegments; j += 1) {
      const a = i * (vSegments + 1) + j
      const b = (i + 1) * (vSegments + 1) + j
      const c = (i + 1) * (vSegments + 1) + (j + 1)
      const d = i * (vSegments + 1) + (j + 1)

      indices.push(a, b, d)
      indices.push(b, c, d)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Variation A: Twisted organic loop with a distinctive hollow silhouette.
 */
export function createTwistedLoopGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  return buildParametricTube(
    uSegments,
    vSegments,
    (u, out) => {
      const x = Math.sin(u) + 0.42 * Math.sin(2 * u)
      const y = Math.cos(u) - 0.38 * Math.cos(2 * u)
      const z = 0.52 * Math.sin(3 * u)
      out.set(x * 0.92, y * 0.92, z * 0.92)
    },
    (u, v) => {
      const base = 0.26 + 0.07 * Math.sin(u * 3)
      const lobe = 0.055 * Math.cos(v * 2 + u)
      return base + lobe
    },
    1.5,
  )
}

/**
 * Variation B: Folded fluid ribbon with interconnected surfaces and controlled asymmetry.
 */
export function createFoldedRibbonGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  return buildParametricTube(
    uSegments,
    vSegments,
    (u, out) => {
      const denom = 1 + Math.sin(u) * Math.sin(u) * 0.45
      const x = (1.35 * Math.cos(u)) / denom
      const y = (1.15 * Math.sin(u) * Math.cos(u)) / denom + 0.22 * Math.sin(2 * u)
      const z = 0.48 * Math.sin(u) + 0.24 * Math.cos(3 * u)
      out.set(x, y, z)
    },
    (u, v) => {
      // Elliptical flattened ribbon cross-section
      const flat = 0.34 * Math.abs(Math.cos(v)) + 0.11
      const taper = 0.85 + 0.25 * Math.sin(u * 2 + 0.7)
      return flat * taper
    },
    2,
  )
}

/**
 * Variation C: Organic cellular sculpture with smooth cavities and flowing deformation.
 */
export function createCellularSculptureGeometry(tier: QualityTier): THREE.BufferGeometry {
  const detail = tier === 'low' ? 18 : tier === 'medium' ? 28 : tier === 'high' ? 40 : 52
  const raw = new THREE.IcosahedronGeometry(1.18, detail)
  const geometry = mergeVertices(raw)
  raw.dispose()
  const pos = geometry.attributes.position
  if (!pos) {
    return geometry
  }

  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i)
    const dir = v.clone().normalize()
    const theta = Math.atan2(dir.z, dir.x)
    const phi = Math.acos(Math.max(-1, Math.min(1, dir.y)))

    // Coherent cellular cavities + asymmetric organic lobes
    const cavities =
      Math.sin(theta * 3 + Math.cos(phi * 2)) * Math.sin(phi * 3) * 0.24 -
      Math.cos(theta * 2 - phi * 2) * 0.14
    const ridge = Math.sin(dir.x * 3.1 + dir.y * 2.4) * Math.cos(dir.z * 2.7) * 0.16
    const scale = 1.0 + cavities + ridge

    v.copy(dir).multiplyScalar(1.18 * scale)
    pos.setXYZ(i, v.x, v.y, v.z)
  }

  pos.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}

export function createLivingMatterGeometry(
  variation: SculptureVariation,
  tier: QualityTier,
): THREE.BufferGeometry {
  switch (variation) {
    case 'loop':
      return createTwistedLoopGeometry(tier)
    case 'ribbon':
      return createFoldedRibbonGeometry(tier)
    case 'cellular':
      return createCellularSculptureGeometry(tier)
  }
}
