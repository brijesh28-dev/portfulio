import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="my-16 max-w-xl border border-[#111111]/20 bg-[#EAE8E1]/90 p-8">
      <p className="font-mono text-xs tracking-widest text-[#111111]/60 uppercase">404 / Error</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#111111]">Page not found</h1>
      <p className="mt-2 text-sm text-[#111111]/75">
        The requested route does not exist in the DIGITAL MATTER prototype.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block border border-[#111111] bg-[#111111] px-4 py-2 font-mono text-xs tracking-wider text-[#EAE8E1] uppercase hover:bg-[#C4F82A] hover:text-[#111111]"
      >
        Return home
      </Link>
    </section>
  )
}
