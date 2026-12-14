import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export function CapabilitiesSection() {
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)
  const setActiveCapabilityId = useAppStore((state) => state.setActiveCapabilityId)

  const { capabilities } = PORTFOLIO_CONTENT
  const activeNode =
    capabilities.nodes.find((node) => node.id === activeCapabilityId) ?? capabilities.nodes[0]!

  return (
    <section
      id="capabilities"
      data-section="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-6" data-sculpture-ignore="true">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {capabilities.eyebrow}
          </p>
          <h2
            id="capabilities-heading"
            className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#111111] uppercase"
          >
            {capabilities.headline}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#111111]/80">
            {capabilities.subtitle}
          </p>
        </div>

        <div className="md:col-span-6" data-sculpture-zone="true" aria-hidden="true">
          <div className="h-[22dvh] md:h-[26dvh]" />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12" data-sculpture-ignore="true">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7">
          {capabilities.nodes.map((node) => {
            const isSelected = node.id === activeNode.id
            const isRelated = activeNode.relationIds.includes(node.id)

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveCapabilityId(node.id)}
                aria-pressed={isSelected}
                className={`cursor-pointer border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#111111] bg-[#111111] text-[#EAE8E1]'
                    : isRelated
                      ? 'border-[#111111] bg-[#EAE8E1]/95 text-[#111111]'
                      : 'border-[#111111]/20 bg-[#EAE8E1]/80 text-[#111111] hover:border-[#111111]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span>{node.code}</span>
                  {isSelected ? (
                    <span className="bg-[#C4F82A] px-1.5 py-0.5 text-[10px] text-[#111111]">
                      ACTIVE
                    </span>
                  ) : isRelated ? (
                    <span className="border border-[#111111]/40 px-1.5 py-0.5 text-[10px]">
                      LINKED
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">{node.title}</h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isSelected ? 'text-[#EAE8E1]/80' : 'text-[#111111]/75'
                  }`}
                >
                  {node.summary}
                </p>
              </button>
            )
          })}
        </div>

        <aside
          aria-live="polite"
          className="flex flex-col justify-between border border-[#111111] bg-[#EAE8E1]/95 p-6 md:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#111111]/15 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#111111]/70 uppercase">
              <span>{activeNode.code} / Spatial Detail</span>
              <span>Particle Focus: {Math.round(activeNode.particleFocus * 100)}%</span>
            </div>

            <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#111111] uppercase">
              {activeNode.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]/85">{activeNode.summary}</p>

            <div className="mt-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#111111]/60 uppercase">
                Core Technologies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeNode.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[#111111] bg-[#C4F82A] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] uppercase"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#111111]/15 pt-4 font-mono text-[11px] text-[#111111]/70">
            Connected Nodes:{' '}
            {activeNode.relationIds
              .map((relId) => capabilities.nodes.find((n) => n.id === relId)?.code)
              .filter(Boolean)
              .join(' • ')}
          </div>
        </aside>
      </div>
    </section>
  )
}
