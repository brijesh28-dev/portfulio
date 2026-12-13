import * as THREE from 'three'

export interface LivingMatterUniforms {
  [uniform: string]: THREE.IUniform<unknown>
  uTime: THREE.IUniform<number>
  uDeformStrength: THREE.IUniform<number>
  uPointer: THREE.IUniform<THREE.Vector3>
  uPointerStrength: THREE.IUniform<number>
  uMotionScale: THREE.IUniform<number>
}

export function createLivingMatterUniforms(): LivingMatterUniforms {
  return {
    uTime: { value: 0 },
    uDeformStrength: { value: 0.16 },
    uPointer: { value: new THREE.Vector3(0, 0, 1) },
    uPointerStrength: { value: 0 },
    uMotionScale: { value: 1 },
  }
}

export const glslSimplex3D = /* glsl */ `
vec4 permute(vec4 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

// Low-frequency coherent large-scale undulation + smooth localized pointer wave
vec3 livingMatterDisplace(vec3 pos, vec3 nrm, float t, float strength, vec3 ptrLocal, float ptrStrength) {
  float macroWave = snoise(pos * 0.58 + vec3(t * 0.35, t * 0.24, -t * 0.2));
  float flowWave = sin(pos.x * 1.35 + pos.y * 1.1 - t * 0.85) * 0.25;
  float field = (macroWave * 0.85 + flowWave) * strength;

  float dist = distance(pos, ptrLocal);
  float ripple = exp(-dist * 1.85) * sin(dist * 4.5 - t * 3.2) * ptrStrength * 0.34;
  float push = exp(-dist * 1.9) * ptrStrength * 0.18;

  return pos + nrm * (field + ripple + push);
}
`

const DISPLACE_VERTEX_HEADER = /* glsl */ `
uniform float uTime;
uniform float uDeformStrength;
uniform vec3 uPointer;
uniform float uPointerStrength;
uniform float uMotionScale;
${glslSimplex3D}
`

const patchedMaterials = new WeakSet<THREE.Material>()

/**
 * Safely chains onto an existing Material.onBeforeCompile AND composes
 * the original customProgramCacheKey (BUG-007), ensuring compatibility with
 * Drei's MeshTransmissionMaterial and React StrictMode double-invocation.
 */
export function applyLivingMatterDisplacement(
  material: THREE.Material,
  uniforms: LivingMatterUniforms,
  cacheSuffix: string,
): void {
  if (patchedMaterials.has(material)) {
    return
  }
  patchedMaterials.add(material)

  const previousCompile = material.onBeforeCompile
  const previousCacheKey = material.customProgramCacheKey?.bind(material)

  material.customProgramCacheKey = () => {
    const baseKey = previousCacheKey ? previousCacheKey() : ''
    return baseKey ? `${baseKey}|living-matter-${cacheSuffix}` : `living-matter-${cacheSuffix}`
  }

  material.onBeforeCompile = (shader, renderer) => {
    previousCompile.call(material, shader, renderer)

    shader.uniforms.uTime = uniforms.uTime
    shader.uniforms.uDeformStrength = uniforms.uDeformStrength
    shader.uniforms.uPointer = uniforms.uPointer
    shader.uniforms.uPointerStrength = uniforms.uPointerStrength
    shader.uniforms.uMotionScale = uniforms.uMotionScale

    if (shader.vertexShader.includes('livingMatterDisplace')) {
      return
    }

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${DISPLACE_VERTEX_HEADER}`)
      .replace(
        '#include <beginnormal_vertex>',
        `
        #include <beginnormal_vertex>
        float lmTime = uTime * uMotionScale;
        vec3 lmBasePos = position;
        vec3 lmBaseNrm = normalize(objectNormal);
        vec3 lmDisplaced = livingMatterDisplace(lmBasePos, lmBaseNrm, lmTime, uDeformStrength, uPointer, uPointerStrength);

        vec3 lmTangent1 = normalize(abs(lmBaseNrm.y) < 0.99 ? cross(lmBaseNrm, vec3(0.0, 1.0, 0.0)) : cross(lmBaseNrm, vec3(1.0, 0.0, 0.0)));
        vec3 lmTangent2 = normalize(cross(lmBaseNrm, lmTangent1));
        float lmEps = 0.05;
        vec3 lmP1 = livingMatterDisplace(lmBasePos + lmTangent1 * lmEps, lmBaseNrm, lmTime, uDeformStrength, uPointer, uPointerStrength);
        vec3 lmP2 = livingMatterDisplace(lmBasePos + lmTangent2 * lmEps, lmBaseNrm, lmTime, uDeformStrength, uPointer, uPointerStrength);
        objectNormal = normalize(cross(lmP1 - lmDisplaced, lmP2 - lmDisplaced));
        `,
      )
      .replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        transformed = lmDisplaced;
        `,
      )
  }

  material.needsUpdate = true
}
