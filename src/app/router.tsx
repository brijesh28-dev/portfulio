import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProjectDetailPage } from '@/pages/ProjectDetailPage'

const LabPage = import.meta.env.DEV
  ? lazy(() => import('@/pages/LabPage').then((module) => ({ default: module.LabPage })))
  : null

export function AppRoutes() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </RootLayout>
  )
}
