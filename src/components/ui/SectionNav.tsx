import { SECTION_ORDER, type SectionId } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export function SectionNav() {
  const activeSection = useAppStore((state) => state.activeSection)
  const setActiveSection = useAppStore((state) => state.setActiveSection)

  const handleNavigate = (id: SectionId) => {
    setActiveSection(id)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      aria-label="Section index"
      className="hidden items-center gap-1 font-mono text-[11px] tracking-wider uppercase lg:flex"
    >
      {SECTION_ORDER.map((item) => {
        const isActive = activeSection === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNavigate(item.id)}
            aria-current={isActive ? 'location' : undefined}
            className={`cursor-pointer border px-2 py-1 transition-colors ${
              isActive
                ? 'border-[#111111] bg-[#C4F82A] text-[#111111]'
                : 'border-transparent text-[#111111]/65 hover:border-[#111111]/25 hover:text-[#111111]'
            }`}
          >
            <span className="mr-1 text-[10px] opacity-70">{item.index}</span>
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
