import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="rounded-2xl border border-white/10 bg-neutral-950/75 p-8 backdrop-blur-md">
      <h1 className="text-2xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 text-sm text-neutral-300">
        The requested route does not exist in the foundation shell.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
      >
        Return home
      </Link>
    </section>
  )
}
