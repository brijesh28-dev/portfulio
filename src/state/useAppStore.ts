import { create } from 'zustand'
import type { SectionId } from '@/config/portfolioContent'
import { DEFAULT_EXPERIENCE_CONFIG, type ExperienceConfig } from '@/experience/config/sceneConfig'
import type { PlaygroundArtworkId } from '@/experience/sceneDirector'
import type { QualityTier } from '@/experience/utils/deviceTier'

export interface AppState {
  qualityTier: QualityTier
  reducedMotion: boolean
  webglSupported: boolean
  webglContextLost: boolean
  webglRecoveryAttempts: number
  webglRecoveryExhausted: boolean
  activeSection: SectionId
  currentRoute: string
  activeCapabilityId: string
  activeExperimentId: string
  playgroundArtwork: PlaygroundArtworkId
  hoveredProjectSlug: string | null
  experience: ExperienceConfig
  setQualityTier: (tier: QualityTier) => void
  setReducedMotion: (reduced: boolean) => void
  setWebglSupported: (supported: boolean) => void
  setWebglContextLost: (lost: boolean) => void
  setWebglRecoveryAttempts: (attempts: number) => void
  setWebglRecoveryExhausted: (exhausted: boolean) => void
  setActiveSection: (section: SectionId) => void
  setCurrentRoute: (route: string) => void
  setActiveCapabilityId: (id: string) => void
  setActiveExperimentId: (id: string) => void
  setPlaygroundArtwork: (artwork: PlaygroundArtworkId) => void
  setHoveredProjectSlug: (slug: string | null) => void
  setExperienceConfig: (partial: Partial<ExperienceConfig>) => void
  resetExperienceConfig: () => void
}

export const useAppStore = create<AppState>()((set) => ({
  qualityTier: 'high',
  reducedMotion: false,
  webglSupported: true,
  webglContextLost: false,
  webglRecoveryAttempts: 0,
  webglRecoveryExhausted: false,
  activeSection: 'arrival',
  currentRoute: '/',
  activeCapabilityId: 'webgl-shaders',
  activeExperimentId: 'harmonic-field',
  playgroundArtwork: 'parametric',
  hoveredProjectSlug: null,
  experience: DEFAULT_EXPERIENCE_CONFIG,
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setWebglContextLost: (webglContextLost) => set({ webglContextLost }),
  setWebglRecoveryAttempts: (webglRecoveryAttempts) => set({ webglRecoveryAttempts }),
  setWebglRecoveryExhausted: (webglRecoveryExhausted) => set({ webglRecoveryExhausted }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setCurrentRoute: (currentRoute) => set({ currentRoute }),
  setActiveCapabilityId: (activeCapabilityId) => set({ activeCapabilityId }),
  setActiveExperimentId: (activeExperimentId) => set({ activeExperimentId }),
  setPlaygroundArtwork: (playgroundArtwork) => set({ playgroundArtwork }),
  setHoveredProjectSlug: (hoveredProjectSlug) => set({ hoveredProjectSlug }),
  setExperienceConfig: (partial) =>
    set((state) => ({
      experience: { ...state.experience, ...partial },
    })),
  resetExperienceConfig: () => set({ experience: DEFAULT_EXPERIENCE_CONFIG }),
}))
