import { useEffect, useRef } from 'react'
import type { ProjectStudy } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export interface ExhibitionPlateProps {
  project: ProjectStudy
  isActive: boolean
}

/**
 * Lightweight 2D-canvas shader-inspired procedural artwork plate.
 * Avoids allocating extra WebGL contexts while delivering project-specific
 * color treatments and interactive wave transitions on hover/selection.
 */
export function ExhibitionPlate({ project, isActive }: ExhibitionPlateProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useAppStore((state) => state.reducedMotion)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let phase = 0

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      // Base architectural surface
      ctx.fillStyle = '#141416'
      ctx.fillRect(0, 0, w, h)

      // Project-specific procedural harmonic bands
      const lineCount = 18
      for (let i = 0; i < lineCount; i += 1) {
        const ratio = i / lineCount
        ctx.beginPath()
        for (let x = 0; x <= w; x += 12) {
          const nx = x / w
          const amp = (isActive ? 28 : 16) * (0.5 + ratio * 0.7)
          const freq = project.sculptureVariation === 'loop-b' ? 5.2 : 3.4
          const y =
            h * (0.2 + ratio * 0.62) +
            Math.sin(nx * Math.PI * freq + phase + i * 0.45) *
              amp *
              Math.cos(nx * 2.0 + phase * 0.4)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = i % 4 === 0 ? project.accentHex : 'rgba(234, 232, 225, 0.22)'
        ctx.lineWidth = i % 4 === 0 ? 2 : 1
        ctx.stroke()
      }

      if (!reducedMotion && isActive) {
        phase += 0.03
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw()
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [project, isActive, reducedMotion])

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#111111] bg-[#141416]">
      <canvas
        ref={canvasRef}
        width={640}
        height={400}
        aria-hidden="true"
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] tracking-[0.2em] text-[#EAE8E1] uppercase">
        <span className="border border-[#EAE8E1]/30 bg-[#111111]/80 px-2 py-0.5">
          {project.code} / {project.year}
        </span>
        <span className="bg-[#C4F82A] px-2 py-0.5 text-[#111111]">
          PLACEHOLDER ARTWORK — {project.code}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent p-4">
        <span className="font-mono text-xs tracking-wider text-[#EAE8E1] uppercase">
          {project.discipline}
        </span>
        <span className="font-mono text-[11px] text-[#C4F82A] uppercase">
          {project.sculptureVariation} • {project.materialMode}
        </span>
      </div>
    </div>
  )
}
