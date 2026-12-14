import { lazy, Suspense, useEffect, useState } from 'react'
import { AppProviders } from '@/app/AppProviders'
import { AppRoutes } from '@/app/router'

const SceneCanvas = lazy(() =>
  import('@/experience/SceneCanvas').then((module) => ({ default: module.SceneCanvas })),
)

export function App() {
  const [mountCanvas, setMountCanvas] = useState(false)

  useEffect(() => {
    const timer = globalThis.setTimeout(() => {
      setMountCanvas(true)
    }, 60)
    return () => globalThis.clearTimeout(timer)
  }, [])

  return (
    <AppProviders>
      {mountCanvas ? (
        <Suspense fallback={null}>
          <SceneCanvas />
        </Suspense>
      ) : null}
      <AppRoutes />
    </AppProviders>
  )
}
