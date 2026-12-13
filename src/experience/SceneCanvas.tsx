import { Canvas } from '@react-three/fiber'
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useWebGLSupport } from '@/experience/hooks/useWebGLSupport'
import { attachPointerListeners } from '@/experience/input/pointerState'
import { LivingMatterScene } from '@/experience/LivingMatterScene'
import { getQualityProfile } from '@/experience/utils/deviceTier'
import { useAppStore } from '@/state/useAppStore'

const RECOVERY_TIMEOUT_MS = 4000
const MAX_RECOVERY_ATTEMPTS = 2

interface CanvasErrorBoundaryProps {
  children: ReactNode
  onError: () => void
  fallback: ReactNode
}

interface CanvasErrorBoundaryState {
  hasError: boolean
}

class CanvasErrorBoundary extends Component<CanvasErrorBoundaryProps, CanvasErrorBoundaryState> {
  override state: CanvasErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    this.props.onError()
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

export function SceneCanvas() {
  const webglSupported = useWebGLSupport()
  const qualityTier = useAppStore((state) => state.qualityTier)
  const qualityOverride = useAppStore((state) => state.experience.qualityOverride)
  const dprOverride = useAppStore((state) => state.experience.dprOverride)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const webglContextLost = useAppStore((state) => state.webglContextLost)
  const webglRecoveryExhausted = useAppStore((state) => state.webglRecoveryExhausted)
  const setWebglSupported = useAppStore((state) => state.setWebglSupported)
  const setWebglContextLost = useAppStore((state) => state.setWebglContextLost)
  const setWebglRecoveryAttempts = useAppStore((state) => state.setWebglRecoveryAttempts)
  const setWebglRecoveryExhausted = useAppStore((state) => state.setWebglRecoveryExhausted)

  const [canvasKey, setCanvasKey] = useState(0)
  const [webglReady, setWebglReady] = useState(false)
  const [isDocumentHidden, setIsDocumentHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  )

  const listenerCleanupRef = useRef<(() => void) | null>(null)
  const recoveryTimerRef = useRef<number | null>(null)
  const glContextRef = useRef<WebGLRenderingContext | WebGL2RenderingContext | null>(null)

  useEffect(() => {
    setWebglSupported(webglSupported)
  }, [webglSupported, setWebglSupported])

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.visibilityState === 'hidden')
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  useEffect(() => {
    const detachPointer = attachPointerListeners()
    return () => {
      detachPointer()
      listenerCleanupRef.current?.()
      listenerCleanupRef.current = null
      if (recoveryTimerRef.current !== null) {
        window.clearTimeout(recoveryTimerRef.current)
        recoveryTimerRef.current = null
      }
    }
  }, [])

  const activeTier = qualityOverride === 'auto' ? qualityTier : qualityOverride
  const profile = getQualityProfile(activeTier)
  const resolvedDpr: [number, number] =
    dprOverride === 'auto' ? profile.dpr : [dprOverride, dprOverride]
  const frameloop =
    isDocumentHidden || webglContextLost ? 'never' : reducedMotion ? 'demand' : 'always'
  const cameraConfig = useMemo(
    () => ({
      position: [0.35, 0.12, 4.7] as [number, number, number],
      fov: 42,
      near: 0.1,
      far: 100,
    }),
    [],
  )
  const glConfig = useMemo(
    () => ({
      antialias: true,
      powerPreference: 'high-performance' as const,
      alpha: true,
    }),
    [],
  )

  const fallbackLayer = (
    <div
      data-testid="webgl-fallback"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_68%_45%,rgba(196,248,42,0.12),rgba(234,232,225,1)_62%)]"
    />
  )

  if (!webglSupported || webglRecoveryExhausted) {
    return fallbackLayer
  }

  return (
    <div
      data-testid="scene-canvas-layer"
      data-webgl-ready={webglReady ? 'true' : 'false'}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    >
      <CanvasErrorBoundary
        key={canvasKey}
        onError={() => {
          const isLost =
            glContextRef.current?.isContextLost() || useAppStore.getState().webglContextLost
          if (isLost) {
            setWebglContextLost(true)
          } else {
            setWebglSupported(false)
          }
        }}
        fallback={fallbackLayer}
      >
        <Canvas
          frameloop={frameloop}
          dpr={resolvedDpr}
          camera={cameraConfig}
          gl={glConfig}
          onCreated={({ gl }) => {
            listenerCleanupRef.current?.()
            glContextRef.current = gl.getContext()
            setWebglReady(true)
            const domElement = gl.domElement

            const clearRecoveryTimer = () => {
              if (recoveryTimerRef.current !== null) {
                window.clearTimeout(recoveryTimerRef.current)
                recoveryTimerRef.current = null
              }
            }

            const handleContextLost = (event: Event) => {
              event.preventDefault()
              setWebglContextLost(true)
              clearRecoveryTimer()

              recoveryTimerRef.current = window.setTimeout(() => {
                const currentAttempts = useAppStore.getState().webglRecoveryAttempts
                if (currentAttempts >= MAX_RECOVERY_ATTEMPTS) {
                  setWebglRecoveryExhausted(true)
                  return
                }
                setWebglRecoveryAttempts(currentAttempts + 1)
                setCanvasKey((prev) => prev + 1)
              }, RECOVERY_TIMEOUT_MS)
            }

            const handleContextRestored = () => {
              clearRecoveryTimer()
              setWebglContextLost(false)
              setWebglRecoveryAttempts(0)
              setWebglRecoveryExhausted(false)
            }

            domElement.addEventListener('webglcontextlost', handleContextLost, false)
            domElement.addEventListener('webglcontextrestored', handleContextRestored, false)

            listenerCleanupRef.current = () => {
              clearRecoveryTimer()
              domElement.removeEventListener('webglcontextlost', handleContextLost, false)
              domElement.removeEventListener('webglcontextrestored', handleContextRestored, false)
            }
          }}
        >
          <LivingMatterScene />
        </Canvas>
      </CanvasErrorBoundary>

      {webglContextLost ? fallbackLayer : null}
    </div>
  )
}
