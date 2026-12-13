import { describe, expect, it } from 'vitest'
import { FramePerformanceMonitor } from '@/experience/utils/performanceMonitor'

describe('FramePerformanceMonitor', () => {
  it('triggers adaptation only after sustained slow frames and respects cooldown hysteresis', () => {
    const monitor = new FramePerformanceMonitor({
      sampleWindow: 5,
      slowFrameThresholdMs: 25,
      cooldownMs: 1000,
    })

    for (let i = 0; i < 4; i += 1) {
      expect(monitor.recordFrame(0.035, i * 35)).toBe(false)
    }

    // 5th slow frame completes window and triggers step-down
    expect(monitor.recordFrame(0.035, 200)).toBe(true)

    // Subsequent slow window within cooldown should not oscillate
    for (let i = 0; i < 5; i += 1) {
      expect(monitor.recordFrame(0.035, 400 + i * 35)).toBe(false)
    }

    // After cooldown expires, another sustained slow window can trigger
    for (let i = 0; i < 4; i += 1) {
      expect(monitor.recordFrame(0.035, 1300 + i * 35)).toBe(false)
    }
    expect(monitor.recordFrame(0.035, 1500)).toBe(true)
  })

  it('does not trigger on healthy 60fps frames', () => {
    const monitor = new FramePerformanceMonitor({ sampleWindow: 10, slowFrameThresholdMs: 25 })
    for (let i = 0; i < 20; i += 1) {
      expect(monitor.recordFrame(0.016, i * 16)).toBe(false)
    }
  })
})
