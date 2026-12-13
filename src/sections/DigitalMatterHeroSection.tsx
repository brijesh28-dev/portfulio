import { ArrowDownRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/animation/gsapRegistry'
import { defaultTransition } from '@/animation/motionPresets'
import { FallbackBanner } from '@/components/ui/FallbackBanner'
import { PORTFOLIO_IDENTITY } from '@/config/portfolioIdentity'
import { useAppStore } from '@/state/useAppStore'

export function DigitalMatterHeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const heroLayout = useAppStore((state) => state.experience.heroLayout)
  const reducedMotion = useAppStore((state) => state.reducedMotion)

  useGSAP(
    () => {
      if (reducedMotion) {
        return
      }

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.dm-hero-parallax', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: '.dm-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })

        gsap.from('.dm-scroll-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.dm-scroll-section',
            start: 'top 78%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: containerRef, dependencies: [reducedMotion, heroLayout] },
  )

  return (
    <div ref={containerRef} className="relative">
      {heroLayout === 'layout-a' ? (
        /* LAYOUT A — EDITORIAL EXHIBITION */
        <section className="dm-hero-stage grid min-h-[calc(100dvh-4rem)] grid-cols-1 grid-rows-[auto_1fr] gap-6 py-8 md:grid-cols-12 md:grid-rows-1 md:items-center md:py-14">
          <div className="md:hidden" aria-hidden="true">
            <div className="h-[38dvh]" data-sculpture-zone="true" />
          </div>

          <div
            data-sculpture-ignore="true"
            className="dm-hero-parallax flex flex-col justify-between md:col-span-6 md:self-stretch md:py-6"
          >
            <div>
              <FallbackBanner />
              <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-[#111111]/75 uppercase">
                <span className="inline-block h-2 w-2 bg-[#C4F82A] ring-1 ring-[#111111]" />
                <span>{PORTFOLIO_IDENTITY.availability}</span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={defaultTransition}
                aria-label={PORTFOLIO_IDENTITY.exhibitionTitle}
                className="text-[clamp(3.25rem,8.4vw,7.25rem)] font-bold leading-[0.88] tracking-[-0.045em] text-[#111111] uppercase"
              >
                DIGITAL
                <br />
                MATTER
              </motion.h1>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-1 gap-6 border-t border-[#111111]/20 pt-5 sm:grid-cols-12">
              <p className="text-sm leading-relaxed text-[#111111]/85 sm:col-span-8">
                {PORTFOLIO_IDENTITY.introduction}
              </p>
              <div className="flex items-end justify-between font-mono text-[11px] tracking-wider text-[#111111] uppercase sm:col-span-4 sm:flex-col sm:items-end">
                <span>{PORTFOLIO_IDENTITY.name}</span>
                <span className="inline-flex items-center gap-1">
                  Explore <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          <div
            data-sculpture-zone="true"
            className="hidden h-[74dvh] md:col-span-6 md:block"
            aria-hidden="true"
          />
        </section>
      ) : heroLayout === 'layout-b' ? (
        /* LAYOUT B — IMMERSIVE CANVAS (Dominant central sculpture + corner editorial framing) */
        <section className="dm-hero-stage relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between py-8 md:py-10">
          <div
            className="flex flex-wrap items-start justify-between gap-4"
            data-sculpture-ignore="true"
          >
            <div className="max-w-xs">
              <FallbackBanner />
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/70 uppercase">
                {PORTFOLIO_IDENTITY.role}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#111111] uppercase">
              <span className="inline-block h-2 w-2 bg-[#C4F82A] ring-1 ring-[#111111]" />
              <span>{PORTFOLIO_IDENTITY.availability}</span>
            </div>
          </div>

          <div
            data-sculpture-zone="true"
            className="h-[42dvh] w-full md:h-[54dvh]"
            aria-hidden="true"
          />

          <div
            data-sculpture-ignore="true"
            className="dm-hero-parallax grid grid-cols-1 items-end gap-6 border-t border-[#111111]/20 pt-5 md:grid-cols-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={defaultTransition}
              aria-label={PORTFOLIO_IDENTITY.exhibitionTitle}
              className="text-[clamp(2.75rem,7.2vw,6.25rem)] font-bold leading-[0.9] tracking-[-0.04em] text-[#111111] uppercase md:col-span-7"
            >
              DIGITAL MATTER
            </motion.h1>

            <div className="flex items-end justify-between gap-6 md:col-span-5">
              <p className="max-w-xs text-sm leading-relaxed text-[#111111]/85">
                {PORTFOLIO_IDENTITY.introduction}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tracking-wider text-[#111111] uppercase">
                Scroll <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </section>
      ) : (
        /* LAYOUT C — SPATIAL TYPOGRAPHY (Monumental backdrop typography layered behind z-10 sculpture) */
        <section className="dm-hero-stage relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between py-8 md:py-12">
          <div data-sculpture-ignore="true" className="relative z-20">
            <FallbackBanner />
          </div>

          {/* Monumental background display typography at z-0 behind the z-10 transparent WebGL canvas */}
          <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden px-4">
            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={defaultTransition}
              aria-label={PORTFOLIO_IDENTITY.exhibitionTitle}
              className="text-center text-[clamp(3.5rem,14vw,12.5rem)] font-bold leading-[0.84] tracking-[-0.055em] text-[#111111] uppercase select-none"
            >
              DIGITAL
              <br />
              MATTER
            </motion.h1>
          </div>

          <div
            data-sculpture-zone="true"
            className="h-[54dvh] w-full md:h-[62dvh]"
            aria-hidden="true"
          />

          <div
            data-sculpture-ignore="true"
            className="dm-hero-parallax relative z-20 grid grid-cols-1 items-end gap-4 border-t border-[#111111]/20 pt-5 md:grid-cols-12"
          >
            <p className="text-sm leading-relaxed text-[#111111]/85 md:col-span-5">
              {PORTFOLIO_IDENTITY.introduction}
            </p>
            <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#111111] uppercase md:col-span-7 md:justify-end md:gap-8">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2 w-2 bg-[#C4F82A] ring-1 ring-[#111111]" />
                {PORTFOLIO_IDENTITY.availability}
              </span>
              <span className="inline-flex items-center gap-1">
                Scroll <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </section>
      )}

      {/* 02 / TRANSITION ANCHOR INTO NEXT SECTION */}
      <section
        aria-label="Practice Overview"
        className="dm-scroll-section grid min-h-[70dvh] grid-cols-1 items-center border-t border-[#111111]/15 py-20 md:grid-cols-12"
      >
        <div className="dm-scroll-reveal md:col-span-6 md:col-start-2" data-sculpture-ignore="true">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            Selected Practice
          </p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#111111]">
            Sculptural digital systems built for clarity, tactility, and permanence.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#111111]/80">
            {PORTFOLIO_IDENTITY.name} — {PORTFOLIO_IDENTITY.role}.
          </p>
        </div>
      </section>
    </div>
  )
}
