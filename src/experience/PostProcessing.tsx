import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { getQualityProfile } from '@/experience/utils/deviceTier'
import { useAppStore } from '@/state/useAppStore'

export function PostProcessing() {
  const qualityTier = useAppStore((state) => state.qualityTier)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const webglContextLost = useAppStore((state) => state.webglContextLost)
  const profile = getQualityProfile(qualityTier)

  if (!profile.enablePostprocessing || reducedMotion || webglContextLost) {
    return null
  }

  return (
    <EffectComposer multisampling={profile.multisampling}>
      <Bloom intensity={0.2} luminanceThreshold={0.9} mipmapBlur />
    </EffectComposer>
  )
}
