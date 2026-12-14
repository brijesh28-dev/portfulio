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
        gsap.fromTo(
          '.id-kinetic-word',
          { yPercent: 65, opacity: 0.25 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'bottom 25%',
              toggleActions: 'play none none reverse',
            },
          },
        )

        gsap.fromTo(
          '.id-principle-row',
          { y: 18, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.id-principles-grid',
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          },
        )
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
      className="relative border-t border-[#111111]/15 py-24 md:py-36"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-8" data-sculpture-ignore="true">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {manifesto.eyebrow}
          </p>

          <h2
            id="identity-heading"
            aria-label={manifesto.headline}
            className="mt-5 text-[clamp(2.5rem,5.8vw,5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#111111] uppercase"
          >
            {headlineWords.map((word, index) => (
              <span key={`${word}-${index}`} className="mr-[0.26em] inline-block overflow-hidden">
                <span aria-hidden="true" className="id-kinetic-word inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <div
          data-sculpture-zone="true"
          className="hidden md:col-span-4 md:block md:h-[32dvh]"
          aria-hidden="true"
        />

        <div className="mt-4 grid grid-cols-1 gap-8 border-t border-[#111111]/20 pt-8 md:col-span-12 md:grid-cols-12">
          <p className="text-lg font-medium leading-snug text-[#111111] md:col-span-5">
            {manifesto.lead}
          </p>
          <div className="space-y-4 md:col-span-5 md:col-start-7">
            <p className="text-sm leading-relaxed text-[#111111]/85">{manifesto.body}</p>
            <p className="font-mono text-[11px] tracking-wider text-[#111111]/65 uppercase">
              {identity.name} — {identity.role}
            </p>
          </div>
        </div>

        <div className="id-principles-grid mt-8 divide-y divide-[#111111]/15 border-y border-[#111111]/15 md:col-span-12">
          {manifesto.principles.map((principle) => (
            <article
              key={principle.code}
              className="id-principle-row grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#111111]/60 uppercase md:col-span-2">
                {principle.code}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-[#111111] md:col-span-4">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#111111]/80 md:col-span-6">
                {principle.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
