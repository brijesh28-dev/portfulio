import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollMetrics } from '@/animation/scrollState'
import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'
import { getParticleCountForTier } from '@/experience/config/particleConfig'
import { pointerState } from '@/experience/input/pointerState'
import { resolveDirective } from '@/experience/sceneDirector'
import { useAppStore } from '@/state/useAppStore'

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFocus;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uMotionScale;
  uniform vec4 uWeights;

  attribute vec3 aTorus;
  attribute vec3 aHelix;
  attribute vec3 aLattice;
  attribute float aScale;
  attribute float aPhase;

  varying float vTone;
  varying float vAlpha;

  void main() {
    vec3 pos = position * uWeights.x + aTorus * uWeights.y + aHelix * uWeights.z + aLattice * uWeights.w;

    float t = uTime * 0.48 * uMotionScale;
    float wave = sin(t * 0.9 + aPhase * 2.5 + pos.x * 1.4) * (0.08 + uFocus * 0.14) * uMotionScale;
    pos.y += wave;
    pos.z += cos(t * 0.7 + aPhase * 1.7 + pos.y * 1.2) * (0.06 + uFocus * 0.1) * uMotionScale;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec2 ndcPos = (projectionMatrix * mvPosition).xy / max(0.001, -mvPosition.z);
    float ptrDist = distance(ndcPos, uPointer);
    float repel = smoothstep(0.65, 0.0, ptrDist) * (0.32 + uFocus * 0.25) * uMotionScale;
    mvPosition.xy += normalize(ndcPos - uPointer + vec2(0.0001)) * repel;

    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(
      (9.5 + aScale * 15.0 * (0.65 + uFocus * 0.55)) * uPixelRatio / max(1.0, -mvPosition.z),
      1.5,
      18.0
    );

    vTone = fract(aPhase * 1.618);
    vAlpha = 0.4 + 0.6 * (0.5 + 0.5 * sin(aPhase + t + uScroll * 2.0));
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uDarkBg;
  varying float vTone;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float soft = smoothstep(0.5, 0.1, dist);
    vec3 carbon = vec3(0.067, 0.067, 0.067);
    vec3 paper = vec3(0.918, 0.910, 0.882);
    vec3 titanium = vec3(0.45, 0.48, 0.52);
    vec3 signal = vec3(0.769, 0.973, 0.165);

    vec3 base = mix(carbon, paper, uDarkBg);
    vec3 color = mix(base, titanium, smoothstep(0.25, 0.82, vTone));
    if (vTone > 0.88) {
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
  const playgroundArtwork = useAppStore((state) => state.playgroundArtwork)

  const activeTier = qualityOverride === 'auto' ? qualityTier : qualityOverride
  const count = getParticleCountForTier(activeTier)

  const opacityRef = useRef(0.14)
  const focusRef = useRef(0.5)
  const weightsRef = useRef(new THREE.Vector4(1, 0, 0, 0))
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uFocus: { value: 0.5 },
      uScroll: { value: 0 },
      uOpacity: { value: 0.14 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uMotionScale: { value: 1 },
      uWeights: { value: new THREE.Vector4(1, 0, 0, 0) },
      uDarkBg: { value: 0 },
    }),
    [],
  )

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const orbital = new Float32Array(count * 3)
    const torus = new Float32Array(count * 3)
    const helix = new Float32Array(count * 3)
    const lattice = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const phases = new Float32Array(count)

    const gridSide = Math.max(4, Math.round(Math.cbrt(count)))

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3
      const t = (i + 0.5) / count
      const phi = Math.acos(1 - 2 * t)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i

      // 1. Orbital spherical shell
      const rOrb = 1.9 + ((i * 73) % 100) * 0.022
      orbital[i3] = rOrb * Math.sin(phi) * Math.cos(theta)
      orbital[i3 + 1] = rOrb * Math.cos(phi) * 0.72
      orbital[i3 + 2] = rOrb * Math.sin(phi) * Math.sin(theta)

      // 2. Torus knot constellation
      const u = t * Math.PI * 2 * 3
      const v = i * 0.6180339887 * Math.PI * 2
      const R = 1.35
      const rTor = 0.42
      torus[i3] = (R + rTor * Math.cos(v)) * Math.cos(u)
      torus[i3 + 1] = (R + rTor * Math.cos(v)) * Math.sin(u) * 0.78
      torus[i3 + 2] = rTor * Math.sin(v)

      // 3. Double DNA / Harmonic Helix
      const strand = i % 2 === 0 ? 1 : -1
      const hAngle = t * Math.PI * 8
      helix[i3] = Math.cos(hAngle) * 1.15 * strand
      helix[i3 + 1] = (t - 0.5) * 3.1
      helix[i3 + 2] = Math.sin(hAngle) * 1.15 * strand

      // 4. Spatial Lattice Grid
      const gx = i % gridSide
      const gy = Math.floor(i / gridSide) % gridSide
      const gz = Math.floor(i / (gridSide * gridSide)) % gridSide
      const norm = gridSide > 1 ? 1 / (gridSide - 1) : 1
      lattice[i3] = (gx * norm - 0.5) * 3.2
      lattice[i3 + 1] = (gy * norm - 0.5) * 2.4
      lattice[i3 + 2] = (gz * norm - 0.5) * 2.4

      scales[i] = 0.4 + ((i * 31) % 100) * 0.008
      phases[i] = (i * 0.37) % (Math.PI * 2)
    }

    geo.setAttribute('position', new THREE.BufferAttribute(orbital, 3))
    geo.setAttribute('aTorus', new THREE.BufferAttribute(torus, 3))
    geo.setAttribute('aHelix', new THREE.BufferAttribute(helix, 3))
    geo.setAttribute('aLattice', new THREE.BufferAttribute(lattice, 3))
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

    const directive = resolveDirective(activeSection, playgroundArtwork, activeCapabilityId)

    if (uniforms.uMotionScale) uniforms.uMotionScale.value = reducedMotion ? 0 : 1
    if (uniforms.uPixelRatio) uniforms.uPixelRatio.value = gl.getPixelRatio()
    if (uniforms.uScroll) uniforms.uScroll.value = scrollMetrics.progress

    const activeNode = PORTFOLIO_CONTENT.capabilities.nodes.find(
      (node) => node.id === activeCapabilityId,
    )
    const targetFocus =
      activeSection === 'capabilities' ||
      (activeSection === 'playground' && playgroundArtwork === 'harmonic')
        ? (activeNode?.particleFocus ?? 0.9)
        : 0.4

    opacityRef.current = THREE.MathUtils.damp(
      opacityRef.current,
      directive.particleOpacity,
      4.5,
      delta,
    )
    focusRef.current = THREE.MathUtils.damp(focusRef.current, targetFocus, 4.0, delta)

    const targetW =
      directive.particleFormation === 'torus'
        ? [0, 1, 0, 0]
        : directive.particleFormation === 'helix'
          ? [0, 0, 1, 0]
          : directive.particleFormation === 'lattice'
            ? [0, 0, 0, 1]
            : [1, 0, 0, 0]

    weightsRef.current.x = THREE.MathUtils.damp(weightsRef.current.x, targetW[0]!, 3.8, delta)
    weightsRef.current.y = THREE.MathUtils.damp(weightsRef.current.y, targetW[1]!, 3.8, delta)
    weightsRef.current.z = THREE.MathUtils.damp(weightsRef.current.z, targetW[2]!, 3.8, delta)
    weightsRef.current.w = THREE.MathUtils.damp(weightsRef.current.w, targetW[3]!, 3.8, delta)

    if (uniforms.uWeights) (uniforms.uWeights.value as THREE.Vector4).copy(weightsRef.current)
    if (uniforms.uOpacity) uniforms.uOpacity.value = opacityRef.current
    if (uniforms.uDarkBg) {
      uniforms.uDarkBg.value = THREE.MathUtils.damp(
        uniforms.uDarkBg.value as number,
        activeSection === 'exhibition' ? 1 : 0,
        5.0,
        delta,
      )
    }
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
