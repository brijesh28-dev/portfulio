import * as THREE from 'three'
import type { MaterialMode } from '@/experience/config/sceneConfig'
import { glslSimplex3D, type LivingMatterUniforms } from '@/shaders/common/simplex3d.glsl'

export interface FresnelFallbackUniforms extends LivingMatterUniforms {
  uBaseColor: THREE.IUniform<THREE.Color>
  uRimColor: THREE.IUniform<THREE.Color>
  uSpecularPower: THREE.IUniform<number>
  uAlpha: THREE.IUniform<number>
}

export function createFresnelFallbackUniforms(mode: MaterialMode): FresnelFallbackUniforms {
  const palette = getFresnelPalette(mode)
  return {
    uTime: { value: 0 },
    uDeformStrength: { value: 0.22 },
    uPointer: { value: new THREE.Vector3(0, 0, 1) },
    uPointerStrength: { value: 0 },
    uMotionScale: { value: 1 },
    uBaseColor: { value: new THREE.Color(palette.base) },
    uRimColor: { value: new THREE.Color(palette.rim) },
    uSpecularPower: { value: palette.specularPower },
    uAlpha: { value: palette.alpha },
  }
}

export function getFresnelPalette(mode: MaterialMode): {
  base: string
  rim: string
  specularPower: number
  alpha: number
} {
  switch (mode) {
    case 'glass':
      return { base: '#e4e2db', rim: '#ffffff', specularPower: 4.5, alpha: 0.65 }
    case 'metal':
      return { base: '#2c2f36', rim: '#f5f4f0', specularPower: 5.5, alpha: 1.0 }
    case 'hybrid':
      return { base: '#1a1b1f', rim: '#d8d6cf', specularPower: 3.8, alpha: 0.95 }
  }
}

export const fresnelFallbackVertexShader = /* glsl */ `
uniform float uTime;
uniform float uDeformStrength;
uniform vec3 uPointer;
uniform float uPointerStrength;
uniform float uMotionScale;

varying vec3 vWorldNormal;
varying vec3 vViewDir;

${glslSimplex3D}

void main() {
  float t = uTime * uMotionScale;
  vec3 baseNrm = normalize(normal);
  vec3 displaced = livingMatterDisplace(position, baseNrm, t, uDeformStrength, uPointer, uPointerStrength);

  vec3 tangent1 = normalize(abs(baseNrm.y) < 0.99 ? cross(baseNrm, vec3(0.0, 1.0, 0.0)) : cross(baseNrm, vec3(1.0, 0.0, 0.0)));
  vec3 tangent2 = normalize(cross(baseNrm, tangent1));
  float eps = 0.035;
  vec3 p1 = livingMatterDisplace(position + tangent1 * eps, baseNrm, t, uDeformStrength, uPointer, uPointerStrength);
  vec3 p2 = livingMatterDisplace(position + tangent2 * eps, baseNrm, t, uDeformStrength, uPointer, uPointerStrength);
  vec3 displacedNrm = normalize(cross(p1 - displaced, p2 - displaced));

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldNormal = normalize(mat3(modelMatrix) * displacedNrm);
  vViewDir = normalize(cameraPosition - worldPos.xyz);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`

export const fresnelFallbackFragmentShader = /* glsl */ `
uniform vec3 uBaseColor;
uniform vec3 uRimColor;
uniform float uSpecularPower;
uniform float uAlpha;

varying vec3 vWorldNormal;
varying vec3 vViewDir;

void main() {
  vec3 n = normalize(vWorldNormal);
  vec3 v = normalize(vViewDir);
  float ndotv = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = pow(max(1.0 - ndotv, 0.0001), uSpecularPower);

  vec3 keyDir = normalize(vec3(0.6, 0.8, 0.5));
  float diffuse = clamp(dot(n, keyDir) * 0.5 + 0.5, 0.0, 1.0);
  vec3 halfVec = normalize(keyDir + v);
  float spec = pow(max(dot(n, halfVec), 0.0001), 28.0);

  vec3 color = mix(uBaseColor * (0.55 + 0.45 * diffuse), uRimColor, fresnel * 0.85) + uRimColor * spec * 0.35;
  gl_FragColor = vec4(color, uAlpha);
}
`
