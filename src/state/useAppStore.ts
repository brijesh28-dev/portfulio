import { create } from 'zustand'
import { DEFAULT_EXPERIENCE_CONFIG, type ExperienceConfig } from '@/experience/config/sceneConfig'
import type { QualityTier } from '@/experience/utils/deviceTier'

export interface AppState {
  qualityTier: QualityTier
  reducedMotion: boolean
  webglSupported: boolean
  webglContextLost: boolean
  webglRecoveryAttempts: number
  webglRecoveryExhausted: boolean
  activeSection: string
  experience: ExperienceConfig
  setQualityTier: (tier: QualityTier) => void
  setReducedMotion: (reduced: boolean) => void
  setWebglSupported: (supported: boolean) => void
  setWebglContextLost: (lost: boolean) => void
  setWebglRecoveryAttempts: (attempts: number) => void
  setWebglRecoveryExhausted: (exhausted: boolean) => void
  setActiveSection: (section: string) => void
  setExperienceConfig: (partial: Partial<ExperienceConfig>) => void
  resetExperienceConfig: () => void
}

export const useAppStore = create<AppState>()((set) => ({
  qualityTier: 'medium',
  reducedMotion: false,
  webglSupported: true,
  webglContextLost: false,
  webglRecoveryAttempts: 0,
  webglRecoveryExhausted: false,
  activeSection: 'arrival',
  experience: DEFAULT_EXPERIENCE_CONFIG,
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setWebglContextLost: (webglContextLost) => set({ webglContextLost }),
  setWebglRecoveryAttempts: (webglRecoveryAttempts) => set({ webglRecoveryAttempts }),
  setWebglRecoveryExhausted: (webglRecoveryExhausted) => set({ webglRecoveryExhausted }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setExperienceConfig: (partial) =>
    set((state) => ({
      experience: { ...state.experience, ...partial },
    })),
  resetExperienceConfig: () => set({ experience: DEFAULT_EXPERIENCE_CONFIG }),
}))
