import { RotateCcw } from 'lucide-react'
import { PORTFOLIO_CONTENT, type PlaygroundExperiment } from '@/config/portfolioContent'
import {
  MATERIAL_META,
  VARIATION_META,
  type MaterialMode,
  type SculptureVariation,
} from '@/experience/config/sceneConfig'
import { useAppStore } from '@/state/useAppStore'

const VARIATIONS: SculptureVariation[] = ['loop-a', 'loop-b', 'loop-c']
const MATERIALS: MaterialMode[] = ['hybrid', 'glass', 'metal']

export function PlaygroundSection() {
  const activeExperimentId = useAppStore((state) => state.activeExperimentId)
  const setActiveExperimentId = useAppStore((state) => state.setActiveExperimentId)
  const experience = useAppStore((state) => state.experience)
  const setExperienceConfig = useAppStore((state) => state.setExperienceConfig)
  const resetExperienceConfig = useAppStore((state) => state.resetExperienceConfig)

  const { playground } = PORTFOLIO_CONTENT
  const activeExperiment =
    playground.experiments.find((exp) => exp.id === activeExperimentId) ??
    playground.experiments[0]!

  const handleSelectExperiment = (exp: PlaygroundExperiment) => {
    setActiveExperimentId(exp.id)
    setExperienceConfig({
      variation: exp.variation,
      materialMode: exp.materialMode,
      deformationStrength: exp.defaultDeform,
      animationSpeed: exp.defaultSpeed,
    })
  }

  return (
    <section
      id="playground"
      data-section="playground"
      aria-labelledby="playground-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
        <div
          className="border border-[#111111] bg-[#EAE8E1]/95 p-6 md:col-span-6 md:p-8"
          data-sculpture-ignore="true"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
                {playground.eyebrow}
              </p>
              <h2
                id="playground-heading"
                className="mt-3 text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[0.96] tracking-[-0.035em] text-[#111111] uppercase"
              >
                {playground.headline}
              </h2>
            </div>

            <button
              type="button"
              onClick={resetExperienceConfig}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#111111]/30 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-[#111111] uppercase transition-colors hover:border-[#111111] hover:bg-[#C4F82A]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#111111]/80">{playground.subtitle}</p>

          <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {playground.experiments.map((exp) => {
              const isSelected = exp.id === activeExperiment.id
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectExperiment(exp)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer border p-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#111111] bg-[#C4F82A] text-[#111111]'
                      : 'border-[#111111]/20 bg-transparent text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <span className="block font-mono text-[10px] tracking-widest opacity-70 uppercase">
                    {exp.code}
                  </span>
                  <span className="mt-1 block text-xs font-semibold uppercase">{exp.title}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 space-y-5 border-t border-[#111111]/15 pt-5">
            <div>
              <span className="block font-mono text-[10px] tracking-[0.18em] text-[#111111]/65 uppercase">
                Procedural Topology
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {VARIATIONS.map((variation) => (
                  <button
                    key={variation}
                    type="button"
                    onClick={() => setExperienceConfig({ variation })}
                    aria-pressed={experience.variation === variation}
                    className={`cursor-pointer border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                      experience.variation === variation
                        ? 'border-[#111111] bg-[#111111] text-[#EAE8E1]'
                        : 'border-[#111111]/25 text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    {VARIATION_META[variation].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[10px] tracking-[0.18em] text-[#111111]/65 uppercase">
                Surface Material
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {MATERIALS.map((materialMode) => (
                  <button
                    key={materialMode}
                    type="button"
                    onClick={() => setExperienceConfig({ materialMode })}
                    aria-pressed={experience.materialMode === materialMode}
                    className={`cursor-pointer border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                      experience.materialMode === materialMode
                        ? 'border-[#111111] bg-[#111111] text-[#EAE8E1]'
                        : 'border-[#111111]/25 text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    {MATERIAL_META[materialMode].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="flex justify-between font-mono text-[11px] text-[#111111] uppercase">
                  <span>Deformation</span>
                  <span>{experience.deformationStrength.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={0.04}
                  max={0.42}
                  step={0.02}
                  value={experience.deformationStrength}
                  onChange={(event) =>
                    setExperienceConfig({ deformationStrength: Number(event.target.value) })
                  }
                  className="mt-2 w-full accent-[#111111]"
                />
              </label>

              <label className="block">
                <span className="flex justify-between font-mono text-[11px] text-[#111111] uppercase">
                  <span>Velocity</span>
                  <span>{experience.animationSpeed.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={0.1}
                  max={1.2}
                  step={0.05}
                  value={experience.animationSpeed}
                  onChange={(event) =>
                    setExperienceConfig({ animationSpeed: Number(event.target.value) })
                  }
                  className="mt-2 w-full accent-[#111111]"
                />
              </label>
            </div>
          </div>

          <div className="mt-6 border border-[#111111]/20 bg-[#111111] p-3 font-mono text-[11px] text-[#C4F82A]">
            <code>{activeExperiment.shaderFormula}</code>
          </div>
        </div>

        <div
          data-sculpture-zone="true"
          className="h-[44dvh] md:col-span-6 md:h-[64dvh]"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
