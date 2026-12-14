import type { HeroLayout, MaterialMode } from '@/experience/config/sceneConfig'
import type { DirectorGeometryMode } from '@/experience/sceneDirector'
import type { QualityTier } from '@/experience/utils/deviceTier'

export interface TelemetrySnapshot {
  fps: number
  frameTimeMs: number
  p50FrameTimeMs: number
  p95FrameTimeMs: number
  drawCalls: number
  triangles: number
  dpr: number
  tier: QualityTier
  renderCount: number
  cameraPosition: [number, number, number]
  uTime: number
  uPointerStrength: number
  uPointer3D: [number, number, number]
  variation: DirectorGeometryMode
  materialMode: MaterialMode
  heroLayout: HeroLayout
  jsHeapUsedMB: number | null
}

export const telemetrySnapshot: TelemetrySnapshot = {
  fps: 0,
  frameTimeMs: 0,
  p50FrameTimeMs: 0,
  p95FrameTimeMs: 0,
  drawCalls: 1,
  triangles: 0,
  dpr: 1,
  tier: 'high',
  renderCount: 0,
  cameraPosition: [0, 0, 0],
  uTime: 0,
  uPointerStrength: 0,
  uPointer3D: [0, 0, 0],
  variation: 'loop-a',
  materialMode: 'hybrid',
  heroLayout: 'layout-a',
  jsHeapUsedMB: null,
}

export class TelemetryCollector {
  private frames = 0
  private accumMs = 0
  private windowMs: number[] = []
  private readonly maxWindow = 120

  record(
    deltaSeconds: number,
    dpr: number,
    tier: QualityTier,
    cameraPos: [number, number, number],
    variation: DirectorGeometryMode,
    materialMode: MaterialMode,
    heroLayout: HeroLayout,
  ): void {
    const ms = Math.min(deltaSeconds, 0.2) * 1000
    this.frames += 1
    this.accumMs += ms

    this.windowMs.push(ms)
    if (this.windowMs.length > this.maxWindow) {
      this.windowMs.shift()
    }

    telemetrySnapshot.renderCount += 1
    telemetrySnapshot.dpr = dpr
    telemetrySnapshot.tier = tier
    telemetrySnapshot.cameraPosition = cameraPos
    telemetrySnapshot.variation = variation
    telemetrySnapshot.materialMode = materialMode
    telemetrySnapshot.heroLayout = heroLayout

    if (this.accumMs >= 250 && this.frames > 0) {
      const avgMs = this.accumMs / this.frames
      telemetrySnapshot.frameTimeMs = Number(avgMs.toFixed(2))
      telemetrySnapshot.fps = Math.round(1000 / Math.max(avgMs, 0.1))

      const sorted = [...this.windowMs].sort((a, b) => a - b)
      const p50 = sorted[Math.floor(sorted.length * 0.5)] ?? avgMs
      const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? avgMs
      telemetrySnapshot.p50FrameTimeMs = Number(p50.toFixed(2))
      telemetrySnapshot.p95FrameTimeMs = Number(p95.toFixed(2))

      const perfWithMem = performance as Performance & { memory?: { usedJSHeapSize: number } }
      if (perfWithMem.memory) {
        telemetrySnapshot.jsHeapUsedMB = Number(
          (perfWithMem.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1),
        )
      }

      this.frames = 0
      this.accumMs = 0
    }
  }
}
