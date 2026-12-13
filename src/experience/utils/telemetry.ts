import type { QualityTier } from '@/experience/utils/deviceTier'

export interface TelemetrySnapshot {
  fps: number
  frameTimeMs: number
  drawCalls: number
  triangles: number
  dpr: number
  tier: QualityTier
}

export const telemetrySnapshot: TelemetrySnapshot = {
  fps: 0,
  frameTimeMs: 0,
  drawCalls: 0,
  triangles: 0,
  dpr: 1,
  tier: 'medium',
}

export class TelemetryCollector {
  private frames = 0
  private accumMs = 0

  record(
    deltaSeconds: number,
    drawCalls: number,
    triangles: number,
    dpr: number,
    tier: QualityTier,
  ): void {
    this.frames += 1
    this.accumMs += deltaSeconds * 1000

    telemetrySnapshot.drawCalls = drawCalls
    if (triangles > 10) {
      telemetrySnapshot.triangles = triangles
    }
    telemetrySnapshot.dpr = dpr
    telemetrySnapshot.tier = tier

    if (this.accumMs >= 250 && this.frames > 0) {
      const avgMs = this.accumMs / this.frames
      telemetrySnapshot.frameTimeMs = Number(avgMs.toFixed(2))
      telemetrySnapshot.fps = Math.round(1000 / Math.max(avgMs, 0.1))
      this.frames = 0
      this.accumMs = 0
    }
  }
}
