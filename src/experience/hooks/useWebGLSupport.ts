import { useState } from 'react'

export function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })
    if (!gl) {
      return false
    }

    const loseContextExt = gl.getExtension('WEBGL_lose_context')
    loseContextExt?.loseContext()
    return true
  } catch {
    return false
  }
}

export function useWebGLSupport(): boolean {
  const [supported] = useState<boolean>(() => checkWebGLSupport())
  return supported
}
