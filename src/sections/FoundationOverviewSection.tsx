import { Layers } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { defaultTransition } from '@/animation/motionPresets'
import { FallbackBanner } from '@/components/ui/FallbackBanner'
import { useAppStore } from '@/state/useAppStore'

export function FoundationOverviewSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const qualityTier = useAppStore((state) => state.qualityTier)
  const reducedMotion = useAppStore((state) => state.reducedMotion)
  const webglSupported = useAppStore((state) => state.webglSupported)

  return (
    <div className="space-y-24">
      <section ref={sectionRef} className="min-h-[65dvh] pt-8">
        <FallbackBanner />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={defaultTransition}
          className="max-w-2xl rounded-2xl border border-white/10 bg-neutral-950/75 p-8 backdrop-blur-md"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-950/40 px-3 py-1 font-mono text-xs text-sky-300">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Infrastructure Verified</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Portfulio 3D Architecture Foundation
          </h1>

          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            This scaffold validates strict TypeScript, decoupled WebGL rendering, single-engine
            Lenis + GSAP scroll synchronization, adaptive GPU quality scaling, and accessible
            fallbacks prior to creative implementation.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 font-mono text-xs sm:grid-cols-3">
            <div>
              <dt className="text-neutral-400">Quality Tier</dt>
              <dd data-testid="quality-tier" className="mt-1 text-neutral-100 uppercase">
                {qualityTier}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-400">WebGL Support</dt>
              <dd data-testid="webgl-status" className="mt-1 text-neutral-100">
                {webglSupported ? 'ACTIVE' : 'FALLBACK'}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-400">Reduced Motion</dt>
              <dd data-testid="reduced-motion-status" className="mt-1 text-neutral-100">
                {reducedMotion ? 'ENABLED' : 'STANDARD'}
              </dd>
            </div>
          </dl>
        </motion.div>
      </section>

      <section
        aria-label="Scroll Verification Anchor"
        className="min-h-[60dvh] rounded-2xl border border-white/10 bg-neutral-950/70 p-8 backdrop-blur-md"
      >
        <h2 className="text-xl font-medium text-white">Decoupled Scroll &amp; Layer Stack</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-300">
          Ordinary DOM sections flow naturally above the fixed 3D canvas layer without scroll
          locking or competing animation controllers.
        </p>
      </section>
    </div>
  )
}
