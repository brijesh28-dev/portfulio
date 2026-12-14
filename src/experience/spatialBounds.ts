import type { SectionId } from '@/config/portfolioContent'

export interface ZoneFitResult {
  hasZone: boolean
  zoneWidth: number
  zoneHeight: number
  scaleFactor: number
  centerNdcX: number
  centerNdcY: number
}

const DEFAULT_FIT: ZoneFitResult = {
  hasZone: false,
  zoneWidth: 0,
  zoneHeight: 0,
  scaleFactor: 1,
  centerNdcX: 0,
  centerNdcY: 0,
}

/**
 * Inspects the active section's `[data-sculpture-zone="true"]` DOM bay and computes
 * a responsive scale factor + NDC center so 3D geometry stays inside its reserved
 * negative-space zone and never collides with typography.
 */
export function measureSculptureZoneFit(
  sectionId: SectionId,
  viewportWidth: number,
  viewportHeight: number,
): ZoneFitResult {
  if (typeof document === 'undefined' || viewportWidth <= 0 || viewportHeight <= 0) {
    return DEFAULT_FIT
  }

  const selector = `#${sectionId} [data-sculpture-zone="true"]`
  const zones = document.querySelectorAll<HTMLElement>(selector)

  for (const zone of zones) {
    const rect = zone.getBoundingClientRect()
    if (rect.width < 120 || rect.height < 120) {
      continue
    }
    // Check if zone has meaningful intersection with the viewport
    const visibleTop = Math.max(0, rect.top)
    const visibleBottom = Math.min(viewportHeight, rect.bottom)
    const visibleHeight = Math.max(0, visibleBottom - visibleTop)
    if (visibleHeight < 80) {
      continue
    }

    const minDim = Math.min(rect.width, rect.height)
    const scaleFactor = Math.min(1, Math.max(0.55, minDim / 380))
    const centerX = rect.left + rect.width * 0.5
    const centerY = rect.top + rect.height * 0.5

    return {
      hasZone: true,
      zoneWidth: rect.width,
      zoneHeight: rect.height,
      scaleFactor,
      centerNdcX: (centerX / viewportWidth) * 2 - 1,
      centerNdcY: -((centerY / viewportHeight) * 2 - 1),
    }
  }

  return DEFAULT_FIT
}
