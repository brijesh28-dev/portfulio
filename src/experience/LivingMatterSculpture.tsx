import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { createDirectorGeometry } from '@/experience/geometry/livingMatterGeometries'
import { pointerState } from '@/experience/input/pointerState'
import { LivingMatterMaterial } from '@/experience/materials/LivingMatterMaterial'
import { resolveDirective } from '@/experience/sceneDirector'
import { computeProjectedBoundsFit } from '@/experience/spatialBounds'
import { telemetrySnapshot } from '@/experience/utils/telemetry'
import {
  createLivingMatterUniforms,
  type LivingMatterUniforms,
} from '@/shaders/common/simplex3d.glsl'
import { useAppStore } from '@/state/useAppStore'

export function LivingMatterSculpture() {
  const meshRef = useRef<THREE.Mesh>(null)
  const dampedPointer3D = useRef(new THREE.Vector3(0, 0, 1))
  const dampedStrength = useRef(0)
  const uniformsRef = useRef<LivingMatterUniforms>(createLivingMatterUniforms())

  const raycaster = useRef(new THREE.Raycaster())
  const ndc = useRef(new THREE.Vector2())
  const fallbackPlane = useRef(new THREE.Plane())
  const camDir = useRef(new THREE.Vector3())
  const worldHit = useRef(new THREE.Vector3())
  const localHit = useRef(new THREE.Vector3(0, 0, 1))

  const qualityTier = useAppStore((state) => state.qualityTier)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const activeSection = useAppStore((state) => state.activeSection)
  const playgroundArtwork = useAppStore((state) => state.playgroundArtwork)
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)
  const experience = useAppStore((state) => state.experience)

  const isLab = typeof window !== 'undefined' && window.location.pathname === '/lab'
  const directive = resolveDirective(activeSection, playgroundArtwork, activeCapabilityId)
  const resolvedGeoMode = isLab ? experience.variation : directive.geometryMode
  const resolvedMatMode = isLab ? experience.materialMode : directive.materialMode

  const activeTier =
    experience.qualityOverride === 'auto' ? qualityTier : experience.qualityOverride

  const geometry = useMemo(
    () => createDirectorGeometry(resolvedGeoMode, activeTier),
    [resolvedGeoMode, activeTier],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const uniforms = uniformsRef.current

    uniforms.uDeformStrength.value = experience.deformationStrength
    uniforms.uMotionScale.value = reducedMotion ? 0 : 1

    if (reducedMotion) {
      uniforms.uPointerStrength.value = 0
      telemetrySnapshot.uPointerStrength = 0
      return
    }

    uniforms.uTime.value += delta * experience.animationSpeed

    let hitActive = false
    let hitAttenuation = 1.0

    if (pointerState.active && meshRef.current) {
      ndc.current.set(pointerState.x, pointerState.y)
      raycaster.current.setFromCamera(ndc.current, state.camera)

      const hits = raycaster.current.intersectObject(meshRef.current, false)
      if (hits.length > 0 && hits[0]) {
        meshRef.current.worldToLocal(localHit.current.copy(hits[0].point))
        hitActive = true
        hitAttenuation = 1.0
      } else {
        state.camera.getWorldDirection(camDir.current)
        fallbackPlane.current.setFromNormalAndCoplanarPoint(
          camDir.current.negate(),
          meshRef.current.position,
        )
        if (raycaster.current.ray.intersectPlane(fallbackPlane.current, worldHit.current)) {
          meshRef.current.worldToLocal(localHit.current.copy(worldHit.current))
          hitActive = true
          hitAttenuation = 0.35
        }
      }
    }

    const speedMag = Math.min(1.5, Math.hypot(pointerState.vx, pointerState.vy) * 0.35)
    const targetStrength =
      pointerState.active && hitActive
        ? experience.pointerInfluence *
          hitAttenuation *
          (0.55 + speedMag + (pointerState.isDown ? 0.5 : 0))
        : 0

    dampedPointer3D.current.x = THREE.MathUtils.damp(
      dampedPointer3D.current.x,
      localHit.current.x,
      6.5,
      delta,
    )
    dampedPointer3D.current.y = THREE.MathUtils.damp(
      dampedPointer3D.current.y,
      localHit.current.y,
      6.5,
      delta,
    )
    dampedPointer3D.current.z = THREE.MathUtils.damp(
      dampedPointer3D.current.z,
      localHit.current.z,
      6.5,
      delta,
    )

    dampedStrength.current = THREE.MathUtils.damp(
      dampedStrength.current,
      targetStrength,
      pointerState.active ? 6.0 : 2.5,
      delta,
    )

    uniforms.uPointer.value.copy(dampedPointer3D.current)
    uniforms.uPointerStrength.value = dampedStrength.current

    telemetrySnapshot.uTime = Number(uniforms.uTime.value.toFixed(3))
    telemetrySnapshot.uPointerStrength = Number(dampedStrength.current.toFixed(4))
    telemetrySnapshot.uPointer3D = [
      Number(dampedPointer3D.current.x.toFixed(3)),
      Number(dampedPointer3D.current.y.toFixed(3)),
      Number(dampedPointer3D.current.z.toFixed(3)),
    ]

    if (meshRef.current) {
      // Calm, organic breathing sway + physical drag torque + projected bounds containment
      const isMobile = state.size.width < 768
      const targetRotY = pointerState.dragX * 0.95 + Math.sin(uniforms.uTime.value * 0.25) * 0.22
      const targetRotX = -pointerState.dragY * 0.6 + Math.cos(uniforms.uTime.value * 0.2) * 0.1
      const rawPos = isLab ? [0, 0, 0] : directive.sculpturePos
      const targetPosX =
        isMobile && (activeSection === 'playground' || activeSection === 'connection')
          ? 0
          : (rawPos[0] ?? 0)
      const targetPosY = rawPos[1] ?? 0
      const targetPosZ =
        isMobile && (activeSection === 'playground' || activeSection === 'connection')
          ? 0
          : (rawPos[2] ?? 0)

      let targetScale = isLab ? 1.0 : directive.sculptureVisible ? directive.sculptureScale : 0.005
      if (!isLab && directive.sculptureVisible) {
        const fit = computeProjectedBoundsFit(
          geometry,
          state.camera,
          meshRef.current.position,
          meshRef.current.rotation,
          targetScale,
          activeSection,
          state.size.width,
          state.size.height,
          uniforms.uDeformStrength.value + 0.06,
        )
        if (fit.visible) {
          targetScale = fit.fitScale
        } else if (activeSection === 'identity' && state.size.width < 1024) {
          targetScale = 0.005
        } else if (!fit.zone) {
          targetScale = 0.005
        }
      }

      meshRef.current.rotation.y = THREE.MathUtils.damp(
        meshRef.current.rotation.y,
        targetRotY,
        4.2,
        delta,
      )
      meshRef.current.rotation.x = THREE.MathUtils.damp(
        meshRef.current.rotation.x,
        targetRotX,
        4.2,
        delta,
      )
      meshRef.current.position.x = THREE.MathUtils.damp(
        meshRef.current.position.x,
        targetPosX,
        4.0,
        delta,
      )
      meshRef.current.position.y = THREE.MathUtils.damp(
        meshRef.current.position.y,
        targetPosY,
        4.0,
        delta,
      )
      meshRef.current.position.z = THREE.MathUtils.damp(
        meshRef.current.position.z,
        targetPosZ,
        4.0,
        delta,
      )
      const nextScale = THREE.MathUtils.damp(meshRef.current.scale.x, targetScale, 4.2, delta)
      meshRef.current.scale.setScalar(nextScale)
      meshRef.current.visible = nextScale > 0.03
    }

    if (!pointerState.isDown) {
      pointerState.dragX = THREE.MathUtils.damp(pointerState.dragX, 0, 2.4, delta)
      pointerState.dragY = THREE.MathUtils.damp(pointerState.dragY, 0, 2.4, delta)
    }
  })

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 0, 0]}>
      <LivingMatterMaterial
        key={`${resolvedMatMode}-${activeTier}`}
        mode={resolvedMatMode}
        tier={activeTier}
        uniformsRef={uniformsRef}
      />
    </mesh>
  )
}
