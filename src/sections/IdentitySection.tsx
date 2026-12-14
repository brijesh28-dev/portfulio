import { useRef } from 'react'
import { gsap, useGSAP } from '@/animation/gsapRegistry'
import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const { manifesto, identity } = PORTFOLIO_CONTENT
  const headlineWords = manifesto.headline.split(' ')

  useGSAP(
    () => {
      if (reducedMotion) {
        return
      }

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.id-kinetic-word', {
          yPercent: 100,
          opacity: 0,
          duration: 0.75,
          stagger: 0.055,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        })

        gsap.from('.id-principle-row', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.id-principles-grid',
            start: 'top 82%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      ref={sectionRef}
      id="identity"
      data-section="identity"
      aria-labelledby="identity-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4" data-sculpture-zone="true">
          <div className="h-[22dvh] md:h-[42dvh]" aria-hidden="true" />
        </div>

        <div className="md:col-span-8" data-sculpture-ignore="true">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {manifesto.eyebrow}
          </p>

          <h2
            id="identity-heading"
            aria-label={manifesto.headline}
            className="mt-4 text-[clamp(2.25rem,5.2vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#111111] uppercase"
          >
            {headlineWords.map((word, index) => (
              <span key={`${word}-${index}`} className="mr-[0.26em] inline-block overflow-hidden">
                <span aria-hidden="true" className="id-kinetic-word inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#111111]/20 pt-6 md:grid-cols-12">
            <p className="text-base font-medium leading-snug text-[#111111] md:col-span-6">
              {manifesto.lead}
            </p>
            <div className="space-y-4 md:col-span-6">
              <p className="text-sm leading-relaxed text-[#111111]/80">{manifesto.body}</p>
              <p className="font-mono text-[11px] tracking-wider text-[#111111]/65 uppercase">
                {identity.name} — {identity.role}
              </p>
            </div>
          </div>

          <div className="id-principles-grid mt-12 divide-y divide-[#111111]/15 border-y border-[#111111]/15">
            {manifesto.principles.map((principle) => (
              <article
                key={principle.code}
                className="id-principle-row grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#111111]/60 uppercase md:col-span-2">
                  {principle.code}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-[#111111] md:col-span-4">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#111111]/80 md:col-span-6">
                  {principle.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
