import { type ReactNode, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { SectionNav } from '@/components/ui/SectionNav'
import { PORTFOLIO_IDENTITY } from '@/config/portfolioIdentity'
import { useAppStore } from '@/state/useAppStore'

export interface RootLayoutProps {
  children: ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  const location = useLocation()
  const isLab = location.pathname === '/lab'
  const setCurrentRoute = useAppStore((state) => state.setCurrentRoute)

  useEffect(() => {
    setCurrentRoute(location.pathname)
  }, [location.pathname, setCurrentRoute])

  return (
    <div className="relative z-20 flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#111111] focus:bg-[#C4F82A] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#111111]"
      >
        Skip to content
      </a>

      <header className="border-b border-[#111111]/12">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <Link
            to="/"
            className="font-mono text-xs font-medium tracking-[0.18em] text-[#111111] uppercase"
          >
            {PORTFOLIO_IDENTITY.name}
          </Link>

          <div className="flex items-center gap-6 font-mono text-xs">
            {location.pathname === '/' ? <SectionNav /> : null}
            <span className="hidden text-[#111111]/65 xl:inline">{PORTFOLIO_IDENTITY.role}</span>
            {import.meta.env.DEV ? (
              <Link
                to={isLab ? '/' : '/lab'}
                className="border border-[#111111] bg-[#C4F82A] px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
              >
                {isLab ? 'Exit Lab' : 'Dev Lab'}
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-6 md:px-10">
        {children}
      </main>

      <footer className="border-t border-[#111111]/12">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 font-mono text-[11px] tracking-wider text-[#111111]/65 uppercase md:px-10">
          <span>{PORTFOLIO_IDENTITY.name}</span>
          <span>{PORTFOLIO_IDENTITY.availability}</span>
        </div>
      </footer>
    </div>
  )
}
