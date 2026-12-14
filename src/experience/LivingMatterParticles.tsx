import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollMetrics } from '@/animation/scrollState'
import { PORTFOLIO_CONTENT, type SectionId } from '@/config/portfolioContent'
import { getParticleCountForTier } from '@/experience/config/particleConfig'
import { pointerState } from '@/experience/input/pointerState'
import { useAppStore } from '@/state/useAppStore'

const SECTION_PARTICLE_OPACITY: Record<SectionId, number> = {
  arrival: 0.16,
  identity: 0.28,
  exhibition: 0.34,
  capabilities: 0.78,
  playground: 0.65,
  connection: 0.38,
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFocus;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uMotionScale;

  attribute float aScale;
  attribute float aPhase;

  varying float vTone;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    float t = uTime * 0.45 * uMotionScale;
    float angle = aPhase + t * (0.25 + uFocus * 0.25) + uScroll * 1.6;
    float radiusOffset = sin(t * 0.8 + aPhase * 3.0) * (0.14 + uFocus * 0.18) * uMotionScale;

    pos.x += cos(angle) * radiusOffset;
    pos.y += sin(angle * 0.7 + aPhase) * (0.18 + uScroll * 0.22) * uMotionScale;
    pos.z += sin(angle) * radiusOffset;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec2 ndcPos = (projectionMatrix * mvPosition).xy / max(0.001, -mvPosition.z);
    float ptrDist = distance(ndcPos, uPointer);
    float repel = smoothstep(0.6, 0.0, ptrDist) * 0.35 * uMotionScale;
    mvPosition.xy += normalize(ndcPos - uPointer + vec2(0.0001)) * repel;

    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp((10.0 + aScale * 14.0 * (0.7 + uFocus * 0.5)) * uPixelRatio / max(1.0, -mvPosition.z), 1.5, 16.0);

    vTone = fract(aPhase * 1.618);
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(aPhase + t));
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  varying float vTone;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float soft = smoothstep(0.5, 0.12, dist);
    vec3 carbon = vec3(0.067, 0.067, 0.067);
    vec3 titanium = vec3(0.55, 0.57, 0.60);
    vec3 signal = vec3(0.769, 0.973, 0.165);

    vec3 color = mix(carbon, titanium, smoothstep(0.2, 0.8, vTone));
    if (vTone > 0.9) {
      color = signal;
    }

    gl_FragColor = vec4(color, soft * vAlpha * uOpacity);
  }
`

export function LivingMatterParticles() {
  const { gl } = useThree()
  const qualityTier = useAppStore((state) => state.qualityTier)
  const qualityOverride = useAppStore((state) => state.experience.qualityOverride)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const activeSection = useAppStore((state) => state.activeSection)
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)

  const activeTier = qualityOverride === 'auto' ? qualityTier : qualityOverride
  const count = getParticleCountForTier(activeTier)

  const opacityRef = useRef(0.18)
  const focusRef = useRef(0.5)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uFocus: { value: 0.5 },
      uScroll: { value: 0 },
      uOpacity: { value: 0.18 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uMotionScale: { value: 1 },
    }),
    [],
  )

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const phases = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3
      const t = (i + 0.5) / count
      const phi = Math.acos(1 - 2 * t)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const radius = 1.85 + ((i * 73) % 100) * 0.024

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.cos(phi) * 0.72
      positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

      scales[i] = 0.4 + ((i * 31) % 100) * 0.008
      phases[i] = (i * 0.37) % (Math.PI * 2)
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    return geo
  }, [count])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const uniforms = materialRef.current?.uniforms
    if (!uniforms) {
      return
    }

    if (uniforms.uMotionScale) uniforms.uMotionScale.value = reducedMotion ? 0 : 1
    if (uniforms.uPixelRatio) uniforms.uPixelRatio.value = gl.getPixelRatio()
    if (uniforms.uScroll) uniforms.uScroll.value = scrollMetrics.progress

    const targetOpacity = SECTION_PARTICLE_OPACITY[activeSection] ?? 0.2
    const activeNode = PORTFOLIO_CONTENT.capabilities.nodes.find(
      (node) => node.id === activeCapabilityId,
    )
    const targetFocus = activeSection === 'capabilities' ? (activeNode?.particleFocus ?? 0.8) : 0.45

    opacityRef.current = THREE.MathUtils.damp(opacityRef.current, targetOpacity, 4.0, delta)
    focusRef.current = THREE.MathUtils.damp(focusRef.current, targetFocus, 4.0, delta)

    if (uniforms.uOpacity) uniforms.uOpacity.value = opacityRef.current
    if (uniforms.uFocus) uniforms.uFocus.value = focusRef.current
    if (uniforms.uPointer && pointerState.active) {
      ;(uniforms.uPointer.value as THREE.Vector2).set(pointerState.x, pointerState.y)
    }

    if (!reducedMotion && uniforms.uTime) {
      uniforms.uTime.value += delta
    }
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        uniforms={initialUniforms}
      />
    </points>
  )
}
