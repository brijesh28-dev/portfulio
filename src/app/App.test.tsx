import { render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '@/app/App'
import { useAppStore } from '@/state/useAppStore'

describe('App foundation shell', () => {
  beforeEach(() => {
    useAppStore.setState({
      qualityTier: 'medium',
      reducedMotion: false,
      webglSupported: true,
      webglContextLost: false,
      webglRecoveryAttempts: 0,
      webglRecoveryExhausted: false,
      activeSection: 'foundation',
    })

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  it('renders accessible DOM heading immediately and shows WebGL 2 fallback', async () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /portfulio 3d architecture foundation/i }),
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByTestId('webgl-fallback')).toBeInTheDocument()
    })

    expect(screen.getByRole('status')).toHaveTextContent(/webgl 2 is unavailable/i)
    expect(screen.getByTestId('webgl-status')).toHaveTextContent('FALLBACK')
  })
})
