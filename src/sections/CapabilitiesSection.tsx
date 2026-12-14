import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'
import { resolveDirective } from '@/experience/sceneDirector'
import { useAppStore } from '@/state/useAppStore'

export function CapabilitiesSection() {
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)
  const setActiveCapabilityId = useAppStore((state) => state.setActiveCapabilityId)
  const qualityTier = useAppStore((state) => state.qualityTier)
  const reducedMotion = useAppStore((state) => state.reducedMotion)

  const { capabilities } = PORTFOLIO_CONTENT
  const activeNode =
    capabilities.nodes.find((node) => node.id === activeCapabilityId) ?? capabilities.nodes[0]!
  const directive = resolveDirective('capabilities', 'parametric', activeCapabilityId)

  return (
    <section
      id="capabilities"
      data-section="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
        <div className="space-y-6 md:col-span-5" data-sculpture-ignore="true">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
              {capabilities.eyebrow}
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#111111] uppercase"
            >
              {capabilities.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]/80">
              {capabilities.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
            {capabilities.nodes.map((node) => {
              const isSelected = node.id === activeNode.id
              const isRelated = activeNode.relationIds.includes(node.id)

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveCapabilityId(node.id)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-[#EAE8E1]'
                      : isRelated
                        ? 'border-[#111111] bg-[#EAE8E1]/95 text-[#111111]'
                        : 'border-[#111111]/20 bg-transparent text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase">
                    <span>{node.code}</span>
                    {isSelected ? (
                      <span className="bg-[#C4F82A] px-1.5 py-0.5 text-[#111111]">ACTIVE</span>
                    ) : isRelated ? (
                      <span className="border border-[#111111]/40 px-1.5 py-0.5">LINKED</span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-base font-semibold tracking-tight">{node.title}</h3>
                </button>
              )
            })}
          </div>

          <aside aria-live="polite" className="border border-[#111111] bg-[#EAE8E1]/95 p-5">
            <div className="flex items-center justify-between border-b border-[#111111]/15 pb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#111111]/70 uppercase">
              <span>Formation: {directive.particleFormation}</span>
              <span>Particle Focus: {Math.round(activeNode.particleFocus * 100)}%</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]/85">{activeNode.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeNode.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-[#111111] bg-[#C4F82A] px-2 py-0.5 font-mono text-[10px] font-medium text-[#111111] uppercase"
                >
                  {tool}
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] text-[#111111]/60 uppercase">
              {reducedMotion
                ? 'Reduced motion active — static constellation'
                : `GPU Tier: ${qualityTier} • Pointer-reactive field`}
            </p>
          </aside>
        </div>

        <div
          data-sculpture-zone="true"
          className="h-[38dvh] md:col-span-7 md:h-[58dvh]"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
