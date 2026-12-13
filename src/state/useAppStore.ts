import { create } from 'zustand'
import type { QualityTier } from '@/experience/utils/deviceTier'

export interface AppState {
  qualityTier: QualityTier
  reducedMotion: boolean
  webglSupported: boolean
  webglContextLost: boolean
  activeSection: string
  scrollProgress: number
  setQualityTier: (tier: QualityTier) => void
  setReducedMotion: (reduced: boolean) => void
  setWebglSupported: (supported: boolean) => void
  setWebglContextLost: (lost: boolean) => void
  setActiveSection: (section: string) => void
  setScrollProgress: (progress: number) => void
}

export const useAppStore = create<AppState>()((set) => ({
  qualityTier: 'medium',
  reducedMotion: false,
  webglSupported: true,
  webglContextLost: false,
  activeSection: 'foundation',
  scrollProgress: 0,
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setWebglContextLost: (webglContextLost) => set({ webglContextLost }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
}))
