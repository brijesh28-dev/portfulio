import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { defaultTransition } from '@/animation/motionPresets'
import { PORTFOLIO_CONTENT, type ProjectStudy } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

function ShaderTransitionStrip({
  project,
  isActive,
}: {
  project: ProjectStudy
  isActive: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-14 w-full overflow-hidden border border-[#111111]/15 bg-[#E2E0D8]"
    >
      <motion.div
        animate={{
          x: isActive ? '0%' : '-6%',
          scaleX: isActive ? 1.04 : 1,
        }}
        transition={defaultTransition}
        className="absolute inset-0 opacity-85"
        style={{
          backgroundImage: `repeating-linear-gradient(115deg, transparent 0px, transparent 14px, ${project.accentHex}33 14px, ${project.accentHex}33 16px)`,
        }}
      />
      <div className="relative z-10 flex h-full items-center justify-between px-3 font-mono text-[10px] tracking-[0.18em] text-[#111111]/75 uppercase">
        <span>
          {project.sculptureVariation} / {project.materialMode}
        </span>
        <span>{isActive ? 'Live Preview Synced' : 'Hover to Sync 3D'}</span>
      </div>
    </div>
  )
}

export function ExhibitionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const hoveredProjectSlug = useAppStore((state) => state.hoveredProjectSlug)
  const setHoveredProjectSlug = useAppStore((state) => state.setHoveredProjectSlug)
  const setExperienceConfig = useAppStore((state) => state.setExperienceConfig)

  const { exhibition } = PORTFOLIO_CONTENT

  const handleActivateProject = (project: ProjectStudy) => {
    setHoveredProjectSlug(project.slug)
    setExperienceConfig({
      variation: project.sculptureVariation,
      materialMode: project.materialMode,
    })
  }

  return (
    <section
      ref={sectionRef}
      id="exhibition"
      data-section="exhibition"
      aria-labelledby="exhibition-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-7" data-sculpture-ignore="true">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {exhibition.eyebrow}
          </p>
          <h2
            id="exhibition-heading"
            className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#111111] uppercase"
          >
            {exhibition.headline}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#111111]/80">
            {exhibition.subtitle}
          </p>
        </div>

        <div
          className="hidden md:col-span-5 md:block"
          data-sculpture-zone="true"
          aria-hidden="true"
        >
          <div className="h-36" />
        </div>
      </div>

      <div className="mt-12 space-y-6" data-sculpture-ignore="true">
        {exhibition.projects.map((project, index) => {
          const isActive = hoveredProjectSlug === project.slug
          const offsetClass = index % 2 === 1 ? 'md:ml-14' : 'md:mr-14'

          return (
            <article
              key={project.slug}
              onMouseEnter={() => handleActivateProject(project)}
              onFocus={() => handleActivateProject(project)}
              className={`group border border-[#111111]/20 bg-[#EAE8E1]/90 p-6 backdrop-blur-[2px] transition-colors hover:border-[#111111] md:p-8 ${offsetClass}`}
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="space-y-3 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#111111]/65 uppercase">
                    <span className="border border-[#111111]/25 px-2 py-0.5 text-[#111111]">
                      {project.code}
                    </span>
                    <span>{project.year}</span>
                    <span>{project.discipline}</span>
                  </div>

                  <h3 className="text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#111111] uppercase">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 hover:underline"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </h3>

                  <p className="max-w-xl text-sm leading-relaxed text-[#111111]/80">
                    {project.summary}
                  </p>
                </div>

                <div className="space-y-4 md:col-span-5">
                  <ShaderTransitionStrip project={project} isActive={isActive} />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#111111]/20 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#111111]/80 uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 border border-[#111111] bg-[#111111] px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#EAE8E1] uppercase transition-colors hover:bg-[#C4F82A] hover:text-[#111111]"
                    >
                      Inspect Case <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
