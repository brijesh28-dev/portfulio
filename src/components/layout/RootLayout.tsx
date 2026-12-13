import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'

export interface RootLayoutProps {
  children: ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  const location = useLocation()
  const isLab = location.pathname === '/lab'

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#111111] focus:bg-[#C4F82A] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#111111]"
      >
        Skip to content
      </a>

      <header className="border-b border-[#111111]/15 bg-[#EAE8E1]/70 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <Link
            to="/"
            className="font-mono text-xs font-medium tracking-[0.2em] text-[#111111] uppercase"
          >
            DIGITAL MATTER
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-6 font-mono text-xs">
            <span className="text-[#111111]/60">01 / LIVING MATTER</span>
            {import.meta.env.DEV ? (
              <Link
                to={isLab ? '/' : '/lab'}
                className="border border-[#111111] bg-[#C4F82A] px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
              >
                {isLab ? 'Exit Lab' : 'Dev Lab'}
              </Link>
            ) : null}
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-6 md:px-10">
        {children}
      </main>

      <footer className="border-t border-[#111111]/15 bg-[#EAE8E1]/75">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 font-mono text-[11px] tracking-wider text-[#111111]/70 uppercase md:px-10">
          <span>Task 003 — Interactive 3D Engine</span>
          <span>Paper / Carbon / Signal</span>
        </div>
      </footer>
    </div>
  )
}
