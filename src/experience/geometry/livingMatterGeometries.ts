import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { SculptureVariation } from '@/experience/config/sceneConfig'
import type { DirectorGeometryMode } from '@/experience/sceneDirector'
import type { QualityTier } from '@/experience/utils/deviceTier'

interface SegmentBudget {
  uSegments: number
  vSegments: number
}

export function getGeometryBudget(tier: QualityTier): SegmentBudget {
  switch (tier) {
    case 'low':
      return { uSegments: 72, vSegments: 24 }
    case 'medium':
      return { uSegments: 112, vSegments: 32 }
    case 'high':
      return { uSegments: 160, vSegments: 40 }
    case 'ultra':
      return { uSegments: 200, vSegments: 48 }
  }
}

function buildSculptedLoop(
  uSegments: number,
  vSegments: number,
  spineFn: (u: number, out: THREE.Vector3) => void,
  crossSectionFn: (u: number, v: number) => { rx: number; ry: number },
  twistTurns: number,
): THREE.BufferGeometry {
  const positions = new Float32Array((uSegments + 1) * (vSegments + 1) * 3)
  const uvs = new Float32Array((uSegments + 1) * (vSegments + 1) * 2)
  const indices: number[] = []

  const p = new THREE.Vector3()
  const pPrev = new THREE.Vector3()
  const pNext = new THREE.Vector3()
  const tangent = new THREE.Vector3()
  const normal = new THREE.Vector3()
  const binormal = new THREE.Vector3()
  const up = new THREE.Vector3(0, 1, 0)
  const altUp = new THREE.Vector3(1, 0, 0)
  const eps = 0.002

  for (let i = 0; i <= uSegments; i += 1) {
    const uNorm = i / uSegments
    const u = uNorm * Math.PI * 2
    spineFn(u, p)
    spineFn(u - eps, pPrev)
    spineFn(u + eps, pNext)

    tangent.subVectors(pNext, pPrev).normalize()
    const refUp = Math.abs(tangent.dot(up)) > 0.92 ? altUp : up
    normal.crossVectors(tangent, refUp).normalize()
    binormal.crossVectors(tangent, normal).normalize()

    const twist = uNorm * Math.PI * 2 * twistTurns

    for (let j = 0; j <= vSegments; j += 1) {
      const vNorm = j / vSegments
      const v = vNorm * Math.PI * 2
      const { rx, ry } = crossSectionFn(u, v)

      const localX = Math.cos(v) * rx
      const localY = Math.sin(v) * ry
      const cosT = Math.cos(twist)
      const sinT = Math.sin(twist)
      const rxRot = localX * cosT - localY * sinT
      const ryRot = localX * sinT + localY * cosT

      const vx = p.x + normal.x * rxRot + binormal.x * ryRot
      const vy = p.y + normal.y * rxRot + binormal.y * ryRot
      const vz = p.z + normal.z * rxRot + binormal.z * ryRot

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
 * Variation A: Continuous Möbius-inspired form with smooth elliptical band and gentle twist.
 */
export function createMobiusLoopGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  return buildSculptedLoop(
    uSegments,
    vSegments,
    (u, out) => {
      const x = 1.16 * Math.cos(u) + 0.14 * Math.cos(2 * u)
      const y = 0.92 * Math.sin(u) + 0.16 * Math.sin(2 * u)
      const z = 0.38 * Math.sin(2 * u)
      out.set(x, y, z)
    },
    (u, _v) => {
      const swell = 1.0 + 0.14 * Math.sin(u + 0.4)
      return { rx: 0.33 * swell, ry: 0.15 * swell }
    },
    1.0,
  )
}

/**
 * Variation B: Twisted sculptural loop with deliberate asymmetric tension and thickness modulation.
 */
export function createTwistedTensionLoopGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  return buildSculptedLoop(
    uSegments,
    vSegments,
    (u, out) => {
      const x = 1.08 * Math.cos(u) + 0.34 * Math.cos(2 * u - 0.35)
      const y = 1.02 * Math.sin(u) - 0.26 * Math.sin(2 * u + 0.25)
      const z = 0.46 * Math.sin(3 * u - 0.5)
      out.set(x, y, z)
    },
    (u, _v) => {
      const tension = 0.16 + 0.15 * (0.5 + 0.5 * Math.sin(u - 0.7))
      return { rx: tension * 1.18, ry: tension * 0.78 }
    },
    1.5,
  )
}

/**
 * Variation C: Fluid loop with controlled organic branching (primary loop + secondary arch).
 */
export function createBranchedLoopGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  const primary = buildSculptedLoop(
    uSegments,
    vSegments,
    (u, out) => {
      const x = 1.12 * Math.cos(u) + 0.18 * Math.cos(2 * u)
      const y = 0.96 * Math.sin(u) - 0.12 * Math.cos(u)
      const z = 0.32 * Math.sin(2 * u + 0.3)
      out.set(x, y, z)
    },
    (u, _v) => {
      const swell = 0.23 + 0.08 * Math.cos(u * 2 - 0.5)
      return { rx: swell * 1.15, ry: swell * 0.85 }
    },
    1.0,
  )

  const branch = buildSculptedLoop(
    Math.max(48, Math.round(uSegments * 0.75)),
    Math.max(18, Math.round(vSegments * 0.75)),
    (u, out) => {
      const x = 0.78 * Math.cos(u + 0.4) - 0.22
      const y = 0.62 * Math.sin(u) * Math.cos(u * 0.5) + 0.28
      const z = 0.58 * Math.sin(u + 0.6)
      out.set(x, y, z)
    },
    (u, _v) => {
      const r = 0.15 + 0.06 * Math.sin(u * 2 + 0.8)
      return { rx: r * 1.1, ry: r * 0.85 }
    },
    0.5,
  )

  const merged = mergeGeometries([primary, branch], false)
  primary.dispose()
  branch.dispose()
  if (!merged) {
    return createMobiusLoopGeometry(tier)
  }
  merged.computeVertexNormals()
  return merged
}

export function createParametricFormGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  return buildSculptedLoop(
    uSegments,
    vSegments,
    (u, out) => {
      const x = (0.72 + 0.34 * Math.cos(3 * u)) * Math.cos(2 * u)
      const y = (0.72 + 0.34 * Math.cos(3 * u)) * Math.sin(2 * u) * 0.72
      const z = 0.42 * Math.sin(3 * u)
      out.set(x, y, z)
    },
    (u, _v) => {
      const r = 0.14 + 0.05 * Math.sin(u * 4)
      return { rx: r * 1.25, ry: r * 0.78 }
    },
    1.5,
  )
}

export function createClosingRingGeometry(tier: QualityTier): THREE.BufferGeometry {
  const { uSegments, vSegments } = getGeometryBudget(tier)
  const geo = new THREE.TorusGeometry(1.12, 0.11, Math.max(24, vSegments), Math.max(96, uSegments))
  geo.computeVertexNormals()
  return geo
}

export function createLivingMatterGeometry(
  variation: SculptureVariation,
  tier: QualityTier,
): THREE.BufferGeometry {
  switch (variation) {
    case 'loop-a':
      return createMobiusLoopGeometry(tier)
    case 'loop-b':
      return createTwistedTensionLoopGeometry(tier)
    case 'loop-c':
      return createBranchedLoopGeometry(tier)
  }
}

export function createDirectorGeometry(
  mode: DirectorGeometryMode,
  tier: QualityTier,
): THREE.BufferGeometry {
  if (mode === 'parametric') {
    return createParametricFormGeometry(tier)
  }
  if (mode === 'closing-ring') {
    return createClosingRingGeometry(tier)
  }
  return createLivingMatterGeometry(mode, tier)
}
