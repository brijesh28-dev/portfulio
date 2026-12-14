import { PORTFOLIO_IDENTITY, type PortfolioIdentity } from '@/config/portfolioIdentity'
import type { MaterialMode, SculptureVariation } from '@/experience/config/sceneConfig'

export type SectionId =
  'arrival' | 'identity' | 'exhibition' | 'capabilities' | 'playground' | 'connection'

export interface SectionMeta {
  id: SectionId
  index: string
  label: string
  shortLabel: string
}

export interface IdentityPrinciple {
  code: string
  title: string
  detail: string
}

export interface ProjectStudy {
  slug: string
  code: string
  title: string
  year: string
  discipline: string
  summary: string
  challenge: string
  architecture: string
  stack: string[]
  placeholderNote: string
  sculptureVariation: SculptureVariation
  materialMode: MaterialMode
  accentHex: string
}

export interface CapabilityNode {
  id: string
  code: string
  title: string
  summary: string
  tools: string[]
  relationIds: string[]
  particleFocus: number
}

export interface PlaygroundExperiment {
  id: string
  code: string
  title: string
  description: string
  variation: SculptureVariation
  materialMode: MaterialMode
  defaultDeform: number
  defaultSpeed: number
  shaderFormula: string
}

export interface SocialLinkPlaceholder {
  label: string
  handle: string
  href: string
  isPlaceholder: boolean
}

export interface PortfolioContent {
  identity: PortfolioIdentity
  manifesto: {
    eyebrow: string
    headline: string
    lead: string
    body: string
    principles: IdentityPrinciple[]
  }
  exhibition: {
    eyebrow: string
    headline: string
    subtitle: string
    projects: ProjectStudy[]
  }
  capabilities: {
    eyebrow: string
    headline: string
    subtitle: string
    nodes: CapabilityNode[]
  }
  playground: {
    eyebrow: string
    headline: string
    subtitle: string
    experiments: PlaygroundExperiment[]
  }
  connection: {
    eyebrow: string
    headline: string
    subtitle: string
    emailPlaceholder: string
    locationPlaceholder: string
    resumeLabel: string
    closingNote: string
    socials: SocialLinkPlaceholder[]
  }
}

export const SECTION_ORDER: SectionMeta[] = [
  { id: 'arrival', index: '01', label: 'Arrival', shortLabel: '01 Arrival' },
  { id: 'identity', index: '02', label: 'Identity', shortLabel: '02 Identity' },
  { id: 'exhibition', index: '03', label: 'Exhibition', shortLabel: '03 Exhibition' },
  { id: 'capabilities', index: '04', label: 'Capabilities', shortLabel: '04 Capabilities' },
  { id: 'playground', index: '05', label: 'Playground', shortLabel: '05 Playground' },
  { id: 'connection', index: '06', label: 'Connection', shortLabel: '06 Connection' },
]

/**
 * Centralized editable content for all six Living Matter portfolio sections.
 * Replace placeholder copy, project studies, and contact details before production launch.
 */
export const PORTFOLIO_CONTENT: PortfolioContent = {
  identity: PORTFOLIO_IDENTITY,
  manifesto: {
    eyebrow: '02 / EDITORIAL THESIS',
    headline: 'FORM THAT RESPONDS TO PRESENCE',
    lead: 'An interactive portfolio engineered as a single continuous spatial instrument rather than static pages.',
    body: 'Every scroll increment, pointer gesture, and typographic threshold modulates one persistent 3D sculptural field. Built with strict performance budgets, progressive GPU scaling, and accessible semantic markup.',
    principles: [
      {
        code: 'P-01',
        title: 'Living Geometry',
        detail:
          'Parametric surfaces and custom GLSL displacement respond organically to pointer velocity and scroll depth.',
      },
      {
        code: 'P-02',
        title: 'Editorial Restraint',
        detail:
          'High-contrast grotesk typography, crisp hairline grids, and deliberate negative space frame the 3D artifact.',
      },
      {
        code: 'P-03',
        title: 'Deterministic Craft',
        detail:
          'Single-canvas ownership, explicit GPU resource disposal, and full reduced-motion and non-WebGL fallbacks.',
      },
    ],
  },
  exhibition: {
    eyebrow: '03 / SELECTED EXHIBITION',
    headline: 'SPATIAL CASE STUDIES',
    subtitle:
      'Placeholder case studies demonstrating shader-driven surface transitions, architectural storytelling, and dedicated detail views.',
    projects: [
      {
        slug: 'kinetic-monolith',
        code: 'EX-01',
        title: 'KINETIC MONOLITH',
        year: '2026',
        discipline: 'Real-Time 3D / Editorial',
        summary:
          'Placeholder study exploring scroll-choreographed camera arcs and physically based obsidian-titanium surfaces.',
        challenge:
          'Maintain 60fps real-time surface displacement while preserving crisp editorial readability across desktop and mobile.',
        architecture:
          'Single R3F Canvas paired with Lenis-driven GSAP ScrollTrigger timelines and adaptive DPR scaling.',
        stack: ['React Three Fiber', 'GLSL', 'GSAP', 'Lenis'],
        placeholderNote: 'Placeholder project entry — replace with final case study.',
        sculptureVariation: 'loop-a',
        materialMode: 'hybrid',
        accentHex: '#C4F82A',
      },
      {
        slug: 'refraction-atlas',
        code: 'EX-02',
        title: 'REFRACTION ATLAS',
        year: '2026',
        discipline: 'Optical Shaders / WebGL',
        summary:
          'Placeholder study investigating chromatic dispersion, Fresnel fallbacks, and studio PMREM lighting.',
        challenge:
          'Deliver believable optical glass refraction on high-tier GPUs with zero-stall Fresnel fallback on constrained hardware.',
        architecture:
          'Tiered material pipeline switching seamlessly between MeshTransmissionMaterial and custom Fresnel ShaderMaterial.',
        stack: ['Three.js', 'MeshTransmission', 'PMREM', 'TypeScript'],
        placeholderNote: 'Placeholder project entry — replace with final case study.',
        sculptureVariation: 'loop-b',
        materialMode: 'glass',
        accentHex: '#96999F',
      },
      {
        slug: 'harmonic-lattice',
        code: 'EX-03',
        title: 'HARMONIC LATTICE',
        year: '2025',
        discipline: 'GPU Particles / Interaction',
        summary:
          'Placeholder study coupling thousands of single-draw-call GPU particles to pointer raycasting and scroll velocity.',
        challenge:
          'Animate dense spatial fields without per-frame CPU buffer uploads or garbage collection spikes.',
        architecture:
          'Custom vertex-shader particle simulation with QualityTier-scaled counts and clamped delta integration.',
        stack: ['THREE.Points', 'Simplex Noise', 'Zustand', 'Vitest'],
        placeholderNote: 'Placeholder project entry — replace with final case study.',
        sculptureVariation: 'loop-c',
        materialMode: 'metal',
        accentHex: '#111111',
      },
      {
        slug: 'tactile-archive',
        code: 'EX-04',
        title: 'TACTILE ARCHIVE',
        year: '2025',
        discipline: 'Design System / Motion',
        summary:
          'Placeholder study uniting brutalist editorial grids, accessible kinetic typography, and route-level state continuity.',
        challenge:
          'Ensure split-character display headlines remain screen-reader accessible and keyboard navigable at every breakpoint.',
        architecture:
          'Semantic ARIA landmarks, reduced-motion media listeners, and centralized typed content schemas.',
        stack: ['Tailwind v4', 'Motion', 'React Router', 'Playwright'],
        placeholderNote: 'Placeholder project entry — replace with final case study.',
        sculptureVariation: 'loop-a',
        materialMode: 'metal',
        accentHex: '#C4F82A',
      },
    ],
  },
  capabilities: {
    eyebrow: '04 / CAPABILITY MATRIX',
    headline: 'SPATIAL ENGINEERING STACK',
    subtitle:
      'Select any capability node to inspect its spatial relationships and modulate the surrounding GPU particle field.',
    nodes: [
      {
        id: 'webgl-shaders',
        code: 'CAP-01',
        title: 'WebGL & GLSL Shaders',
        summary:
          'Custom vertex/fragment pipelines, simplex noise displacement, Fresnel optics, and postprocessing.',
        tools: ['Three.js', 'React Three Fiber', 'GLSL', 'PMREM'],
        relationIds: ['motion-choreography', 'gpu-performance'],
        particleFocus: 1.0,
      },
      {
        id: 'motion-choreography',
        code: 'CAP-02',
        title: 'Motion Choreography',
        summary:
          'Single-engine Lenis + GSAP ScrollTrigger timelines synchronized with damped 3D camera waypoints.',
        tools: ['GSAP', 'ScrollTrigger', 'Lenis', 'Motion'],
        relationIds: ['webgl-shaders', 'editorial-systems'],
        particleFocus: 0.72,
      },
      {
        id: 'editorial-systems',
        code: 'CAP-03',
        title: 'Editorial UI Systems',
        summary:
          'Asymmetrical Swiss-inspired grids, fluid grotesk typography, and accessible interactive DOM layers.',
        tools: ['React 19', 'TypeScript', 'Tailwind CSS', 'React Router'],
        relationIds: ['motion-choreography', 'gpu-performance'],
        particleFocus: 0.48,
      },
      {
        id: 'gpu-performance',
        code: 'CAP-04',
        title: 'Performance & Reliability',
        summary:
          'Device tiering, DPR clamping, explicit GPU disposal, context-loss recovery, and Playwright E2E gates.',
        tools: ['QualityTier', 'Vitest', 'Playwright', 'Vite'],
        relationIds: ['webgl-shaders', 'editorial-systems'],
        particleFocus: 0.88,
      },
    ],
  },
  playground: {
    eyebrow: '05 / LIVING MATTER LAB',
    headline: 'INTERACTIVE EXPERIMENTS',
    subtitle:
      'Manipulate procedural geometry, material physics, and shader deformation in real time.',
    experiments: [
      {
        id: 'harmonic-field',
        code: 'EXP-01',
        title: 'Harmonic Field',
        description: 'Continuous Möbius band under low-frequency simplex surface waves.',
        variation: 'loop-a',
        materialMode: 'hybrid',
        defaultDeform: 0.18,
        defaultSpeed: 0.45,
        shaderFormula: 'n = snoise(p * 1.45 + uTime * 0.35) * uDeformStrength',
      },
      {
        id: 'chromatic-refraction',
        code: 'EXP-02',
        title: 'Chromatic Refraction',
        description: 'Asymmetric tension loop rendered in high-IOR optical glass.',
        variation: 'loop-b',
        materialMode: 'glass',
        defaultDeform: 0.24,
        defaultSpeed: 0.62,
        shaderFormula: 'ior = 1.45; fresnel = pow(1.0 - dot(N, V), 3.0)',
      },
      {
        id: 'liquid-titanium',
        code: 'EXP-03',
        title: 'Liquid Titanium',
        description: 'Organic branching topology with mirror-polished metallic reflections.',
        variation: 'loop-c',
        materialMode: 'metal',
        defaultDeform: 0.28,
        defaultSpeed: 0.55,
        shaderFormula: 'disp = normal * (simplex3d(pos + ripple) * uDeform)',
      },
    ],
  },
  connection: {
    eyebrow: '06 / CONNECTION',
    headline: 'INITIATE A CONVERSATION',
    subtitle:
      'Placeholder contact interface concluding the Living Matter journey. Replace with your final email and channels.',
    emailPlaceholder: 'hello@your-domain.example',
    locationPlaceholder: 'Remote / Worldwide (Placeholder)',
    resumeLabel: 'Resume PDF (Pending Owner Upload)',
    closingNote: 'Engineered with persistent WebGL, accessible DOM semantics, and zero lock-in.',
    socials: [
      { label: 'GitHub', handle: '@your-handle', href: '', isPlaceholder: true },
      { label: 'LinkedIn', handle: '/in/your-handle', href: '', isPlaceholder: true },
      { label: 'X / Twitter', handle: '@your-handle', href: '', isPlaceholder: true },
    ],
  },
}

export function getProjectBySlug(slug: string): ProjectStudy | undefined {
  return PORTFOLIO_CONTENT.exhibition.projects.find((project) => project.slug === slug)
}
