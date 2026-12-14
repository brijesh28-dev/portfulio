import { MeshTransmissionMaterial } from '@react-three/drei'
import { type RefObject, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { MaterialMode } from '@/experience/config/sceneConfig'
import type { QualityTier } from '@/experience/utils/deviceTier'
import {
  applyLivingMatterDisplacement,
  type LivingMatterUniforms,
} from '@/shaders/common/simplex3d.glsl'
import {
  createFresnelFallbackUniforms,
  fresnelFallbackFragmentShader,
  fresnelFallbackVertexShader,
  getFresnelPalette,
} from '@/shaders/matter/fresnelFallback.glsl'

const PAPER_BG_COLOR = new THREE.Color('#eae8e1')

export interface LivingMatterMaterialProps {
  mode: MaterialMode
  tier: QualityTier
  uniformsRef: RefObject<LivingMatterUniforms>
}

export function LivingMatterMaterial({ mode, tier, uniformsRef }: LivingMatterMaterialProps) {
  const physicalRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const transmissionRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const fallbackShaderRef = useRef<THREE.ShaderMaterial>(null)

  const useTransmission = mode === 'glass' && (tier === 'high' || tier === 'ultra')
  const useFresnelFallback =
    (mode === 'glass' && (tier === 'low' || tier === 'medium')) || tier === 'low'

  const fallbackUniforms = useMemo(() => createFresnelFallbackUniforms(mode), [mode])

  useLayoutEffect(() => {
    const shared = uniformsRef.current
    if (!shared) {
      return
    }

    if (useFresnelFallback && fallbackShaderRef.current) {
      const matUniforms = fallbackShaderRef.current.uniforms
      matUniforms.uTime = shared.uTime
      matUniforms.uDeformStrength = shared.uDeformStrength
      matUniforms.uPointer = shared.uPointer
      matUniforms.uPointerStrength = shared.uPointerStrength
      matUniforms.uMotionScale = shared.uMotionScale

      const palette = getFresnelPalette(mode)
      matUniforms.uBaseColor?.value.set(palette.base)
      matUniforms.uRimColor?.value.set(palette.rim)
      if (matUniforms.uSpecularPower) {
        matUniforms.uSpecularPower.value = palette.specularPower
      }
      if (matUniforms.uAlpha) {
        matUniforms.uAlpha.value = palette.alpha
      }
      return
    }

    if (useTransmission && transmissionRef.current) {
      applyLivingMatterDisplacement(transmissionRef.current, shared, `transmission-${tier}`)
      return
    }

    if (physicalRef.current) {
      applyLivingMatterDisplacement(physicalRef.current, shared, `physical-${mode}-${tier}`)
    }
  }, [mode, tier, useTransmission, useFresnelFallback, uniformsRef])

  if (useFresnelFallback) {
    return (
      <shaderMaterial
        ref={fallbackShaderRef}
        uniforms={fallbackUniforms}
        vertexShader={fresnelFallbackVertexShader}
        fragmentShader={fresnelFallbackFragmentShader}
        transparent={mode !== 'metal'}
      />
    )
  }

  if (useTransmission) {
    return (
      <MeshTransmissionMaterial
        ref={transmissionRef as never}
        transmission={0.98}
        thickness={0.62}
        roughness={0.03}
        ior={1.45}
        chromaticAberration={tier === 'ultra' ? 0.045 : 0.03}
        anisotropicBlur={0.05}
        resolution={tier === 'ultra' ? 512 : 256}
        samples={tier === 'ultra' ? 6 : 4}
        color="#faf9f5"
        attenuationColor="#f2f1ec"
        attenuationDistance={5.0}
        background={PAPER_BG_COLOR}
      />
    )
  }

  if (mode === 'metal') {
    return (
      <meshPhysicalMaterial
        ref={physicalRef}
        color="#cfd3da"
        metalness={0.98}
        roughness={0.07}
        clearcoat={0.65}
        clearcoatRoughness={0.06}
        envMapIntensity={1.6}
      />
    )
  }

  // Primary: Machined Gunmetal-Titanium Hybrid (refined metallic sheen, not glossy plastic)
  return (
    <meshPhysicalMaterial
      ref={physicalRef}
      color="#343840"
      metalness={0.94}
      roughness={0.16}
      iridescence={0.22}
      iridescenceIOR={1.45}
      clearcoat={0.18}
      clearcoatRoughness={0.14}
      envMapIntensity={2.1}
    />
  )
}
