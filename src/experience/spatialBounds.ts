import * as THREE from 'three'
import type { SectionId } from '@/config/portfolioContent'

export interface ZoneRect {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
  visibleHeight: number
}

export interface ProjectedBoundsFit {
  visible: boolean
  fitScale: number
  zone: ZoneRect | null
}

const zoneCache = new Map<string, { rect: ZoneRect | null; timestamp: number }>()
const CACHE_TTL_MS = 120

const tempBox = new THREE.Box3()
const tempCorners = Array.from({ length: 8 }, () => new THREE.Vector3())
const tempMat = new THREE.Matrix4()
const tempQuat = new THREE.Quaternion()
const tempScale = new THREE.Vector3()
const tempPos = new THREE.Vector3()

export function clearZoneCache(): void {
  zoneCache.clear()
}

export function getCachedSculptureZone(
  sectionId: SectionId,
  viewportWidth: number,
  viewportHeight: number,
  now = performance.now(),
): ZoneRect | null {
  if (typeof document === 'undefined' || viewportWidth <= 0 || viewportHeight <= 0) {
    return null
  }

  const key = `${sectionId}:${viewportWidth}x${viewportHeight}`
  const cached = zoneCache.get(key)
  if (cached && now - cached.timestamp < CACHE_TTL_MS) {
    return cached.rect
  }

  const zones = document.querySelectorAll<HTMLElement>(`#${sectionId} [data-sculpture-zone="true"]`)
  let bestRect: ZoneRect | null = null

  for (const zone of zones) {
    const r = zone.getBoundingClientRect()
    if (r.width < 100 || r.height < 100) {
      continue
    }
    const visibleTop = Math.max(0, r.top)
    const visibleBottom = Math.min(viewportHeight, r.bottom)
    const visibleHeight = Math.max(0, visibleBottom - visibleTop)
    if (visibleHeight < 80) {
      continue
    }

    bestRect = {
      left: r.left,
      top: visibleTop,
      right: r.right,
      bottom: visibleBottom,
      width: r.width,
      height: r.height,
      visibleHeight,
    }
    break
  }

  zoneCache.set(key, { rect: bestRect, timestamp: now })
  return bestRect
}

/**
 * Projects the geometry's local bounding box (expanded by displacementMargin)
 * through the active camera at unit scale, and computes the exact scale factor
 * needed so the projected 2D silhouette fits cleanly inside the visible DOM bay.
 */
export function computeProjectedBoundsFit(
  geometry: THREE.BufferGeometry,
  camera: THREE.Camera,
  worldPos: THREE.Vector3,
  rotation: THREE.Euler,
  desiredScale: number,
  sectionId: SectionId,
  viewportWidth: number,
  viewportHeight: number,
  displacementMargin = 0.16,
): ProjectedBoundsFit {
  const zone = getCachedSculptureZone(sectionId, viewportWidth, viewportHeight)
  if (!zone) {
    return { visible: false, fitScale: 0, zone: null }
  }

  if (!geometry.boundingBox) {
    geometry.computeBoundingBox()
  }
  const box = geometry.boundingBox
  if (!box) {
    return { visible: true, fitScale: desiredScale, zone }
  }

  tempBox.copy(box).expandByScalar(displacementMargin)
  const min = tempBox.min
  const max = tempBox.max

  tempQuat.setFromEuler(rotation)
  tempScale.setScalar(desiredScale)
  tempPos.copy(worldPos)
  tempMat.compose(tempPos, tempQuat, tempScale)

  const xs = [min.x, max.x]
  const ys = [min.y, max.y]
  const zs = [min.z, max.z]

  let minScreenX = Infinity
  let maxScreenX = -Infinity
  let minScreenY = Infinity
  let maxScreenY = -Infinity

  let idx = 0
  for (const x of xs) {
    for (const y of ys) {
      for (const z of zs) {
        const corner = tempCorners[idx++]!
        corner.set(x, y, z).applyMatrix4(tempMat).project(camera)
        const sx = (corner.x * 0.5 + 0.5) * viewportWidth
        const sy = (-corner.y * 0.5 + 0.5) * viewportHeight
        if (sx < minScreenX) minScreenX = sx
        if (sx > maxScreenX) maxScreenX = sx
        if (sy < minScreenY) minScreenY = sy
        if (sy > maxScreenY) maxScreenY = sy
      }
    }
  }

  const projWidth = Math.max(1, maxScreenX - minScreenX)
  const projHeight = Math.max(1, maxScreenY - minScreenY)

  const availWidth = Math.max(40, zone.width * 0.88)
  const availHeight = Math.max(40, zone.visibleHeight * 0.88)

  const ratio = Math.min(availWidth / projWidth, availHeight / projHeight)
  const fitScale = ratio < 1 ? desiredScale * ratio : desiredScale

  if (fitScale < 0.08) {
    return { visible: false, fitScale: 0, zone }
  }

  return { visible: true, fitScale, zone }
}
