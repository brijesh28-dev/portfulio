import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { getQualityProfile } from '@/experience/utils/deviceTier'
import { useAppStore } from '@/state/useAppStore'

export function PostProcessing() {
  const qualityTier = useAppStore((state) => state.qualityTier)
  const qualityOverride = useAppStore((state) => state.experience.qualityOverride)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const webglContextLost = useAppStore((state) => state.webglContextLost)

  const activeTier = qualityOverride === 'auto' ? qualityTier : qualityOverride
  const profile = getQualityProfile(activeTier)

  if (!profile.enablePostprocessing || reducedMotion || webglContextLost) {
    return null
  }

  return (
    <EffectComposer multisampling={profile.multisampling}>
      <Bloom intensity={0.12} luminanceThreshold={0.95} mipmapBlur />
    </EffectComposer>
  )
}
