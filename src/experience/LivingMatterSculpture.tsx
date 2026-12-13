import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { createLivingMatterGeometry } from '@/experience/geometry/livingMatterGeometries'
import { pointerState } from '@/experience/input/pointerState'
import { LivingMatterMaterial } from '@/experience/materials/LivingMatterMaterial'
import {
  createLivingMatterUniforms,
  type LivingMatterUniforms,
} from '@/shaders/common/simplex3d.glsl'
import { telemetrySnapshot } from '@/experience/utils/telemetry'
import { useAppStore } from '@/state/useAppStore'

export function LivingMatterSculpture() {
  const meshRef = useRef<THREE.Mesh>(null)
  const dampedPointer = useRef(new THREE.Vector2(0, 0))
  const dampedStrength = useRef(0)
  const uniformsRef = useRef<LivingMatterUniforms>(createLivingMatterUniforms())

  const qualityTier = useAppStore((state) => state.qualityTier)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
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
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const uniforms = uniformsRef.current

    uniforms.uDeformStrength.value = experience.deformationStrength
    uniforms.uMotionScale.value = reducedMotion ? 0 : 1

    if (reducedMotion) {
      uniforms.uPointerStrength.value = 0
      return
    }

    uniforms.uTime.value += delta * experience.animationSpeed

    const targetX = pointerState.active ? pointerState.x : 0
    const targetY = pointerState.active ? pointerState.y : 0
    const speedMag = Math.min(1.5, Math.hypot(pointerState.vx, pointerState.vy) * 0.35)
    const targetStrength = pointerState.active
      ? experience.pointerInfluence * (0.55 + speedMag + (pointerState.isDown ? 0.5 : 0))
      : 0

    dampedPointer.current.x = THREE.MathUtils.damp(dampedPointer.current.x, targetX, 5.5, delta)
    dampedPointer.current.y = THREE.MathUtils.damp(dampedPointer.current.y, targetY, 5.5, delta)
    dampedStrength.current = THREE.MathUtils.damp(
      dampedStrength.current,
      targetStrength,
      pointerState.active ? 6.0 : 2.5,
      delta,
    )

    uniforms.uPointer.value.copy(dampedPointer.current)
    uniforms.uPointerStrength.value = dampedStrength.current

    if (meshRef.current) {
      const targetRotY = pointerState.dragX * 0.9 + uniforms.uTime.value * 0.18
      const targetRotX = -pointerState.dragY * 0.55 + Math.sin(uniforms.uTime.value * 0.35) * 0.12
      meshRef.current.rotation.y = THREE.MathUtils.damp(
        meshRef.current.rotation.y,
        targetRotY,
        4,
        delta,
      )
      meshRef.current.rotation.x = THREE.MathUtils.damp(
        meshRef.current.rotation.x,
        targetRotX,
        4,
        delta,
      )
    }

    if (!pointerState.isDown) {
      pointerState.dragX = THREE.MathUtils.damp(pointerState.dragX, 0, 2.2, delta)
      pointerState.dragY = THREE.MathUtils.damp(pointerState.dragY, 0, 2.2, delta)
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
