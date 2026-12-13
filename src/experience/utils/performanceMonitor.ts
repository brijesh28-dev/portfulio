export interface PerformanceMonitorOptions {
  sampleWindow?: number
  slowFrameThresholdMs?: number
  cooldownMs?: number
}

/**
 * Tracks rolling frame deltas with hysteresis so transient spikes never
 * trigger quality oscillation. Calls should step down at most one tier per cooldown.
 */
export class FramePerformanceMonitor {
  private readonly sampleWindow: number
  private readonly slowFrameThresholdMs: number
  private readonly cooldownMs: number
  private samples: number[] = []
  private lastAdaptationAt = -Infinity

  constructor(options: PerformanceMonitorOptions = {}) {
    this.sampleWindow = options.sampleWindow ?? 90
    this.slowFrameThresholdMs = options.slowFrameThresholdMs ?? 25
    this.cooldownMs = options.cooldownMs ?? 5000
  }

  recordFrame(deltaSeconds: number, nowMs: number): boolean {
    if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) {
      return false
    }

    if (nowMs - this.lastAdaptationAt < this.cooldownMs) {
      return false
    }

    const frameMs = Math.min(deltaSeconds, 0.1) * 1000
    this.samples.push(frameMs)
    if (this.samples.length > this.sampleWindow) {
      this.samples.shift()
    }

    if (this.samples.length < this.sampleWindow) {
      return false
    }

    const averageMs = this.samples.reduce((sum, val) => sum + val, 0) / this.samples.length
    if (averageMs > this.slowFrameThresholdMs) {
      this.lastAdaptationAt = nowMs
      this.samples = []
      return true
    }

    return false
  }

  reset(): void {
    this.samples = []
    this.lastAdaptationAt = -Infinity
  }
}
