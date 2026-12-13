import { MotionConfig } from 'motion/react'
import { type ReactNode, useEffect } from 'react'
import { BrowserRouter } from 'react-router'
import { SmoothScrollProvider } from '@/animation/SmoothScrollProvider'
import { detectQualityTier } from '@/experience/utils/deviceTier'
import { useAppStore } from '@/state/useAppStore'

export interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  const setQualityTier = useAppStore((state) => state.setQualityTier)
  const setReducedMotion = useAppStore((state) => state.setReducedMotion)

  useEffect(() => {
    const syncCapabilities = () => {
      setQualityTier(detectQualityTier())
    }

    syncCapabilities()
    window.addEventListener('resize', syncCapabilities, { passive: true })

    if (typeof window.matchMedia !== 'function') {
      return () => {
        window.removeEventListener('resize', syncCapabilities)
      }
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncReducedMotion = () => {
      setReducedMotion(mediaQuery.matches)
      syncCapabilities()
    }

    syncReducedMotion()
    mediaQuery.addEventListener('change', syncReducedMotion)

    return () => {
      window.removeEventListener('resize', syncCapabilities)
      mediaQuery.removeEventListener('change', syncReducedMotion)
    }
  }, [setQualityTier, setReducedMotion])

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}
