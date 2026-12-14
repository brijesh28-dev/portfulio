import { useEffect, useRef } from 'react'
import type { ProjectStudy } from '@/config/portfolioContent'
import { useAppStore } from '@/state/useAppStore'

export interface ExhibitionPlateProps {
  project: ProjectStudy
  isActive: boolean
}

function drawMonolith(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  phase: number,
  accent: string,
) {
  ctx.fillStyle = '#0d0d0f'
  ctx.fillRect(0, 0, w, h)

  // Architectural perspective grid
  ctx.strokeStyle = 'rgba(234, 232, 225, 0.12)'
  ctx.lineWidth = 1
  for (let i = 0; i <= 12; i += 1) {
    const x = (i / 12) * w
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(w * 0.5 + (x - w * 0.5) * 1.4, h)
    ctx.stroke()
  }

  // Three floating isometric monolith slabs
  for (let s = 0; s < 3; s += 1) {
    const offset = Math.sin(phase + s * 1.1) * 10
    const sx = w * (0.22 + s * 0.22)
    const sy = h * (0.22 + (s % 2) * 0.1) + offset
    const sw = w * 0.14
    const sh = h * 0.52

    ctx.fillStyle = s === 1 ? '#1e2024' : '#16171a'
    ctx.fillRect(sx, sy, sw, sh)
    ctx.strokeStyle = s === 1 ? accent : 'rgba(234, 232, 225, 0.45)'
    ctx.lineWidth = s === 1 ? 2 : 1
    ctx.strokeRect(sx, sy, sw, sh)
  }
}

function drawRefraction(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  phase: number,
  accent: string,
) {
  ctx.fillStyle = '#141518'
  ctx.fillRect(0, 0, w, h)

  const cx = w * 0.52 + Math.cos(phase * 0.6) * 18
  const cy = h * 0.5 + Math.sin(phase * 0.5) * 10

  // Concentric optical caustic rings with chromatic offset
  for (let r = 1; r <= 11; r += 1) {
    const radius = r * 18 + Math.sin(phase + r * 0.5) * 4
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, Math.PI * 2)
    ctx.strokeStyle =
      r % 3 === 0 ? accent : r % 2 === 0 ? 'rgba(150, 153, 159, 0.45)' : 'rgba(234, 232, 225, 0.25)'
    ctx.lineWidth = r % 3 === 0 ? 2.2 : 1.2
    ctx.stroke()
  }
}

function drawHarmonicLattice(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  phase: number,
  accent: string,
) {
  ctx.fillStyle = '#101114'
  ctx.fillRect(0, 0, w, h)

  const cols = 8
  const rows = 5
  const pts: Array<{ x: number; y: number }> = []

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = w * (0.12 + (c / (cols - 1)) * 0.76) + Math.cos(phase + r + c) * 8
      const y = h * (0.18 + (r / (rows - 1)) * 0.64) + Math.sin(phase + c * 0.8 + r) * 10
      pts.push({ x, y })
    }
  }

  ctx.strokeStyle = 'rgba(234, 232, 225, 0.22)'
  ctx.lineWidth = 1
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const idx = r * cols + c
      const p = pts[idx]!
      if (c < cols - 1) {
        const right = pts[idx + 1]!
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(right.x, right.y)
        ctx.stroke()
      }
      if (r < rows - 1) {
        const down = pts[idx + cols]!
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(down.x, down.y)
        ctx.stroke()
      }
    }
  }

  for (let i = 0; i < pts.length; i += 1) {
    const p = pts[i]!
    ctx.beginPath()
    ctx.arc(p.x, p.y, i % 5 === 0 ? 4.5 : 2.5, 0, Math.PI * 2)
    ctx.fillStyle = i % 5 === 0 ? accent : '#EAE8E1'
    ctx.fill()
  }
}

function drawTactileArchive(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  phase: number,
  accent: string,
) {
  ctx.fillStyle = '#151517'
  ctx.fillRect(0, 0, w, h)

  // Brutalist Swiss diagonal structural bands
  for (let i = -4; i < 12; i += 1) {
    const x = i * 68 + Math.sin(phase * 0.5) * 12
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x + 140, h)
    ctx.strokeStyle = i % 3 === 0 ? accent : 'rgba(234, 232, 225, 0.16)'
    ctx.lineWidth = i % 3 === 0 ? 3 : 1
    ctx.stroke()
  }

  // Central torsion ring
  ctx.beginPath()
  ctx.ellipse(w * 0.5, h * 0.5, w * 0.24, h * 0.28, phase * 0.2, 0, Math.PI * 2)
  ctx.strokeStyle = '#EAE8E1'
  ctx.lineWidth = 2.5
  ctx.stroke()
}

/**
 * Distinct per-project procedural 2D Canvas artwork plates.
 * Each case study renders its own geometric language without extra WebGL contexts.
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
      if (project.slug === 'kinetic-monolith') {
        drawMonolith(ctx, w, h, phase, project.accentHex)
      } else if (project.slug === 'refraction-atlas') {
        drawRefraction(ctx, w, h, phase, project.accentHex)
      } else if (project.slug === 'harmonic-lattice') {
        drawHarmonicLattice(ctx, w, h, phase, project.accentHex)
      } else {
        drawTactileArchive(ctx, w, h, phase, project.accentHex)
      }

      if (!reducedMotion && isActive) {
        phase += 0.024
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw()
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [project, isActive, reducedMotion])

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#EAE8E1]/25 bg-[#141416]">
      <canvas
        ref={canvasRef}
        width={640}
        height={400}
        aria-hidden="true"
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] tracking-[0.2em] text-[#EAE8E1] uppercase">
        <span className="border border-[#EAE8E1]/30 bg-[#111111]/85 px-2 py-0.5">
          {project.code} / {project.year}
        </span>
        <span className="bg-[#C4F82A] px-2 py-0.5 text-[#111111]">
          PLACEHOLDER ARTWORK — {project.code}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#111111]/95 via-[#111111]/45 to-transparent p-4">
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
