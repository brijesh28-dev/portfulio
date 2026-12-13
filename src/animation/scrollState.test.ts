import { describe, expect, it } from 'vitest'
import { scrollMetrics, syncNativeScrollMetrics } from '@/animation/scrollState'

describe('scrollState synchronization (BUG-006)', () => {
  it('computes normalized native scroll progress without React state', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 2000,
    })
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 1000,
    })
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 500,
    })

    syncNativeScrollMetrics()

    expect(scrollMetrics.source).toBe('native')
    expect(scrollMetrics.limit).toBe(1000)
    expect(scrollMetrics.scrollY).toBe(500)
    expect(scrollMetrics.progress).toBe(0.5)
  })
})
