import { Link } from 'react-router'
import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'
import type { PlaygroundArtworkId } from '@/experience/sceneDirector'
import { useAppStore } from '@/state/useAppStore'

interface ArtworkExhibit {
  id: PlaygroundArtworkId
  code: string
  title: string
  medium: string
  note: string
}

const ARTWORKS: ArtworkExhibit[] = [
  {
    id: 'harmonic',
    code: 'ART-A',
    title: 'Harmonic Field',
    medium: 'GPU Particle Dynamics',
    note: 'Thousands of single-draw-call particles arranged in a double-helix wave field that ripples around pointer velocity.',
  },
  {
    id: 'optical',
    code: 'ART-B',
    title: 'Optical Matter',
    medium: 'Refractive Glass & Pointer Disturbance',
    note: 'Asymmetric sculptural loop rendered in high-IOR optical glass with localized surface waves and Fresnel fallback.',
  },
  {
    id: 'parametric',
    code: 'ART-C',
    title: 'Parametric Form',
    medium: 'Evolving Mathematical Topology',
    note: 'Continuous trefoil-inspired parametric surface sculpted in polished liquid titanium.',
  },
]

export function PlaygroundSection() {
  const playgroundArtwork = useAppStore((state) => state.playgroundArtwork)
  const setPlaygroundArtwork = useAppStore((state) => state.setPlaygroundArtwork)
  const { playground } = PORTFOLIO_CONTENT

  const activeArtwork = ARTWORKS.find((item) => item.id === playgroundArtwork) ?? ARTWORKS[0]!

  return (
    <section
      id="playground"
      data-section="playground"
      aria-labelledby="playground-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
        <div className="space-y-6 md:col-span-5" data-sculpture-ignore="true">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
              {playground.eyebrow}
            </p>
            <h2
              id="playground-heading"
              className="mt-3 text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#111111] uppercase"
            >
              Interactive Artworks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]/80">
              Three interactive 3D studies exploring particle dynamics, optical refraction, and
              evolving mathematical form. Move your pointer across the artwork stage to disturb the
              field.
            </p>
          </div>

          <div className="divide-y divide-[#111111]/15 border-y border-[#111111]/15">
            {ARTWORKS.map((artwork) => {
              const isSelected = artwork.id === activeArtwork.id
              return (
                <button
                  key={artwork.id}
                  type="button"
                  onClick={() => setPlaygroundArtwork(artwork.id)}
                  aria-pressed={isSelected}
                  className={`block w-full cursor-pointer py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#C4F82A] px-4 text-[#111111]'
                      : 'px-1 text-[#111111] hover:bg-[#111111]/5'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
                    <span>{artwork.code}</span>
                    <span>{artwork.medium}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight uppercase">
                    {artwork.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#111111]/80">{artwork.note}</p>
                </button>
              )
            })}
          </div>

          {import.meta.env.DEV ? (
            <Link
              to="/lab"
              className="inline-block font-mono text-[11px] tracking-wider text-[#111111]/70 uppercase underline hover:text-[#111111]"
            >
              Open Development Laboratory (/lab)
            </Link>
          ) : null}
        </div>

        <div
          data-sculpture-zone="true"
          className="order-first h-[34dvh] touch-pan-y border border-[#111111]/15 md:order-last md:col-span-7 md:h-[60dvh]"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
