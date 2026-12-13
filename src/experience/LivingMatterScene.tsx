import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { CameraRig } from '@/experience/CameraRig'
import { LightingRig } from '@/experience/LightingRig'
import { LivingMatterSculpture } from '@/experience/LivingMatterSculpture'
import { PostProcessing } from '@/experience/PostProcessing'
import { stepDownQualityTier } from '@/experience/utils/deviceTier'
import { FramePerformanceMonitor } from '@/experience/utils/performanceMonitor'
import { TelemetryCollector } from '@/experience/utils/telemetry'
import { useAppStore } from '@/state/useAppStore'

export function LivingMatterScene() {
  const monitorRef = useRef<FramePerformanceMonitor | null>(null)
  const telemetryRef = useRef<TelemetryCollector | null>(null)
  const { gl, invalidate } = useThree()

  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const qualityTier = useAppStore((state) => state.qualityTier)
  const experience = useAppStore((state) => state.experience)
  const setQualityTier = useAppStore((state) => state.setQualityTier)

  const activeTier =
    experience.qualityOverride === 'auto' ? qualityTier : experience.qualityOverride

  useEffect(() => {
    if (!monitorRef.current) {
      monitorRef.current = new FramePerformanceMonitor()
    }
    if (!telemetryRef.current) {
      telemetryRef.current = new TelemetryCollector()
    }
    monitorRef.current.reset()
  }, [activeTier])

  useEffect(() => {
    invalidate()
  }, [
    reducedMotion,
    activeTier,
    experience.variation,
    experience.materialMode,
    experience.deformationStrength,
    experience.environmentPreset,
    experience.environmentIntensity,
    invalidate,
  ])

  useFrame((_, rawDelta) => {
    telemetryRef.current?.record(
      rawDelta,
      gl.info.render.calls,
      gl.info.render.triangles,
      gl.getPixelRatio(),
      activeTier,
    )

    if (reducedMotion || experience.qualityOverride !== 'auto') {
      return
    }

    if (monitorRef.current?.recordFrame(rawDelta, performance.now())) {
      const nextTier = stepDownQualityTier(useAppStore.getState().qualityTier)
      if (nextTier) {
        setQualityTier(nextTier)
      }
    }
  })

  return (
    <>
      <color attach="background" args={['#eae8e1']} />
      <LightingRig />
      <CameraRig />
      <LivingMatterSculpture />
      <PostProcessing />
    </>
  )
}
