import { ArrowDownRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/animation/gsapRegistry'
import { defaultTransition } from '@/animation/motionPresets'
import { FallbackBanner } from '@/components/ui/FallbackBanner'
import { useAppStore } from '@/state/useAppStore'

export function DigitalMatterHeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const qualityTier = useAppStore((state) => state.qualityTier)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const webglSupported = useAppStore((state) => state.webglSupported)

  useGSAP(
    () => {
      if (reducedMotion) {
        return
      }

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.dm-scroll-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.8,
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
    { scope: containerRef, dependencies: [reducedMotion] },
  )

  return (
    <div ref={containerRef} className="relative">
      {/* 01 / ARRIVAL — Asymmetrical Editorial Hero */}
      <section className="grid min-h-[calc(100dvh-4rem)] grid-cols-1 items-end pb-14 pt-10 md:grid-cols-12 md:items-center md:py-16">
        <div
          data-sculpture-ignore="true"
          className="bg-[#EAE8E1]/80 p-3 backdrop-blur-[2px] md:col-span-7 md:bg-transparent md:p-0 md:backdrop-blur-none"
        >
          <FallbackBanner />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={defaultTransition}
          >
            <div className="mb-6 inline-flex items-center gap-2.5 border border-[#111111]/20 bg-[#EAE8E1]/85 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-[#111111] uppercase">
              <span className="inline-block h-2 w-2 bg-[#C4F82A] ring-1 ring-[#111111]" />
              <span>01 / Experience Engine Prototype</span>
            </div>

            <h1
              aria-label="DIGITAL MATTER"
              className="text-[clamp(3.25rem,9vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-[#111111] uppercase"
            >
              DIGITAL
              <br />
              MATTER
            </h1>

            <div className="mt-8 grid max-w-xl grid-cols-1 gap-6 border-t border-[#111111]/20 pt-6 sm:grid-cols-12">
              <p className="text-sm leading-relaxed text-[#111111]/85 sm:col-span-8">
                An interactive exploration of procedural geometry, coherent GLSL surface
                deformation, and physically plausible light across a persistent WebGL 2 canvas.
              </p>

              <div className="flex flex-col justify-between font-mono text-[11px] tracking-wider text-[#111111]/70 uppercase sm:col-span-4 sm:items-end">
                <span data-testid="webgl-status">
                  {webglSupported ? `TIER / ${qualityTier}` : 'FALLBACK'}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-[#111111]">
                  Scroll <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Open negative space & dedicated interaction zone for Living Matter sculpture */}
        <div
          data-sculpture-zone="true"
          className="hidden h-[70dvh] md:col-span-5 md:block"
          aria-hidden="true"
        />
      </section>

      {/* 02 / SCROLL CHOREOGRAPHY ANCHOR */}
      <section
        aria-label="Scroll Choreography Overview"
        className="dm-scroll-section grid min-h-[75dvh] grid-cols-1 items-center border-t border-[#111111]/15 py-20 md:grid-cols-12"
      >
        <div className="dm-scroll-reveal md:col-span-6 md:col-start-2">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            02 / Continuous Space
          </p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#111111]">
            One persistent canvas, reactive to pointer, touch, and scroll.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#111111]/80">
            Pointer proximity injects localized surface ripples while camera framing arcs smoothly
            along authoritative scroll metrics without blocking native page flow.
          </p>
        </div>
      </section>
    </div>
  )
}
