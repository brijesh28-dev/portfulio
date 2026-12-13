import { AlertTriangle } from 'lucide-react'
import { useAppStore } from '@/state/useAppStore'

export function FallbackBanner() {
  const webglSupported = useAppStore((state) => state.webglSupported)
  const webglContextLost = useAppStore((state) => state.webglContextLost)
  const webglRecoveryExhausted = useAppStore((state) => state.webglRecoveryExhausted)

  if (webglSupported && !webglContextLost && !webglRecoveryExhausted) {
    return null
  }

  let message = 'WebGL 2 is unavailable in this environment. Displaying accessible fallback mode.'
  if (webglRecoveryExhausted) {
    message = 'WebGL recovery attempts exhausted. Displaying accessible fallback mode.'
  } else if (webglContextLost) {
    message = 'WebGL rendering context was interrupted. Attempting recovery.'
  }

  return (
    <div
      role="status"
      className="mb-6 flex items-center gap-3 rounded-lg border border-amber-400/30 bg-amber-950/40 px-4 py-3 text-sm text-amber-100"
    >
      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}
