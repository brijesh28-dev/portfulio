import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { CameraRig } from '@/experience/CameraRig'
import { LightingRig } from '@/experience/LightingRig'
import { LivingMatterParticles } from '@/experience/LivingMatterParticles'
import { LivingMatterSculpture } from '@/experience/LivingMatterSculpture'
import { PostProcessing } from '@/experience/PostProcessing'
import { stepDownQualityTier } from '@/experience/utils/deviceTier'
import { FramePerformanceMonitor } from '@/experience/utils/performanceMonitor'
import { TelemetryCollector, telemetrySnapshot } from '@/experience/utils/telemetry'
import { resolveDirective } from '@/experience/sceneDirector'
import { useAppStore } from '@/state/useAppStore'

declare global {
  interface Window {
    __PORTFULIO_DIAGNOSTICS__?: () => typeof telemetrySnapshot
  }
}

export function LivingMatterScene() {
  const monitorRef = useRef<FramePerformanceMonitor | null>(null)
  const telemetryRef = useRef<TelemetryCollector | null>(null)
  const { gl, invalidate } = useThree()

  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const qualityTier = useAppStore((state) => state.qualityTier)
  const experience = useAppStore((state) => state.experience)
  const activeSection = useAppStore((state) => state.activeSection)
  const currentRoute = useAppStore((state) => state.currentRoute)
  const playgroundArtwork = useAppStore((state) => state.playgroundArtwork)
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)
  const setQualityTier = useAppStore((state) => state.setQualityTier)

  const showHomeExperience = currentRoute === '/' || currentRoute === '/lab'
  const directive = resolveDirective(activeSection, playgroundArtwork, activeCapabilityId)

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
    if (typeof window === 'undefined') {
      return
    }
    if (import.meta.env.DEV || navigator.webdriver) {
      window.__PORTFULIO_DIAGNOSTICS__ = () => ({ ...telemetrySnapshot })
    }
    return () => {
      delete window.__PORTFULIO_DIAGNOSTICS__
    }
  }, [])

  useEffect(() => {
    invalidate()
  }, [
    reducedMotion,
    activeTier,
    experience.variation,
    experience.materialMode,
    experience.heroLayout,
    experience.deformationStrength,
    experience.environmentPreset,
    experience.environmentIntensity,
    invalidate,
  ])

  useFrame((state, rawDelta) => {
    const camPos = state.camera.position
    const isLab = typeof window !== 'undefined' && window.location.pathname === '/lab'

    let activeCalls = 0
    let activeTris = 0
    state.scene.traverse((obj) => {
      if (!obj.visible) return
      if ('isMesh' in obj && obj.isMesh && 'geometry' in obj) {
        activeCalls += 1
        const geo = obj.geometry as {
          index?: { count: number } | null
          attributes?: { position?: { count: number } }
        }
        activeTris += geo.index
          ? Math.round(geo.index.count / 3)
          : Math.round((geo.attributes?.position?.count ?? 0) / 3)
      } else if ('isPoints' in obj && obj.isPoints && 'geometry' in obj) {
        activeCalls += 1
        const geo = obj.geometry as { attributes?: { position?: { count: number } } }
        activeTris += geo.attributes?.position?.count ?? 0
      }
    })
    if (directive.materialMode === 'glass' && (activeTier === 'high' || activeTier === 'ultra')) {
      activeCalls += 1
    }
    telemetrySnapshot.drawCalls = Math.max(gl.info.render.calls, activeCalls)
    telemetrySnapshot.triangles = Math.max(gl.info.render.triangles, activeTris)

    telemetryRef.current?.record(
      rawDelta,
      gl.getPixelRatio(),
      activeTier,
      [Number(camPos.x.toFixed(3)), Number(camPos.y.toFixed(3)), Number(camPos.z.toFixed(3))],
      isLab ? experience.variation : directive.geometryMode,
      isLab ? experience.materialMode : directive.materialMode,
      experience.heroLayout,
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
      {experience.heroLayout !== 'layout-c' ? (
        <color
          attach="background"
          args={[showHomeExperience ? directive.backgroundHex : '#eae8e1']}
        />
      ) : null}
      <LightingRig />
      <CameraRig />
      {showHomeExperience ? (
        <>
          <LivingMatterSculpture />
          <LivingMatterParticles />
        </>
      ) : null}
      <PostProcessing />
    </>
  )
}
