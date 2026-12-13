import type { ReactNode } from 'react'
import { Link } from 'react-router'

export interface RootLayoutProps {
  children: ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header className="border-b border-white/10 bg-neutral-950/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-mono text-sm tracking-wider text-neutral-100 uppercase">
            Portfulio
          </Link>
          <span className="font-mono text-xs text-neutral-400">Task 001 — Foundation</span>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-neutral-950/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-xs text-neutral-400">
          <span>Architecture Infrastructure</span>
          <span>React + R3F + GSAP + Lenis</span>
        </div>
      </footer>
    </div>
  )
}
