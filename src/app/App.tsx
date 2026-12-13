import { AppProviders } from '@/app/AppProviders'
import { AppRoutes } from '@/app/router'
import { SceneCanvas } from '@/experience/SceneCanvas'

export function App() {
  return (
    <AppProviders>
      <SceneCanvas />
      <AppRoutes />
    </AppProviders>
  )
}
