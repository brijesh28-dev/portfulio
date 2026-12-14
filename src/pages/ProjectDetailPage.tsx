import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { ExhibitionPlate } from '@/components/ui/ExhibitionPlate'
import { PORTFOLIO_CONTENT, getProjectBySlug } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const setExperienceConfig = useAppStore((state) => state.setExperienceConfig)
  const setActiveSection = useAppStore((state) => state.setActiveSection)

  const project = slug ? getProjectBySlug(slug) : undefined
  const projects = PORTFOLIO_CONTENT.exhibition.projects
  const currentIndex = project ? projects.findIndex((item) => item.slug === project.slug) : -1
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : projects[0]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setActiveSection('exhibition')
    if (project) {
      setExperienceConfig({
        variation: project.sculptureVariation,
        materialMode: project.materialMode,
      })
    }
  }, [project, setActiveSection, setExperienceConfig])

  if (!project) {
    return (
      <section className="flex min-h-[70dvh] flex-col items-start justify-center gap-6 py-16">
        <p className="font-mono text-xs tracking-widest text-[#111111]/65 uppercase">
          Case Study Not Found
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#111111] uppercase">
          Unknown Exhibition Entry
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-[#111111] bg-[#C4F82A] px-4 py-2 font-mono text-xs text-[#111111] uppercase hover:bg-[#111111] hover:text-[#EAE8E1]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Return to Exhibition
        </Link>
      </section>
    )
  }

  return (
    <article className="py-12 md:py-20" data-sculpture-ignore="true">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/15 pb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#111111] uppercase hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <span className="border border-[#111111]/25 px-2.5 py-1 font-mono text-[11px] tracking-widest text-[#111111]/75 uppercase">
          {project.code} / {project.year}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="space-y-6 md:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {project.discipline}
          </p>

          <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#111111] uppercase">
            {project.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#111111]/85">{project.summary}</p>

          <div className="border border-[#111111]/20 bg-[#C4F82A]/35 p-4 font-mono text-xs text-[#111111]">
            {project.placeholderNote}
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#111111]/15 pt-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.18em] text-[#111111]/65 uppercase">
                Technical Challenge
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#111111]/85">{project.challenge}</p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] tracking-[0.18em] text-[#111111]/65 uppercase">
                System Architecture
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#111111]/85">
                {project.architecture}
              </p>
            </div>
          </div>

          <div className="border-t border-[#111111]/15 pt-6">
            <h2 className="font-mono text-[11px] tracking-[0.18em] text-[#111111]/65 uppercase">
              Technology Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="border border-[#111111] bg-[#EAE8E1] px-3 py-1 font-mono text-xs text-[#111111] uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <ExhibitionPlate project={project} isActive />
        </div>
      </div>

      {nextProject ? (
        <div className="mt-14 flex items-center justify-between border-t border-[#111111]/20 pt-6">
          <span className="font-mono text-[11px] tracking-widest text-[#111111]/65 uppercase">
            Next Exhibition Study
          </span>
          <Link
            to={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 border border-[#111111] bg-[#111111] px-4 py-2 font-mono text-xs text-[#EAE8E1] uppercase transition-colors hover:bg-[#C4F82A] hover:text-[#111111]"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </article>
  )
}
