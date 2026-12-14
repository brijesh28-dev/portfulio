import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SectionId } from '@/config/portfolioContent'
import { createLivingMatterGeometry } from '@/experience/geometry/livingMatterGeometries'
import { pointerState } from '@/experience/input/pointerState'
import { LivingMatterMaterial } from '@/experience/materials/LivingMatterMaterial'
import { telemetrySnapshot } from '@/experience/utils/telemetry'
import {
  createLivingMatterUniforms,
  type LivingMatterUniforms,
} from '@/shaders/common/simplex3d.glsl'
import { useAppStore } from '@/state/useAppStore'

const SECTION_SCULPTURE_TRANSFORMS: Record<
  SectionId,
  { scale: number; offsetX: number; offsetY: number }
> = {
  arrival: { scale: 1.0, offsetX: 0, offsetY: 0 },
  identity: { scale: 1.12, offsetX: -0.2, offsetY: 0.06 },
  exhibition: { scale: 0.92, offsetX: 0.35, offsetY: -0.04 },
  capabilities: { scale: 0.84, offsetX: 0, offsetY: 0.08 },
  playground: { scale: 1.05, offsetX: 0.25, offsetY: 0 },
  connection: { scale: 0.96, offsetX: 0, offsetY: 0.04 },
}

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
  const experience = useAppStore((state) => state.experience)

  const activeTier =
    experience.qualityOverride === 'auto' ? qualityTier : experience.qualityOverride

  const geometry = useMemo(
    () => createLivingMatterGeometry(experience.variation, activeTier),
    [experience.variation, activeTier],
  )

  useEffect(() => {
    const triCount = geometry.index
      ? Math.round(geometry.index.count / 3)
      : Math.round((geometry.attributes.position?.count ?? 0) / 3)
    telemetrySnapshot.triangles = triCount
    telemetrySnapshot.drawCalls =
      experience.materialMode === 'glass' && (activeTier === 'high' || activeTier === 'ultra')
        ? 2
        : 1
    return () => {
      geometry.dispose()
    }
  }, [geometry, experience.materialMode, activeTier])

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
      // Calm, organic breathing sway + physical drag torque + section spatial framing
      const targetRotY = pointerState.dragX * 0.95 + Math.sin(uniforms.uTime.value * 0.25) * 0.22
      const targetRotX = -pointerState.dragY * 0.6 + Math.cos(uniforms.uTime.value * 0.2) * 0.1
      const sectionPose = SECTION_SCULPTURE_TRANSFORMS[activeSection]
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
        sectionPose.offsetX,
        3.5,
        delta,
      )
      meshRef.current.position.y = THREE.MathUtils.damp(
        meshRef.current.position.y,
        sectionPose.offsetY,
        3.5,
        delta,
      )
      const nextScale = THREE.MathUtils.damp(meshRef.current.scale.x, sectionPose.scale, 3.5, delta)
      meshRef.current.scale.setScalar(nextScale)
    }

    if (!pointerState.isDown) {
      pointerState.dragX = THREE.MathUtils.damp(pointerState.dragX, 0, 2.4, delta)
      pointerState.dragY = THREE.MathUtils.damp(pointerState.dragY, 0, 2.4, delta)
    }
  })

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 0, 0]}>
      <LivingMatterMaterial
        key={`${experience.materialMode}-${activeTier}`}
        mode={experience.materialMode}
        tier={activeTier}
        uniformsRef={uniformsRef}
      />
    </mesh>
  )
}
