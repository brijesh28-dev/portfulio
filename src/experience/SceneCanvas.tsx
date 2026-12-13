import { Canvas } from '@react-three/fiber'
import { Component, type ErrorInfo, type ReactNode, useEffect, useRef } from 'react'
import { useWebGLSupport } from '@/experience/hooks/useWebGLSupport'
import { MinimalScene } from '@/experience/MinimalScene'
import { getQualityProfile } from '@/experience/utils/deviceTier'
import { useAppStore } from '@/state/useAppStore'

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
  const webglContextLost = useAppStore((state) => state.webglContextLost)
  const setWebglSupported = useAppStore((state) => state.setWebglSupported)
  const setWebglContextLost = useAppStore((state) => state.setWebglContextLost)
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    setWebglSupported(webglSupported)
  }, [webglSupported, setWebglSupported])

  useEffect(() => {
    return () => {
      cleanupRef.current?.()
      cleanupRef.current = null
    }
  }, [])

  const profile = getQualityProfile(qualityTier)

  const fallbackLayer = (
    <div
      data-testid="webgl-fallback"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_35%,rgba(125,211,252,0.12),rgba(7,8,10,1)_68%)]"
    />
  )

  if (!webglSupported || webglContextLost) {
    return fallbackLayer
  }

  return (
    <div
      data-testid="scene-canvas-layer"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <CanvasErrorBoundary onError={() => setWebglSupported(false)} fallback={fallbackLayer}>
        <Canvas
          dpr={profile.dpr}
          camera={{ position: [0, 0, 4.5], fov: 45, near: 0.1, far: 100 }}
          gl={{
            antialias: qualityTier !== 'low',
            powerPreference: 'high-performance',
            alpha: false,
          }}
          onCreated={({ gl }) => {
            cleanupRef.current?.()
            const domElement = gl.domElement
            const handleContextLost = (event: Event) => {
              event.preventDefault()
              setWebglContextLost(true)
            }
            const handleContextRestored = () => {
              setWebglContextLost(false)
            }
            domElement.addEventListener('webglcontextlost', handleContextLost, false)
            domElement.addEventListener('webglcontextrestored', handleContextRestored, false)
            cleanupRef.current = () => {
              domElement.removeEventListener('webglcontextlost', handleContextLost, false)
              domElement.removeEventListener('webglcontextrestored', handleContextRestored, false)
            }
          }}
        >
          <MinimalScene />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
