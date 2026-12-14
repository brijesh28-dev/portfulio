import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { scrollMetrics } from '@/animation/scrollState'
import type { SectionId } from '@/config/portfolioContent'
import type { CameraFraming, HeroLayout } from '@/experience/config/sceneConfig'
import { pointerState } from '@/experience/input/pointerState'
import { resolveDirective, type PlaygroundArtworkId } from '@/experience/sceneDirector'
import { useAppStore } from '@/state/useAppStore'

const FRAMING_POSES: Record<
  CameraFraming,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { pos: [0.5, 0.14, 4.9], target: [-0.75, 0.0, 0] },
  closeup: { pos: [0.15, 0.08, 3.05], target: [0, 0, 0] },
  side: { pos: [3.6, 0.28, 2.1], target: [0, 0, 0] },
  top: { pos: [0, 4.0, 1.7], target: [0, 0, 0] },
}

function resolveHeroPose(
  framing: CameraFraming,
  layout: HeroLayout,
  viewportWidth: number,
  activeSection: SectionId,
  playgroundArtwork: PlaygroundArtworkId,
  activeCapabilityId: string,
): { pos: [number, number, number]; target: [number, number, number] } {
  if (framing !== 'hero') {
    return FRAMING_POSES[framing]
  }

  const isMobile = viewportWidth < 768
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024
  const directive = resolveDirective(activeSection, playgroundArtwork, activeCapabilityId)

  if (isMobile) {
    if (activeSection === 'arrival') {
      // Dedicated responsive mobile framing: full silhouette in upper bay with generous margin
      return { pos: [0, 0.05, 6.8], target: [0, -0.88, 0] }
    }
    if (activeSection === 'playground' || activeSection === 'connection') {
      return { pos: [0, 0.05, 6.2], target: [0, -0.65, 0] }
    }
    return {
      pos: [directive.cameraPos[0] * 0.4, directive.cameraPos[1], directive.cameraPos[2] + 1.5],
      target: [0, -0.35, 0],
    }
  }

  if (activeSection !== 'arrival') {
    return {
      pos: [
        directive.cameraPos[0],
        directive.cameraPos[1],
        isTablet ? directive.cameraPos[2] + 0.5 : directive.cameraPos[2],
      ],
      target: directive.cameraTarget,
    }
  }

  if (layout === 'layout-b' || layout === 'layout-c') {
    return { pos: [0, 0.08, isTablet ? 5.1 : 4.55], target: [0, 0, 0] }
  }

  return { pos: [0.48, 0.14, isTablet ? 5.3 : 4.9], target: [-0.75, 0, 0] }
}

export function CameraRig() {
  const getThree = useThree((state) => state.get)
  const invalidate = useThree((state) => state.invalidate)
  const viewportWidth = useThree((state) => state.size.width)
  const framing = useAppStore((state) => state.experience.cameraFraming)
  const heroLayout = useAppStore((state) => state.experience.heroLayout)
  const activeSection = useAppStore((state) => state.activeSection)
  const playgroundArtwork = useAppStore((state) => state.playgroundArtwork)
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)
  const pointerInfluence = useAppStore((state) => state.experience.pointerInfluence)
  const reducedMotion = useAppStore((state) => state.reducedMotion)

  const desiredPos = useRef(new THREE.Vector3())
  const desiredTarget = useRef(new THREE.Vector3())
  const currentTarget = useRef(new THREE.Vector3(-0.75, 0, 0))

  useEffect(() => {
    if (!reducedMotion) {
      return
    }
    const activeCamera = getThree().camera
    const pose = resolveHeroPose(
      framing,
      heroLayout,
      viewportWidth,
      activeSection,
      playgroundArtwork,
      activeCapabilityId,
    )
    activeCamera.position.set(pose.pos[0], pose.pos[1], pose.pos[2])
    currentTarget.current.set(pose.target[0], pose.target[1], pose.target[2])
    activeCamera.lookAt(currentTarget.current)
    invalidate()
  }, [
    framing,
    heroLayout,
    activeSection,
    playgroundArtwork,
    activeCapabilityId,
    reducedMotion,
    viewportWidth,
    getThree,
    invalidate,
  ])

  useFrame((state, rawDelta) => {
    if (reducedMotion) {
      return
    }

    const activeCamera = state.camera
    const delta = Math.min(rawDelta, 0.05)
    const pose = resolveHeroPose(
      framing,
      heroLayout,
      state.size.width,
      activeSection,
      playgroundArtwork,
      activeCapabilityId,
    )

    const scroll = scrollMetrics.progress
    const scrollArcX = framing === 'hero' ? Math.sin(scroll * Math.PI * 2) * 0.25 : 0
    const scrollArcY = framing === 'hero' ? Math.cos(scroll * Math.PI) * 0.14 : 0
    const scrollArcZ = framing === 'hero' ? scroll * 0.45 : 0

    const parallaxScale = pointerState.active ? pointerInfluence * 0.35 : 0
    const px = pointerState.x * parallaxScale
    const py = pointerState.y * parallaxScale * 0.65

    desiredPos.current.set(
      pose.pos[0] + scrollArcX + px,
      pose.pos[1] + scrollArcY + py,
      pose.pos[2] + scrollArcZ,
    )
    desiredTarget.current.set(
      pose.target[0] - scroll * 0.08,
      pose.target[1] + scroll * 0.06,
      pose.target[2],
    )

    activeCamera.position.x = THREE.MathUtils.damp(
      activeCamera.position.x,
      desiredPos.current.x,
      4.5,
      delta,
    )
    activeCamera.position.y = THREE.MathUtils.damp(
      activeCamera.position.y,
      desiredPos.current.y,
      4.5,
      delta,
    )
    activeCamera.position.z = THREE.MathUtils.damp(
      activeCamera.position.z,
      desiredPos.current.z,
      4.5,
      delta,
    )

    currentTarget.current.x = THREE.MathUtils.damp(
      currentTarget.current.x,
      desiredTarget.current.x,
      5.0,
      delta,
    )
    currentTarget.current.y = THREE.MathUtils.damp(
      currentTarget.current.y,
      desiredTarget.current.y,
      5.0,
      delta,
    )
    currentTarget.current.z = THREE.MathUtils.damp(
      currentTarget.current.z,
      desiredTarget.current.z,
      5.0,
      delta,
    )

    activeCamera.lookAt(currentTarget.current)
  })

  return null
}
