import { MotionConfig } from 'motion/react'
import { type ReactNode, useEffect } from 'react'
import { BrowserRouter } from 'react-router'
import { SmoothScrollProvider } from '@/animation/SmoothScrollProvider'
import type { HeroLayout, MaterialMode, SculptureVariation } from '@/experience/config/sceneConfig'
import { detectQualityTier } from '@/experience/utils/deviceTier'
import { useAppStore } from '@/state/useAppStore'

export interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  const setQualityTier = useAppStore((state) => state.setQualityTier)
  const setReducedMotion = useAppStore((state) => state.setReducedMotion)
  const setExperienceConfig = useAppStore((state) => state.setExperienceConfig)

  useEffect(() => {
    if (import.meta.env.DEV || navigator.webdriver) {
      const params = new URLSearchParams(window.location.search)
      const layout = params.get('layout') as HeroLayout | null
      const variation = params.get('var') as SculptureVariation | null
      const materialMode = params.get('mat') as MaterialMode | null
      if (layout || variation || materialMode) {
        setExperienceConfig({
          ...(layout ? { heroLayout: layout } : {}),
          ...(variation ? { variation } : {}),
          ...(materialMode ? { materialMode } : {}),
        })
      }
    }
  }, [setExperienceConfig])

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
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}
