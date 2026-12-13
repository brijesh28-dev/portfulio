import { create } from 'zustand'
import type { QualityTier } from '@/experience/utils/deviceTier'

export interface AppState {
  qualityTier: QualityTier
  reducedMotion: boolean
  webglSupported: boolean
  webglContextLost: boolean
  webglRecoveryAttempts: number
  webglRecoveryExhausted: boolean
  activeSection: string
  setQualityTier: (tier: QualityTier) => void
  setReducedMotion: (reduced: boolean) => void
  setWebglSupported: (supported: boolean) => void
  setWebglContextLost: (lost: boolean) => void
  setWebglRecoveryAttempts: (attempts: number) => void
  setWebglRecoveryExhausted: (exhausted: boolean) => void
  setActiveSection: (section: string) => void
}

export const useAppStore = create<AppState>()((set) => ({
  qualityTier: 'medium',
  reducedMotion: false,
  webglSupported: true,
  webglContextLost: false,
  webglRecoveryAttempts: 0,
  webglRecoveryExhausted: false,
  activeSection: 'foundation',
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setWebglContextLost: (webglContextLost) => set({ webglContextLost }),
  setWebglRecoveryAttempts: (webglRecoveryAttempts) => set({ webglRecoveryAttempts }),
  setWebglRecoveryExhausted: (webglRecoveryExhausted) => set({ webglRecoveryExhausted }),
  setActiveSection: (activeSection) => set({ activeSection }),
}))
