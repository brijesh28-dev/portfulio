import { render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '@/app/App'
import { useAppStore } from '@/state/useAppStore'

describe('App DIGITAL MATTER shell', () => {
  beforeEach(() => {
    useAppStore.setState({
      qualityTier: 'medium',
      reducedMotion: false,
      webglSupported: true,
      webglContextLost: false,
      webglRecoveryAttempts: 0,
      webglRecoveryExhausted: false,
      activeSection: 'arrival',
    })

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  it('renders DIGITAL MATTER heading immediately and shows WebGL 2 fallback', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /digital matter/i })).toBeInTheDocument()

    await waitFor(
      () => {
        expect(screen.getByTestId('webgl-fallback')).toBeInTheDocument()
        expect(screen.getByRole('status')).toHaveTextContent(/webgl 2 is unavailable/i)
        expect(screen.getByTestId('webgl-status')).toHaveTextContent('FALLBACK')
      },
      { timeout: 5000 },
    )
  })
})
