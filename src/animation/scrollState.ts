export type ScrollSource = 'lenis' | 'native'

export interface ScrollMetrics {
  progress: number
  velocity: number
  scrollY: number
  limit: number
  source: ScrollSource
}

export const scrollMetrics: ScrollMetrics = {
  progress: 0,
  velocity: 0,
  scrollY: 0,
  limit: 0,
  source: 'lenis',
}

export function syncNativeScrollMetrics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }

  const scrollY = window.scrollY || document.documentElement.scrollTop || 0
  const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  scrollMetrics.scrollY = scrollY
  scrollMetrics.limit = limit
  scrollMetrics.progress = limit > 0 ? Math.min(1, Math.max(0, scrollY / limit)) : 0
  scrollMetrics.velocity = 0
  scrollMetrics.source = 'native'
}
