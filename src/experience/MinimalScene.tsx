import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { PostProcessing } from '@/experience/PostProcessing'
import { stepDownQualityTier } from '@/experience/utils/deviceTier'
import { FramePerformanceMonitor } from '@/experience/utils/performanceMonitor'
import {
  ambientGridFragmentShader,
  ambientGridVertexShader,
  createAmbientGridUniforms,
} from '@/shaders/foundation/ambientGrid.glsl'
import { useAppStore } from '@/state/useAppStore'

export function MinimalScene() {
  const meshRef = useRef<THREE.Mesh>(null)
  const shaderRef = useRef<THREE.ShaderMaterial>(null)
  const monitorRef = useRef<FramePerformanceMonitor | null>(null)
  const invalidate = useThree((state) => state.invalidate)

  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const qualityTier = useAppStore((state) => state.qualityTier)
  const setQualityTier = useAppStore((state) => state.setQualityTier)

  // Declarative JSX <shaderMaterial> is owned and disposed automatically by R3F on unmount.
  const uniforms = useMemo(() => createAmbientGridUniforms(), [])

  useEffect(() => {
    if (!monitorRef.current) {
      monitorRef.current = new FramePerformanceMonitor()
    }
    monitorRef.current.reset()
  }, [qualityTier])

  useEffect(() => {
    invalidate()
  }, [reducedMotion, qualityTier, invalidate])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const material = shaderRef.current

    if (material?.uniforms.uMotionScale) {
      material.uniforms.uMotionScale.value = reducedMotion ? 0 : 1
    }

    if (reducedMotion) {
      return
    }

    if (monitorRef.current?.recordFrame(rawDelta, performance.now())) {
      const nextTier = stepDownQualityTier(useAppStore.getState().qualityTier)
      if (nextTier) {
        setQualityTier(nextTier)
      }
    }

    if (material?.uniforms.uTime) {
      material.uniforms.uTime.value += delta
    }

    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.35
    }
  })

  return (
    <>
      <color attach="background" args={['#07080a']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />

      <mesh position={[0, 0, -4]}>
        <planeGeometry args={[18, 12, 1, 1]} />
        <shaderMaterial
          ref={shaderRef}
          uniforms={uniforms}
          vertexShader={ambientGridVertexShader}
          fragmentShader={ambientGridFragmentShader}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={meshRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial color="#7dd3fc" wireframe roughness={0.35} metalness={0.2} />
      </mesh>

      <PostProcessing />
    </>
  )
}
