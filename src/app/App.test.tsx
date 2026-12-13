import { render, screen } from '@testing-library/react'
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
      activeSection: 'foundation',
      scrollProgress: 0,
    })

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  it('renders accessible DOM heading and WebGL fallback when WebGL is unavailable', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /portfulio 3d architecture foundation/i }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('webgl-fallback')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(/webgl is unavailable/i)
    expect(screen.getByTestId('webgl-status')).toHaveTextContent('FALLBACK')
  })
})
