import { Environment, Lightformer } from '@react-three/drei'
import { useAppStore } from '@/state/useAppStore'

export function LightingRig() {
  const preset = useAppStore((state) => state.experience.environmentPreset)
  const intensity = useAppStore((state) => state.experience.environmentIntensity)

  const keyIntensity = preset === 'high-contrast' ? 2.4 : preset === 'studio' ? 1.8 : 1.5
  const fillIntensity = preset === 'high-contrast' ? 0.45 : 0.9

  return (
    <>
      <ambientLight intensity={0.45 * intensity} color="#eae8e1" />
      <directionalLight position={[4, 5, 4]} intensity={keyIntensity * intensity} color="#ffffff" />
      <directionalLight
        position={[-4, -2, 3]}
        intensity={fillIntensity * intensity}
        color="#d6d9df"
      />
      <directionalLight position={[0, 3, -4]} intensity={1.1 * intensity} color="#c4f82a" />

      <Environment resolution={128} frames={1} environmentIntensity={intensity}>
        <Lightformer
          form="rect"
          intensity={preset === 'high-contrast' ? 4.2 : 2.8}
          color="#ffffff"
          position={[4, 3, 4]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#eae8e1"
          position={[-5, 2, 2]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={preset === 'high-contrast' ? 2.4 : 1.3}
          color="#c4f82a"
          position={[0, 4, -5]}
          scale={4}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#111111"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
        />
      </Environment>
    </>
  )
}
