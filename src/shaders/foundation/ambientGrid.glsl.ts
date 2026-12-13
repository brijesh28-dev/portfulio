import * as THREE from 'three'
import { glslHash21 } from '@/shaders/common/noise.glsl'

export interface AmbientGridUniforms {
  [uniform: string]: THREE.IUniform<unknown>
  uTime: THREE.IUniform<number>
  uMotionScale: THREE.IUniform<number>
}

export function createAmbientGridUniforms(): AmbientGridUniforms {
  return {
    uTime: { value: 0 },
    uMotionScale: { value: 1 },
  }
}

export const ambientGridVertexShader = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const ambientGridFragmentShader = /* glsl */ `
uniform float uTime;
uniform float uMotionScale;
varying vec2 vUv;

${glslHash21}

void main() {
  vec2 grid = abs(fract(vUv * 12.0 - 0.5) - 0.5) / max(fwidth(vUv * 12.0), vec2(0.0001));
  float line = min(grid.x, grid.y);
  float gridAlpha = 1.0 - min(line, 1.0);

  float pulse = 0.5 + 0.5 * sin(uTime * 0.6 * uMotionScale + vUv.y * 3.14159);
  float grain = (hash21(vUv * 128.0) - 0.5) * 0.02;

  vec3 base = vec3(0.03, 0.04, 0.06);
  vec3 lineColor = vec3(0.20, 0.35, 0.48) * (0.25 + 0.15 * pulse);
  vec3 color = mix(base, lineColor, gridAlpha * 0.35) + grain;

  gl_FragColor = vec4(color, 1.0);
}
`
