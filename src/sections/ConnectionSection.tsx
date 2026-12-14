import { ArrowUp, Check, Copy, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { PORTFOLIO_CONTENT } from '@/config/portfolioContent'

export function ConnectionSection() {
  const { connection, identity } = PORTFOLIO_CONTENT
  const [copied, setCopied] = useState(false)
  const [nameInput, setNameInput] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [messageInput, setMessageInput] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(connection.emailPlaceholder)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(true)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!nameInput.trim() || !emailInput.trim() || !messageInput.trim()) {
      return
    }
    setSubmitted(true)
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
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="space-y-6 md:col-span-6" data-sculpture-ignore="true">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#111111] uppercase">
            <span className="inline-block h-2 w-2 bg-[#C4F82A] ring-1 ring-[#111111]" />
            <span>{identity.availability}</span>
          </div>

          <p className="font-mono text-[11px] tracking-[0.2em] text-[#111111]/65 uppercase">
            {connection.eyebrow}
          </p>

          <h2
            id="connection-heading"
            className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[#111111] uppercase"
          >
            {connection.headline}
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-[#111111]/80">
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
            {connection.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="border border-[#111111]/25 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#111111] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#EAE8E1]"
              >
                {social.label} ({social.handle})
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-6" data-sculpture-ignore="true">
          <div className="border border-[#111111] bg-[#EAE8E1]/95 p-6 md:p-8">
            {submitted ? (
              <div role="status" className="space-y-4 py-8">
                <span className="inline-block bg-[#C4F82A] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] uppercase">
                  Preview Recorded (Placeholder)
                </span>
                <h3 className="text-xl font-bold text-[#111111] uppercase">
                  Thank you, {nameInput}
                </h3>
                <p className="text-sm leading-relaxed text-[#111111]/80">
                  This static portfolio preview does not transmit emails to a backend yet. Connect
                  your preferred form endpoint or mailto handler before production launch.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setNameInput('')
                    setEmailInput('')
                    setMessageInput('')
                  }}
                  className="cursor-pointer border border-[#111111] px-3 py-1.5 font-mono text-[11px] uppercase hover:bg-[#111111] hover:text-[#EAE8E1]"
                >
                  Compose Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="font-mono text-[11px] tracking-[0.18em] text-[#111111]/65 uppercase">
                  Direct Inquiry (Static Placeholder)
                </div>

                <label className="block">
                  <span className="font-mono text-[11px] text-[#111111] uppercase">Name</span>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(event) => setNameInput(event.target.value)}
                    placeholder="Your Name"
                    className="mt-1.5 w-full border border-[#111111]/30 bg-white/70 px-3 py-2 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[11px] text-[#111111] uppercase">Email</span>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(event) => setEmailInput(event.target.value)}
                    placeholder="you@domain.example"
                    className="mt-1.5 w-full border border-[#111111]/30 bg-white/70 px-3 py-2 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[11px] text-[#111111] uppercase">Brief</span>
                  <textarea
                    rows={3}
                    required
                    value={messageInput}
                    onChange={(event) => setMessageInput(event.target.value)}
                    placeholder="Project scope, timeline, or creative collaboration..."
                    className="mt-1.5 w-full border border-[#111111]/30 bg-white/70 px-3 py-2 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#111111] bg-[#111111] px-4 py-2.5 font-mono text-xs tracking-wider text-[#EAE8E1] uppercase transition-colors hover:bg-[#C4F82A] hover:text-[#111111]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview Send</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBackToTop}
                    className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] tracking-wider text-[#111111]/75 uppercase hover:text-[#111111]"
                  >
                    <span>Return to Arrival</span>
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <p className="mt-12 border-t border-[#111111]/12 pt-5 font-mono text-[11px] tracking-wider text-[#111111]/60 uppercase">
        {connection.closingNote}
      </p>
    </section>
  )
}
