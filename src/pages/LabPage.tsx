import { useEffect, useState } from 'react'
import {
  type CameraFraming,
  type EnvironmentPreset,
  HERO_LAYOUT_META,
  type HeroLayout,
  MATERIAL_META,
  type MaterialMode,
  type SculptureVariation,
  VARIATION_META,
} from '@/experience/config/sceneConfig'
import type { QualityTier } from '@/experience/utils/deviceTier'
import { telemetrySnapshot, type TelemetrySnapshot } from '@/experience/utils/telemetry'
import { useAppStore } from '@/state/useAppStore'

const VARIATIONS: SculptureVariation[] = ['loop-a', 'loop-b', 'loop-c']
const MATERIALS: MaterialMode[] = ['hybrid', 'glass', 'metal']
const LAYOUTS: HeroLayout[] = ['layout-a', 'layout-b', 'layout-c']
const FRAMINGS: CameraFraming[] = ['hero', 'closeup', 'side', 'top']
const ENVIRONMENTS: EnvironmentPreset[] = ['editorial', 'studio', 'high-contrast']
const TIERS: Array<QualityTier | 'auto'> = ['auto', 'ultra', 'high', 'medium', 'low']
const DPR_OPTIONS: Array<number | 'auto'> = ['auto', 1, 1.25, 1.5, 2]

export function LabPage() {
  const experience = useAppStore((state) => state.experience)
  const setExperienceConfig = useAppStore((state) => state.setExperienceConfig)
  const resetExperienceConfig = useAppStore((state) => state.resetExperienceConfig)
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>(() => ({ ...telemetrySnapshot }))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTelemetry({ ...telemetrySnapshot })
    }, 250)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      aria-label="Development Experience Laboratory"
      className="pointer-events-none grid min-h-[calc(100dvh-4rem)] grid-cols-1 items-start gap-6 py-8 md:grid-cols-12"
    >
      <div
        data-sculpture-ignore="true"
        className="pointer-events-auto border border-[#111111] bg-[#EAE8E1]/94 p-5 md:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-[#111111]/15 pb-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#111111]/60 uppercase">
              DEV-ONLY / EXPERIENCE LAB
            </p>
            <h1 className="mt-1 text-xl font-bold tracking-tight text-[#111111]">
              Signature Loop &amp; Hero Matrix
            </h1>
          </div>
          <button
            type="button"
            onClick={resetExperienceConfig}
            className="border border-[#111111] px-2.5 py-1 font-mono text-[11px] uppercase hover:bg-[#C4F82A]"
          >
            Reset
          </button>
        </div>

        {/* Live Telemetry */}
        <dl
          data-testid="lab-telemetry"
          className="mt-4 grid grid-cols-3 gap-2 border border-[#111111]/20 bg-[#111111] p-3 font-mono text-[11px] text-[#EAE8E1]"
        >
          <div>
            <dt className="text-[#96999F]">FPS / P50 / P95</dt>
            <dd className="mt-0.5 text-[#C4F82A]">
              {telemetry.fps} / {telemetry.p50FrameTimeMs} / {telemetry.p95FrameTimeMs}ms
            </dd>
          </div>
          <div>
            <dt className="text-[#96999F]">CALLS / TRIS</dt>
            <dd className="mt-0.5">
              {telemetry.drawCalls} / {telemetry.triangles}
            </dd>
          </div>
          <div>
            <dt className="text-[#96999F]">TIER / DPR / MEM</dt>
            <dd className="mt-0.5 uppercase">
              {telemetry.tier} / {telemetry.dpr}
              {telemetry.jsHeapUsedMB !== null ? ` / ${telemetry.jsHeapUsedMB}M` : ''}
            </dd>
          </div>
        </dl>

        {/* Loop Geometry Variations */}
        <div className="mt-4">
          <p className="font-mono text-[11px] font-medium tracking-wider text-[#111111] uppercase">
            Refined Loop Variation
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {VARIATIONS.map((v) => {
              const active = experience.variation === v
              return (
                <button
                  key={v}
                  type="button"
                  data-testid={`lab-var-${v}`}
                  onClick={() => setExperienceConfig({ variation: v })}
                  className={`border px-2 py-2 text-left font-mono text-[11px] uppercase transition-colors ${
                    active
                      ? 'border-[#111111] bg-[#C4F82A] font-medium text-[#111111]'
                      : 'border-[#111111]/25 bg-white/60 text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div>{VARIATION_META[v].code}</div>
                  <div className="mt-0.5 truncate text-[10px] opacity-80">
                    {VARIATION_META[v].label}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Material Modes */}
        <div className="mt-4">
          <p className="font-mono text-[11px] font-medium tracking-wider text-[#111111] uppercase">
            Material Mode
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {MATERIALS.map((m) => {
              const active = experience.materialMode === m
              return (
                <button
                  key={m}
                  type="button"
                  data-testid={`lab-mat-${m}`}
                  onClick={() => setExperienceConfig({ materialMode: m })}
                  className={`border px-2 py-2 text-left font-mono text-[11px] uppercase transition-colors ${
                    active
                      ? 'border-[#111111] bg-[#111111] font-medium text-[#C4F82A]'
                      : 'border-[#111111]/25 bg-white/60 text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div>{MATERIAL_META[m].code}</div>
                  <div className="mt-0.5 truncate text-[10px] opacity-80">
                    {MATERIAL_META[m].label}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Hero Composition Layouts */}
        <div className="mt-4">
          <p className="font-mono text-[11px] font-medium tracking-wider text-[#111111] uppercase">
            Hero Composition (Preview on /)
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {LAYOUTS.map((l) => {
              const active = experience.heroLayout === l
              return (
                <button
                  key={l}
                  type="button"
                  data-testid={`lab-layout-${l}`}
                  onClick={() => setExperienceConfig({ heroLayout: l })}
                  className={`border px-2 py-2 text-left font-mono text-[11px] uppercase transition-colors ${
                    active
                      ? 'border-[#111111] bg-[#C4F82A] font-medium text-[#111111]'
                      : 'border-[#111111]/25 bg-white/60 text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div>{HERO_LAYOUT_META[l].code}</div>
                  <div className="mt-0.5 truncate text-[10px] opacity-80">
                    {HERO_LAYOUT_META[l].label}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-4 space-y-2.5 font-mono text-[11px]">
          <label className="block">
            <div className="flex justify-between">
              <span>DEFORMATION STRENGTH</span>
              <span>{experience.deformationStrength.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={0.4}
              step={0.01}
              value={experience.deformationStrength}
              onChange={(e) => setExperienceConfig({ deformationStrength: Number(e.target.value) })}
              className="mt-1 w-full accent-[#111111]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between">
              <span>ANIMATION SPEED</span>
              <span>{experience.animationSpeed.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1.5}
              step={0.05}
              value={experience.animationSpeed}
              onChange={(e) => setExperienceConfig({ animationSpeed: Number(e.target.value) })}
              className="mt-1 w-full accent-[#111111]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between">
              <span>POINTER INFLUENCE</span>
              <span>{experience.pointerInfluence.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={experience.pointerInfluence}
              onChange={(e) => setExperienceConfig({ pointerInfluence: Number(e.target.value) })}
              className="mt-1 w-full accent-[#111111]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between">
              <span>ENVIRONMENT INTENSITY</span>
              <span>{experience.environmentIntensity.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.4}
              max={2.2}
              step={0.05}
              value={experience.environmentIntensity}
              onChange={(e) =>
                setExperienceConfig({ environmentIntensity: Number(e.target.value) })
              }
              className="mt-1 w-full accent-[#111111]"
            />
          </label>
        </div>

        {/* Selectors */}
        <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[11px]">
          <label className="block">
            <span className="uppercase">Camera Framing</span>
            <select
              value={experience.cameraFraming}
              onChange={(e) =>
                setExperienceConfig({ cameraFraming: e.target.value as CameraFraming })
              }
              className="mt-1 w-full border border-[#111111]/40 bg-white px-2 py-1.5 text-[#111111]"
            >
              {FRAMINGS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="uppercase">Environment</span>
            <select
              value={experience.environmentPreset}
              onChange={(e) =>
                setExperienceConfig({ environmentPreset: e.target.value as EnvironmentPreset })
              }
              className="mt-1 w-full border border-[#111111]/40 bg-white px-2 py-1.5 text-[#111111]"
            >
              {ENVIRONMENTS.map((env) => (
                <option key={env} value={env}>
                  {env}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="uppercase">Quality Tier</span>
            <select
              value={experience.qualityOverride}
              onChange={(e) =>
                setExperienceConfig({
                  qualityOverride: e.target.value as QualityTier | 'auto',
                })
              }
              className="mt-1 w-full border border-[#111111]/40 bg-white px-2 py-1.5 text-[#111111]"
            >
              {TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="uppercase">DPR Override</span>
            <select
              value={String(experience.dprOverride)}
              onChange={(e) =>
                setExperienceConfig({
                  dprOverride: e.target.value === 'auto' ? 'auto' : Number(e.target.value),
                })
              }
              className="mt-1 w-full border border-[#111111]/40 bg-white px-2 py-1.5 text-[#111111]"
            >
              {DPR_OPTIONS.map((d) => (
                <option key={String(d)} value={String(d)}>
                  {String(d)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div
        data-sculpture-zone="true"
        aria-hidden="true"
        className="pointer-events-auto hidden h-[82dvh] md:col-span-7 md:block"
      />
    </section>
  )
}
