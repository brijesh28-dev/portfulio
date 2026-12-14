import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '@/app/App'
import { useAppStore } from '@/state/useAppStore'

describe('App DIGITAL MATTER shell', () => {
  beforeEach(() => {
    useAppStore.setState({
      qualityTier: 'high',
      reducedMotion: false,
      webglSupported: true,
      webglContextLost: false,
      webglRecoveryAttempts: 0,
      webglRecoveryExhausted: false,
      activeSection: 'arrival',
    })

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('renders DIGITAL MATTER heading immediately and shows WebGL 2 fallback', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /digital matter/i })).toBeInTheDocument()

    await waitFor(
      () => {
        expect(screen.getByTestId('webgl-fallback')).toBeInTheDocument()
        expect(screen.getByRole('status')).toHaveTextContent(/webgl 2 is unavailable/i)
      },
      { timeout: 6000 },
    )
  }, 10000)

  it('renders all six Living Matter portfolio sections with accessible headings', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /digital matter/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /form that responds to presence/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /spatial case studies/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /spatial engineering stack/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /interactive experiments/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /initiate a conversation/i })).toBeInTheDocument()
  })
})
