import { Environment, Lightformer } from '@react-three/drei'
import { resolveDirective } from '@/experience/sceneDirector'
import { useAppStore } from '@/state/useAppStore'

export function LightingRig() {
  const preset = useAppStore((state) => state.experience.environmentPreset)
  const intensity = useAppStore((state) => state.experience.environmentIntensity)
  const activeSection = useAppStore((state) => state.activeSection)
  const playgroundArtwork = useAppStore((state) => state.playgroundArtwork)
  const activeCapabilityId = useAppStore((state) => state.activeCapabilityId)

  const directive = resolveDirective(activeSection, playgroundArtwork, activeCapabilityId)
  const keyIntensity =
    (preset === 'high-contrast' ? 2.2 : preset === 'studio' ? 1.85 : 1.6) *
    (directive.keyLightIntensity / 2.2)
  const fillIntensity = (preset === 'high-contrast' ? 0.55 : 0.95) * directive.fillLightIntensity

  return (
    <>
      <ambientLight intensity={0.42 * intensity} color="#eae8e1" />
      <directionalLight position={[5, 6, 5]} intensity={keyIntensity * intensity} color="#ffffff" />
      <directionalLight
        position={[-5, 1, 4]}
        intensity={fillIntensity * intensity}
        color="#dbe0e8"
      />
      <directionalLight position={[0, -4, 3]} intensity={0.55 * intensity} color="#eae8e1" />
      <directionalLight
        position={[-2, 4, -5]}
        intensity={(preset === 'editorial' ? 0.25 : 0.12) * intensity}
        color="#c4f82a"
      />

      <Environment resolution={128} frames={1} environmentIntensity={intensity}>
        {/* Broad overhead studio softbox strip */}
        <Lightformer
          form="rect"
          intensity={preset === 'high-contrast' ? 3.8 : 2.9}
          color="#ffffff"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2.6, 0, 0]}
          scale={[14, 2.2, 1]}
        />
        {/* Vertical key strip right */}
        <Lightformer
          form="rect"
          intensity={preset === 'high-contrast' ? 3.4 : 2.5}
          color="#f7f6f2"
          position={[5, 1, 3]}
          scale={[2.2, 10, 1]}
          target={[0, 0, 0]}
        />
        {/* Broad cool-titanium fill strip left */}
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#d8dee8"
          position={[-6, 1.5, 2]}
          scale={[3.5, 9, 1]}
          target={[0, 0, 0]}
        />
        {/* Subtle rear horizon strip for glass rim clarity */}
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#ffffff"
          position={[0, -1, -6]}
          scale={[12, 2.0, 1]}
          target={[0, 0, 0]}
        />
        {/* Negative-fill Carbon floor for obsidian contrast */}
        <Lightformer
          form="rect"
          intensity={0.45}
          color="#111111"
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
        />
      </Environment>
    </>
  )
}
