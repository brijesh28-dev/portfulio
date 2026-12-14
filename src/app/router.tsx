import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { HomePage } from '@/pages/HomePage'

const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)
const LabPage = import.meta.env.DEV
  ? lazy(() => import('@/pages/LabPage').then((module) => ({ default: module.LabPage })))
  : null

export function AppRoutes() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/work/:slug"
          element={
            <Suspense fallback={null}>
              <ProjectDetailPage />
            </Suspense>
          }
        />
        {import.meta.env.DEV && LabPage ? (
          <Route
            path="/lab"
            element={
              <Suspense fallback={null}>
                <LabPage />
              </Suspense>
            }
          />
        ) : null}
        <Route
          path="*"
          element={
            <Suspense fallback={null}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Routes>
    </RootLayout>
  )
}
