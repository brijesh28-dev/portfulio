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
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="flex flex-wrap items-end justify-between gap-6" data-sculpture-ignore="true">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {exhibition.eyebrow}
          </p>
          <h2
            id="exhibition-heading"
            className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#111111] uppercase"
          >
            {exhibition.headline}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#111111]/80">
            {exhibition.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => handleSelectIndex(selectedIndex - 1)}
            aria-label="Previous exhibition study"
            className="cursor-pointer border border-[#111111] p-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-16 text-center font-mono text-[11px] tracking-widest uppercase">
            0{selectedIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={() => handleSelectIndex(selectedIndex + 1)}
            aria-label="Next exhibition study"
            className="cursor-pointer border border-[#111111] p-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
        data-sculpture-ignore="true"
      >
        {/* Featured Spatial Artwork Plate */}
        <div className="space-y-5 md:col-span-7">
          <ExhibitionPlate project={activeProject} isActive />

          <div className="flex flex-wrap items-start justify-between gap-4 border-t border-[#111111]/20 pt-4">
            <div className="max-w-lg space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-[#111111] uppercase">
                {activeProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#111111]/80">{activeProject.summary}</p>
            </div>

            <Link
              to={`/work/${activeProject.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 border border-[#111111] bg-[#C4F82A] px-4 py-2.5 font-mono text-xs font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Spatial Exhibition Index */}
        <div className="divide-y divide-[#111111]/15 border-y border-[#111111]/15 md:col-span-5">
          {projects.map((project, index) => {
            const isSelected = index === selectedIndex
            return (
              <div
                key={project.slug}
                onMouseEnter={() => handleSelectIndex(index)}
                className={`py-5 transition-colors ${isSelected ? 'bg-[#111111]/5 px-4' : 'px-1'}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectIndex(index)}
                    aria-pressed={isSelected}
                    className="cursor-pointer text-left"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-[#111111]/60 uppercase">
                      {project.code} • {project.year}
                    </span>
                    <span className="mt-1 block text-lg font-bold tracking-tight text-[#111111] uppercase">
                      {project.title}
                    </span>
                  </button>

                  <Link
                    to={`/work/${project.slug}`}
                    aria-label={`Inspect ${project.title}`}
                    className="border border-[#111111]/30 p-2 text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#C4F82A]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#111111]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#111111]/75 uppercase"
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
