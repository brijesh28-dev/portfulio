import { afterEach, describe, expect, it, vi } from 'vitest'
import { checkWebGLSupport } from '@/experience/hooks/useWebGLSupport'

describe('checkWebGLSupport (BUG-003)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns true and releases probe context when WebGL 2 is available', () => {
    const loseContext = vi.fn()
    const mockContext = {
      getExtension: vi.fn((name: string) =>
        name === 'WEBGL_lose_context' ? { loseContext } : null,
      ),
    }

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(((contextId: string) => {
      if (contextId === 'webgl2') {
        return mockContext as unknown as WebGL2RenderingContext
      }
      return null
    }) as typeof HTMLCanvasElement.prototype.getContext)

    expect(checkWebGLSupport()).toBe(true)
    expect(mockContext.getExtension).toHaveBeenCalledWith('WEBGL_lose_context')
    expect(loseContext).toHaveBeenCalledTimes(1)
  })

  it('returns false when only WebGL 1 is available', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(((contextId: string) => {
      if (contextId === 'webgl' || contextId === 'experimental-webgl') {
        return {} as WebGLRenderingContext
      }
      return null
    }) as typeof HTMLCanvasElement.prototype.getContext)

    expect(checkWebGLSupport()).toBe(false)
  })
})
