import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { scrollMetrics } from '@/animation/scrollState'
import type { CameraFraming } from '@/experience/config/sceneConfig'
import { pointerState } from '@/experience/input/pointerState'
import { useAppStore } from '@/state/useAppStore'

const FRAMING_POSES: Record<
  CameraFraming,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { pos: [0.55, 0.12, 5.15], target: [-0.85, 0.0, 0] },
  closeup: { pos: [0.15, 0.08, 3.3], target: [0, 0, 0] },
  side: { pos: [3.8, 0.3, 2.2], target: [0, 0, 0] },
  top: { pos: [0, 4.2, 1.8], target: [0, 0, 0] },
}

export function CameraRig() {
  const getThree = useThree((state) => state.get)
  const invalidate = useThree((state) => state.invalidate)
  const viewportWidth = useThree((state) => state.size.width)
  const framing = useAppStore((state) => state.experience.cameraFraming)
  const pointerInfluence = useAppStore((state) => state.experience.pointerInfluence)
  const reducedMotion = useAppStore((state) => state.reducedMotion)

  const desiredPos = useRef(new THREE.Vector3())
  const desiredTarget = useRef(new THREE.Vector3())
  const currentTarget = useRef(new THREE.Vector3(-0.85, 0, 0))

  useEffect(() => {
    if (!reducedMotion) {
      return
    }
    const activeCamera = getThree().camera
    const base = FRAMING_POSES[framing]
    const isMobile = viewportWidth < 768
    const targetX = framing === 'hero' && isMobile ? 0 : base.target[0]
    const targetY = framing === 'hero' && isMobile ? -0.55 : base.target[1]
    const posZ = framing === 'hero' && isMobile ? 6.2 : base.pos[2]

    activeCamera.position.set(
      isMobile && framing === 'hero' ? 0 : base.pos[0],
      isMobile && framing === 'hero' ? 0.25 : base.pos[1],
      posZ,
    )
    currentTarget.current.set(targetX, targetY, base.target[2])
    activeCamera.lookAt(currentTarget.current)
    invalidate()
  }, [framing, reducedMotion, viewportWidth, getThree, invalidate])

  useFrame((state, rawDelta) => {
    if (reducedMotion) {
      return
    }

    const activeCamera = state.camera
    const delta = Math.min(rawDelta, 0.05)
    const base = FRAMING_POSES[framing]
    const isMobile = state.size.width < 768

    const scroll = scrollMetrics.progress
    const scrollArcX = framing === 'hero' ? -scroll * 0.95 : 0
    const scrollArcY = framing === 'hero' ? scroll * 0.55 : 0
    const scrollArcZ = framing === 'hero' ? scroll * 1.15 : 0

    const parallaxScale = pointerState.active ? pointerInfluence * 0.45 : 0
    const px = pointerState.x * parallaxScale
    const py = pointerState.y * parallaxScale * 0.7

    const baseX = isMobile && framing === 'hero' ? 0 : base.pos[0]
    const baseY = isMobile && framing === 'hero' ? 0.25 : base.pos[1]
    const baseZ = isMobile && framing === 'hero' ? 6.2 : base.pos[2]
    const targetX = isMobile && framing === 'hero' ? 0 : base.target[0]
    const targetY = isMobile && framing === 'hero' ? -0.55 : base.target[1]

    desiredPos.current.set(baseX + scrollArcX + px, baseY + scrollArcY + py, baseZ + scrollArcZ)
    desiredTarget.current.set(targetX - scroll * 0.2, targetY + scroll * 0.15, base.target[2])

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
