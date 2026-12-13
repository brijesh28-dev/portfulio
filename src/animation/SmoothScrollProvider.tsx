import { type LenisRef, ReactLenis, useLenis } from 'lenis/react'
import { type ReactNode, useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/animation/gsapRegistry'
import { scrollMetrics, syncNativeScrollMetrics } from '@/animation/scrollState'
import { useAppStore } from '@/state/useAppStore'

function ScrollTriggerSync() {
  useLenis((lenis) => {
    scrollMetrics.progress = lenis.progress
    scrollMetrics.velocity = lenis.velocity
    scrollMetrics.scrollY = lenis.scroll
    scrollMetrics.limit = lenis.limit
    scrollMetrics.source = 'lenis'
    ScrollTrigger.update()
  })

  return null
}

export interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<LenisRef>(null)
  const reducedMotion = useAppStore((state) => state.reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      const handleNativeScroll = () => {
        syncNativeScrollMetrics()
        ScrollTrigger.update()
      }

      handleNativeScroll()
      window.addEventListener('scroll', handleNativeScroll, { passive: true })
      window.addEventListener('resize', handleNativeScroll, { passive: true })

      return () => {
        window.removeEventListener('scroll', handleNativeScroll)
        window.removeEventListener('resize', handleNativeScroll)
      }
    }

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return <>{children}</>
  }

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }} ref={lenisRef}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}
