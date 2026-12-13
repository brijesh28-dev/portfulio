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
      className="mb-6 flex items-center gap-3 border border-[#111111] bg-[#EAE8E1]/95 px-4 py-3 font-mono text-xs text-[#111111]"
    >
      <AlertTriangle className="h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}
