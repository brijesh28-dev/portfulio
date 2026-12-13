export interface PointerState {
  /** Normalized horizontal coordinate (-1 left to +1 right) */
  x: number
  /** Normalized vertical coordinate (-1 bottom to +1 top) */
  y: number
  /** Pointer velocity in normalized units/sec */
  vx: number
  /** Pointer velocity in normalized units/sec */
  vy: number
  /** Accumulated damped drag offset */
  dragX: number
  dragY: number
  /** Whether pointer is actively hovering/touching the viewport */
  active: boolean
  isDown: boolean
  isCoarse: boolean
  lastMoveAt: number
}

export const pointerState: PointerState = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  dragX: 0,
  dragY: 0,
  active: false,
  isDown: false,
  isCoarse: false,
  lastMoveAt: 0,
}

let refCount = 0
let cleanupListeners: (() => void) | null = null

export function attachPointerListeners(): () => void {
  refCount += 1
  if (refCount > 1 || typeof window === 'undefined') {
    return detachPointerListeners
  }

  let prevX = 0
  let prevY = 0
  let prevTime = performance.now()

  const updateNormalized = (clientX: number, clientY: number, isCoarse: boolean) => {
    const width = Math.max(window.innerWidth, 1)
    const height = Math.max(window.innerHeight, 1)
    const nx = (clientX / width) * 2 - 1
    const ny = -((clientY / height) * 2 - 1)
    const now = performance.now()
    const dt = Math.max((now - prevTime) / 1000, 0.008)

    pointerState.vx = Math.max(-4, Math.min(4, (nx - prevX) / dt))
    pointerState.vy = Math.max(-4, Math.min(4, (ny - prevY) / dt))

    if (pointerState.isDown) {
      pointerState.dragX = Math.max(-1, Math.min(1, pointerState.dragX + (nx - prevX) * 0.85))
      pointerState.dragY = Math.max(-1, Math.min(1, pointerState.dragY + (ny - prevY) * 0.85))
    }

    pointerState.x = nx
    pointerState.y = ny
    pointerState.active = true
    pointerState.isCoarse = isCoarse
    pointerState.lastMoveAt = now

    prevX = nx
    prevY = ny
    prevTime = now
  }

  const onPointerMove = (e: PointerEvent) => {
    updateNormalized(e.clientX, e.clientY, e.pointerType === 'touch')
  }

  const onPointerDown = (e: PointerEvent) => {
    pointerState.isDown = true
    updateNormalized(e.clientX, e.clientY, e.pointerType === 'touch')
  }

  const onPointerUp = () => {
    pointerState.isDown = false
  }

  const onPointerLeave = () => {
    pointerState.active = false
    pointerState.isDown = false
    pointerState.vx = 0
    pointerState.vy = 0
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  window.addEventListener('pointerup', onPointerUp, { passive: true })
  document.addEventListener('pointerleave', onPointerLeave, { passive: true })

  cleanupListeners = () => {
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('pointerup', onPointerUp)
    document.removeEventListener('pointerleave', onPointerLeave)
    cleanupListeners = null
  }

  return detachPointerListeners
}

function detachPointerListeners(): void {
  refCount = Math.max(0, refCount - 1)
  if (refCount === 0 && cleanupListeners) {
    cleanupListeners()
  }
}
