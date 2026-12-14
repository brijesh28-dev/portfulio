import { ArrowUp, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'

export function ConnectionSection() {
  const { connection, identity } = PORTFOLIO_CONTENT
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(connection.emailPlaceholder)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(true)
    }
  }

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      id="connection"
      data-section="connection"
      aria-labelledby="connection-heading"
      className="relative border-t border-[#111111]/15 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
        <div className="space-y-6 md:col-span-7" data-sculpture-ignore="true">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#111111] uppercase">
            <span className="inline-block h-2 w-2 bg-[#C4F82A] ring-1 ring-[#111111]" />
            <span>{identity.availability}</span>
          </div>

          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {connection.eyebrow}
          </p>

          <h2
            id="connection-heading"
            className="text-[clamp(2.25rem,5.4vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[#111111] uppercase"
          >
            {connection.headline}
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-[#111111]/80">
            {connection.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#111111] bg-[#C4F82A] px-4 py-2.5 font-mono text-xs font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied Placeholder Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{connection.emailPlaceholder}</span>
                </>
              )}
            </button>

            <span className="font-mono text-[11px] tracking-wider text-[#111111]/65 uppercase">
              {connection.locationPlaceholder}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-[#111111]/15 pt-5">
            {connection.socials.map((social) =>
              social.isPlaceholder || !social.href ? (
                <span
                  key={social.label}
                  aria-disabled="true"
                  title="Placeholder channel — awaiting owner link"
                  className="cursor-not-allowed border border-[#111111]/20 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#111111]/50 uppercase"
                >
                  {social.label} ({social.handle})
                </span>
              ) : (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#111111]/25 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#111111] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#EAE8E1]"
                >
                  {social.label} ({social.handle})
                </a>
              ),
            )}
            <span
              aria-disabled="true"
              className="cursor-not-allowed border border-[#111111]/20 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#111111]/50 uppercase"
            >
              {connection.resumeLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#111111] px-3.5 py-2 font-mono text-[11px] tracking-wider text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#EAE8E1]"
          >
            <span>Return to Arrival</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          data-sculpture-zone="true"
          className="order-first h-[30dvh] touch-pan-y md:order-last md:col-span-5 md:h-[48dvh]"
          aria-hidden="true"
        />
      </div>

      <p className="mt-12 border-t border-[#111111]/12 pt-5 font-mono text-[11px] tracking-wider text-[#111111]/60 uppercase">
        {connection.closingNote}
      </p>
    </section>
  )
}
