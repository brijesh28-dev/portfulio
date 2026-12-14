import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ExhibitionPlate } from '@/components/ui/ExhibitionPlate'
import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export function ExhibitionSection() {
  const { exhibition } = PORTFOLIO_CONTENT
  const projects = exhibition.projects
  const [selectedIndex, setSelectedIndex] = useState(0)
  const setHoveredProjectSlug = useAppStore((state) => state.setHoveredProjectSlug)

  const activeProject = projects[selectedIndex] ?? projects[0]!

  const handleSelectIndex = (nextIndex: number) => {
    const normalized = (nextIndex + projects.length) % projects.length
    setSelectedIndex(normalized)
    const proj = projects[normalized]
    if (proj) {
      setHoveredProjectSlug(proj.slug)
    }
  }

  return (
    <section
      id="exhibition"
      data-section="exhibition"
      aria-labelledby="exhibition-heading"
      className="relative -mx-6 border-t border-[#EAE8E1]/15 bg-[#111111] px-6 py-24 text-[#EAE8E1] md:-mx-10 md:px-10 md:py-32"
    >
      <div className="flex flex-wrap items-end justify-between gap-6" data-sculpture-ignore="true">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#C4F82A] uppercase">
            {exhibition.eyebrow}
          </p>
          <h2
            id="exhibition-heading"
            className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#EAE8E1] uppercase"
          >
            {exhibition.headline}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EAE8E1]/75">
            {exhibition.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => handleSelectIndex(selectedIndex - 1)}
            aria-label="Previous exhibition study"
            className="cursor-pointer border border-[#EAE8E1]/40 p-2.5 text-[#EAE8E1] transition-colors hover:border-[#C4F82A] hover:bg-[#C4F82A] hover:text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-16 text-center font-mono text-[11px] tracking-widest text-[#EAE8E1] uppercase">
            0{selectedIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={() => handleSelectIndex(selectedIndex + 1)}
            aria-label="Next exhibition study"
            className="cursor-pointer border border-[#EAE8E1]/40 p-2.5 text-[#EAE8E1] transition-colors hover:border-[#C4F82A] hover:bg-[#C4F82A] hover:text-[#111111]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
        data-sculpture-ignore="true"
      >
        <div className="space-y-5 md:col-span-7">
          <ExhibitionPlate project={activeProject} isActive />

          <div className="flex flex-wrap items-start justify-between gap-4 border-t border-[#EAE8E1]/20 pt-4">
            <div className="max-w-lg space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-[#EAE8E1] uppercase">
                {activeProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#EAE8E1]/75">{activeProject.summary}</p>
            </div>

            <Link
              to={`/work/${activeProject.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 border border-[#C4F82A] bg-[#C4F82A] px-4 py-2.5 font-mono text-xs font-medium text-[#111111] uppercase transition-colors hover:bg-[#EAE8E1]"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="divide-y divide-[#EAE8E1]/15 border-y border-[#EAE8E1]/15 md:col-span-5">
          {projects.map((project, index) => {
            const isSelected = index === selectedIndex
            return (
              <div
                key={project.slug}
                onMouseEnter={() => handleSelectIndex(index)}
                className={`py-5 transition-colors ${isSelected ? 'bg-[#EAE8E1]/10 px-4' : 'px-1'}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectIndex(index)}
                    aria-pressed={isSelected}
                    className="cursor-pointer text-left"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-[#EAE8E1]/60 uppercase">
                      {project.code} • {project.year}
                    </span>
                    <span className="mt-1 block text-lg font-bold tracking-tight text-[#EAE8E1] uppercase">
                      {project.title}
                    </span>
                  </button>

                  <Link
                    to={`/work/${project.slug}`}
                    aria-label={`Inspect ${project.title}`}
                    className="border border-[#EAE8E1]/30 p-2 text-[#EAE8E1] transition-colors hover:border-[#C4F82A] hover:bg-[#C4F82A] hover:text-[#111111]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#EAE8E1]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#EAE8E1]/75 uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
