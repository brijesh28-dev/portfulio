import type { MaterialMode, SculptureVariation } from '@/experience/config/sceneConfig'
import type { QualityTier } from '@/experience/utils/deviceTier'

export interface TelemetrySnapshot {
  fps: number
  frameTimeMs: number
  drawCalls: number
  triangles: number
  dpr: number
  tier: QualityTier
  renderCount: number
  cameraPosition: [number, number, number]
  uTime: number
  uPointerStrength: number
  uPointer3D: [number, number, number]
  variation: SculptureVariation
  materialMode: MaterialMode
}

export const telemetrySnapshot: TelemetrySnapshot = {
  fps: 0,
  frameTimeMs: 0,
  drawCalls: 0,
  triangles: 0,
  dpr: 1,
  tier: 'medium',
  renderCount: 0,
  cameraPosition: [0, 0, 0],
  uTime: 0,
  uPointerStrength: 0,
  uPointer3D: [0, 0, 0],
  variation: 'loop',
  materialMode: 'hybrid',
}

export class TelemetryCollector {
  private frames = 0
  private accumMs = 0

  record(
    deltaSeconds: number,
    drawCalls: number,
    fallbackTriangles: number,
    dpr: number,
    tier: QualityTier,
    cameraPos: [number, number, number],
    variation: SculptureVariation,
    materialMode: MaterialMode,
  ): void {
    this.frames += 1
    this.accumMs += deltaSeconds * 1000

    telemetrySnapshot.renderCount += 1
    telemetrySnapshot.drawCalls = drawCalls
    if (fallbackTriangles > 10) {
      telemetrySnapshot.triangles = fallbackTriangles
    }
    telemetrySnapshot.dpr = dpr
    telemetrySnapshot.tier = tier
    telemetrySnapshot.cameraPosition = cameraPos
    telemetrySnapshot.variation = variation
    telemetrySnapshot.materialMode = materialMode

    if (this.accumMs >= 250 && this.frames > 0) {
      const avgMs = this.accumMs / this.frames
      telemetrySnapshot.frameTimeMs = Number(avgMs.toFixed(2))
      telemetrySnapshot.fps = Math.round(1000 / Math.max(avgMs, 0.1))
      this.frames = 0
      this.accumMs = 0
    }
  }
}
