import { lazy, Suspense } from 'react'
import { AppProviders } from '@/app/AppProviders'
import { AppRoutes } from '@/app/router'

const SceneCanvas = lazy(() =>
  import('@/experience/SceneCanvas').then((module) => ({ default: module.SceneCanvas })),
)

export function App() {
  return (
    <AppProviders>
      <Suspense fallback={null}>
        <SceneCanvas />
      </Suspense>
      <AppRoutes />
    </AppProviders>
  )
}
