import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/animation/gsapRegistry'
import type { SectionId } from '@/config/portfolioContent'
import { CapabilitiesSection } from '@/sections/CapabilitiesSection'
import { ConnectionSection } from '@/sections/ConnectionSection'
import { DigitalMatterHeroSection } from '@/sections/DigitalMatterHeroSection'
import { ExhibitionSection } from '@/sections/ExhibitionSection'
import { IdentitySection } from '@/sections/IdentitySection'
import { PlaygroundSection } from '@/sections/PlaygroundSection'
import { useAppStore } from '@/state/useAppStore'

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const setActiveSection = useAppStore((state) => state.setActiveSection)

  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>('[data-section]')
      const triggers: ScrollTrigger[] = []

      for (const section of sections) {
        const id = section.dataset.section as SectionId | undefined
        if (!id) continue

        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: 'top 45%',
            end: 'bottom 45%',
            onEnter: () => setActiveSection(id),
            onEnterBack: () => setActiveSection(id),
          }),
        )
      }

      return () => {
        for (const trigger of triggers) {
          trigger.kill()
        }
      }
    },
    { scope: containerRef },
  )

  return (
    <div ref={containerRef}>
      <DigitalMatterHeroSection />
      <IdentitySection />
      <ExhibitionSection />
      <CapabilitiesSection />
      <PlaygroundSection />
      <ConnectionSection />
    </div>
  )
}
