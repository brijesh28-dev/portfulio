import type { SectionId } from '@/config/portfolioContent'
import type { MaterialMode, SculptureVariation } from '@/experience/config/sceneConfig'

export type DirectorGeometryMode = SculptureVariation | 'parametric' | 'closing-ring'
export type ParticleFormation = 'torus' | 'helix' | 'lattice' | 'orbital'
export type PlaygroundArtworkId = 'harmonic' | 'optical' | 'parametric'

export interface SectionSceneDirective {
  section: SectionId
  sculptureVisible: boolean
  geometryMode: DirectorGeometryMode
  materialMode: MaterialMode
  sculptureScale: number
  sculpturePos: [number, number, number]
  cameraPos: [number, number, number]
  cameraTarget: [number, number, number]
  particleOpacity: number
  particleScale: number
  particleFormation: ParticleFormation
  backgroundHex: string
  keyLightIntensity: number
  fillLightIntensity: number
  environmentIntensity: number
}

export interface DirectorMetrics {
  activeSection: SectionId
  localProgress: number
  direction: 1 | -1
}

export const directorMetrics: DirectorMetrics = {
  activeSection: 'arrival',
  localProgress: 0,
  direction: 1,
}

export const SECTION_DIRECTIVES: Record<SectionId, SectionSceneDirective> = {
  arrival: {
    section: 'arrival',
    sculptureVisible: true,
    geometryMode: 'loop-a',
    materialMode: 'hybrid',
    sculptureScale: 1.0,
    sculpturePos: [0, 0, 0],
    cameraPos: [0.48, 0.14, 4.9],
    cameraTarget: [-0.75, 0, 0],
    particleOpacity: 0.14,
    particleScale: 0.9,
    particleFormation: 'orbital',
    backgroundHex: '#eae8e1',
    keyLightIntensity: 2.2,
    fillLightIntensity: 0.95,
    environmentIntensity: 1.1,
  },
  identity: {
    section: 'identity',
    sculptureVisible: true,
    geometryMode: 'loop-a',
    materialMode: 'hybrid',
    sculptureScale: 0.42,
    sculpturePos: [2.15, 0.28, -1.65],
    cameraPos: [-0.35, 0.22, 4.4],
    cameraTarget: [0.15, 0.05, 0],
    particleOpacity: 0.22,
    particleScale: 1.05,
    particleFormation: 'helix',
    backgroundHex: '#e8e6de',
    keyLightIntensity: 1.75,
    fillLightIntensity: 1.05,
    environmentIntensity: 0.95,
  },
  exhibition: {
    section: 'exhibition',
    sculptureVisible: true,
    geometryMode: 'loop-b',
    materialMode: 'metal',
    sculptureScale: 0.24,
    sculpturePos: [-2.25, 1.35, -2.4],
    cameraPos: [0.2, -0.05, 4.8],
    cameraTarget: [0, 0, 0],
    particleOpacity: 0.16,
    particleScale: 1.15,
    particleFormation: 'lattice',
    backgroundHex: '#e4e2da',
    keyLightIntensity: 1.9,
    fillLightIntensity: 1.1,
    environmentIntensity: 1.05,
  },
  capabilities: {
    section: 'capabilities',
    sculptureVisible: false,
    geometryMode: 'loop-c',
    materialMode: 'hybrid',
    sculptureScale: 0.01,
    sculpturePos: [0, 0, -3.5],
    cameraPos: [0, 0.25, 5.1],
    cameraTarget: [0, 0, 0],
    particleOpacity: 0.92,
    particleScale: 1.35,
    particleFormation: 'torus',
    backgroundHex: '#e7e5dd',
    keyLightIntensity: 1.5,
    fillLightIntensity: 1.2,
    environmentIntensity: 0.9,
  },
  playground: {
    section: 'playground',
    sculptureVisible: true,
    geometryMode: 'parametric',
    materialMode: 'glass',
    sculptureScale: 1.02,
    sculpturePos: [0.35, 0, 0],
    cameraPos: [-0.55, 0.12, 4.25],
    cameraTarget: [0.35, 0, 0],
    particleOpacity: 0.45,
    particleScale: 1.0,
    particleFormation: 'orbital',
    backgroundHex: '#e3e1d9',
    keyLightIntensity: 2.35,
    fillLightIntensity: 1.15,
    environmentIntensity: 1.25,
  },
  connection: {
    section: 'connection',
    sculptureVisible: true,
    geometryMode: 'closing-ring',
    materialMode: 'metal',
    sculptureScale: 0.92,
    sculpturePos: [0.95, 0.12, -0.45],
    cameraPos: [0, 0.05, 4.75],
    cameraTarget: [0.2, 0.05, 0],
    particleOpacity: 0.34,
    particleScale: 1.1,
    particleFormation: 'torus',
    backgroundHex: '#eae8e1',
    keyLightIntensity: 2.1,
    fillLightIntensity: 1.0,
    environmentIntensity: 1.15,
  },
}

const CAPABILITY_FORMATIONS: Record<string, ParticleFormation> = {
  'webgl-shaders': 'torus',
  'motion-choreography': 'helix',
  'editorial-systems': 'lattice',
  'gpu-performance': 'orbital',
}

export function resolveDirective(
  section: SectionId,
  playgroundArtwork: PlaygroundArtworkId,
  activeCapabilityId: string,
): SectionSceneDirective {
  const base = SECTION_DIRECTIVES[section]

  if (section === 'capabilities') {
    return {
      ...base,
      particleFormation: CAPABILITY_FORMATIONS[activeCapabilityId] ?? 'torus',
    }
  }

  if (section === 'playground') {
    if (playgroundArtwork === 'harmonic') {
      return {
        ...base,
        sculptureVisible: false,
        sculptureScale: 0.01,
        particleOpacity: 0.96,
        particleScale: 1.4,
        particleFormation: 'helix',
      }
    }
    if (playgroundArtwork === 'optical') {
      return {
        ...base,
        sculptureVisible: true,
        geometryMode: 'loop-b',
        materialMode: 'glass',
        sculptureScale: 1.05,
        particleOpacity: 0.25,
      }
    }
    return {
      ...base,
      sculptureVisible: true,
      geometryMode: 'parametric',
      materialMode: 'metal',
      sculptureScale: 1.0,
      particleOpacity: 0.35,
      particleFormation: 'lattice',
    }
  }

  return base
}
