'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePitWallStore } from '@/store/usePitWallStore';

/**
 * Shared GLSL aerodynamic potential-flow + twin rear-wing vortex field:
 * Deflects streamlines & tracer particles around the Formula monocoque, sidepods,
 * open wheels, and pitches them into counter-rotating helical wingtip vortices behind z = -2.0.
 */
const AERO_FIELD_GLSL = /* glsl */ `
  vec3 computeAeroDeflection(vec3 p, vec3 cursorProbe, float time, out float pressureCoeff) {
    vec3 pos = p;
    pressureCoeff = 0.0;

    // 1. Nose + Monocoque + Sidepod ellipsoidal potential-flow hull (centered around z = -0.2)
    vec3 hullScale = vec3(0.88, 0.56, 2.55);
    vec3 q = (pos - vec3(0.0, -0.05, -0.15)) / hullScale;
    float r2 = dot(q, q);

    if (r2 < 3.6) {
      float influence = exp(-r2 * 1.15);
      // Push streamlines smoothly up over the nose/halo and outward around sidepods
      pos.y += influence * (0.48 + 0.18 * smoothstep(2.2, -0.6, pos.z));
      pos.x += sign(pos.x + 0.0001) * influence * 0.42 * (1.0 - smoothstep(0.0, 1.3, abs(pos.x)));
      pressureCoeff += influence;
    }

    // 2. Rear Wing & Diffuser Upwash + Counter-Rotating Wingtip Vortices (z < -1.85)
    float wakeMask = smoothstep(-1.75, -2.55, pos.z);
    if (wakeMask > 0.001) {
      float downstream = abs(pos.z + 1.85);
      // Strong diffuser + DRS rear-wing upwash
      float centerMask = exp(-pos.x * pos.x * 1.4);
      pos.y += wakeMask * centerMask * min(0.85, downstream * 0.16);

      // Left (-0.54, 0.38) & Right (+0.54, 0.38) wingtip helical vortices
      for (int i = 0; i < 2; i++) {
        float side = i == 0 ? -1.0 : 1.0;
        vec2 tipCenter = vec2(side * 0.55, 0.38 + downstream * 0.05);
        vec2 deltaXY = pos.xy - tipCenter;
        float distTip = length(deltaXY) + 0.08;
        float swirlStrength = (wakeMask * 0.24) / (1.0 + distTip * 3.2);
        float angle = swirlStrength * downstream * 1.65 * -side;
        float s = sin(angle);
        float c = cos(angle);
        pos.xy = tipCenter + mat2(c, -s, s, c) * deltaXY;
        pressureCoeff += swirlStrength * 0.9;
      }
    }

    // 3. Interactive 3D Mouse Cursor Aerodynamic Probe Perturbation
    vec3 toProbe = pos - cursorProbe;
    float probeDist2 = dot(toProbe, toProbe);
    if (probeDist2 < 2.8) {
      float pForce = exp(-probeDist2 * 1.35) * 0.38;
      pos += normalize(toProbe + vec3(0.0, 0.01, 0.0)) * pForce;
      pressureCoeff += pForce * 2.2;
    }

    // Micro high-frequency wind-tunnel boundary turbulence
    pos.y += sin(pos.z * 1.8 + time * 5.0 + p.x * 3.0) * 0.014;

    return pos;
  }
`;

const ribbonVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform vec3 uCursorProbe;

  attribute vec3 aSeed; // x: lateral X, y: base height Y, z: phase offset

  varying float vProgress;
  varying float vPressure;
  varying float vSeedPhase;

  ${AERO_FIELD_GLSL}

  void main() {
    // position.z spans [0 .. 1] along each aerodynamic streamline
    vProgress = position.z;
    vSeedPhase = aSeed.z;

    float worldZ = mix(7.2, -8.2, vProgress);
    vec3 basePoint = vec3(aSeed.x, aSeed.y, worldZ);

    float pressure = 0.0;
    vec3 deflected = computeAeroDeflection(basePoint, uCursorProbe, uTime, pressure);
    vPressure = clamp(pressure, 0.0, 1.4);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(deflected, 1.0);
  }
`;

const ribbonFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform vec3 uColorPapaya;
  uniform vec3 uColorLidar;

  varying float vProgress;
  varying float vPressure;
  varying float vSeedPhase;

  void main() {
    // Smooth fade-in upstream and fade-out downstream
    float edgeFade = smoothstep(0.0, 0.12, vProgress) * (1.0 - smoothstep(0.84, 1.0, vProgress));

    // Travelling high-speed CFD energy pulses along each filament
    float waveCoord = fract(vProgress * 3.2 - uTime * uFlowSpeed * 0.42 + vSeedPhase);
    float pulse = pow(smoothstep(0.0, 0.95, waveCoord), 5.0) * (1.0 - smoothstep(0.95, 1.0, waveCoord));

    // Base faint streamline + bright aerodynamic pressure/pulse highlight
    vec3 baseCol = mix(uColorLidar, uColorPapaya, clamp(vPressure * 0.95, 0.0, 1.0));
    float alpha = (0.09 + pulse * 0.72 + vPressure * 0.24) * edgeFade;

    gl_FragColor = vec4(baseCol * (1.0 + pulse * 0.85), clamp(alpha, 0.0, 0.92));
  }
`;

const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform vec3 uCursorProbe;
  uniform float uPixelRatio;

  attribute vec3 aRandom; // x: phase, y: size, z: colorMix

  varying float vAlpha;
  varying float vPressure;
  varying float vColorMix;

  ${AERO_FIELD_GLSL}

  void main() {
    vColorMix = aRandom.z;

    // Continuous GPU modulo advection from +8.0m upstream to -8.5m downstream (zero CPU cost!)
    float span = 16.5;
    float t = fract(aRandom.x + uTime * uFlowSpeed * (0.085 + aRandom.y * 0.035));
    float zPos = 8.0 - t * span;

    vec3 rawPos = vec3(position.x, position.y, zPos);
    float pressure = 0.0;
    vec3 worldPos = computeAeroDeflection(rawPos, uCursorProbe, uTime, pressure);
    vPressure = clamp(pressure, 0.0, 1.5);

    vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float edgeFade = smoothstep(0.0, 0.1, t) * (1.0 - smoothstep(0.86, 1.0, t));
    vAlpha = edgeFade * (0.35 + vPressure * 0.55);

    float baseSize = (1.6 + aRandom.y * 2.4 + vPressure * 1.8) * uPixelRatio;
    gl_PointSize = clamp(baseSize * (5.5 / max(1.2, -mvPosition.z)), 1.0, 9.0);
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorPapaya;
  uniform vec3 uColorLidar;

  varying float vAlpha;
  varying float vPressure;
  varying float vColorMix;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.05, d);
    vec3 col = mix(uColorLidar, uColorPapaya, clamp(vColorMix * 0.45 + vPressure * 0.75, 0.0, 1.0));

    gl_FragColor = vec4(col * 1.35, core * vAlpha);
  }
`;

interface WindTunnelFlowProps {
  particleCount: number;
  ribbonCount: number;
}

export function WindTunnelFlow({ particleCount, ribbonCount }: WindTunnelFlowProps) {
  const { gl } = useThree();
  const ribbonMatRef = useRef<THREE.ShaderMaterial>(null);
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const probeVec = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const rayPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const rayHit = useMemo(() => new THREE.Vector3(), []);

  // Build multi-streamline LineSegments / Line strips merged into a single draw call!
  const ribbonGeometry = useMemo(() => {
    const segmentsPerRibbon = 96;
    const verticesPerRibbon = (segmentsPerRibbon - 1) * 2;
    const totalVertices = ribbonCount * verticesPerRibbon;

    const positions = new Float32Array(totalVertices * 3);
    const seeds = new Float32Array(totalVertices * 3);

    let ptr = 0;
    for (let r = 0; r < ribbonCount; r++) {
      // Arrange streamlines in structured wind-tunnel rake rows across X [-1.35 .. +1.35] and Y [-0.38 .. +0.62]
      const cols = Math.max(5, Math.round(Math.sqrt(ribbonCount * 1.8)));
      const rows = Math.ceil(ribbonCount / cols);
      const col = r % cols;
      const row = Math.floor(r / cols);

      const u = cols > 1 ? col / (cols - 1) - 0.5 : 0;
      const v = rows > 1 ? row / (rows - 1) : 0.5;

      const seedX = u * 2.35 + Math.sin(r * 12.9898) * 0.06;
      const seedY = -0.34 + v * 0.88;
      const phase = (r * 0.61803398875) % 1.0;

      for (let s = 0; s < segmentsPerRibbon - 1; s++) {
        const p0 = s / (segmentsPerRibbon - 1);
        const p1 = (s + 1) / (segmentsPerRibbon - 1);

        positions[ptr] = 0;
        positions[ptr + 1] = 0;
        positions[ptr + 2] = p0;
        seeds[ptr] = seedX;
        seeds[ptr + 1] = seedY;
        seeds[ptr + 2] = phase;
        ptr += 3;

        positions[ptr] = 0;
        positions[ptr + 1] = 0;
        positions[ptr + 2] = p1;
        seeds[ptr] = seedX;
        seeds[ptr + 1] = seedY;
        seeds[ptr + 2] = phase;
        ptr += 3;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    return geo;
  }, [ribbonCount]);

  // Build GPU CFD micro-tracer cloud (single Points draw call)
  const particleGeometry = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const randoms = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Concentrate tracers closer to the aero wake corridor with wider tunnel halo
      const spreadX = (Math.random() - 0.5) * 4.8;
      const spreadY = -0.45 + Math.pow(Math.random(), 1.15) * 2.15;

      positions[i3] = spreadX;
      positions[i3 + 1] = spreadY;
      positions[i3 + 2] = 0;

      randoms[i3] = Math.random();
      randoms[i3 + 1] = Math.random();
      randoms[i3 + 2] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 3));
    return geo;
  }, [particleCount]);

  const sharedUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFlowSpeed: { value: 1.65 },
      uCursorProbe: { value: new THREE.Vector3(0, 10, 0) },
      uColorPapaya: { value: new THREE.Color('#FF5500') },
      uColorLidar: { value: new THREE.Color('#00F0FF') },
      uPixelRatio: { value: Math.min(2, gl.getPixelRatio()) },
    }),
    [gl]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = usePitWallStore.getState();

    // Project cursor ray onto a plane facing the camera through origin for interactive CFD probing
    rayPlane.setFromNormalAndCoplanarPoint(
      state.camera.getWorldDirection(rayHit).negate(),
      new THREE.Vector3(0, 0, 0)
    );
    if (state.raycaster.ray.intersectPlane(rayPlane, rayHit)) {
      probeVec.lerp(rayHit, 1 - Math.exp(-12 * dt));
    }

    // Wind-tunnel velocity accelerates smoothly with user scroll km/h
    const targetSpeed = 1.55 + (store.scrollVelocityKmh / 340) * 3.8;
    sharedUniforms.uFlowSpeed.value = THREE.MathUtils.damp(
      sharedUniforms.uFlowSpeed.value,
      targetSpeed,
      4.5,
      dt
    );
    sharedUniforms.uTime.value = state.clock.elapsedTime;
    sharedUniforms.uCursorProbe.value.copy(probeVec);
  });

  return (
    <group>
      {/* Structured CFD Potential-Flow Streamlines */}
      <lineSegments geometry={ribbonGeometry} frustumCulled={false}>
        <shaderMaterial
          ref={ribbonMatRef}
          vertexShader={ribbonVertexShader}
          fragmentShader={ribbonFragmentShader}
          uniforms={sharedUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* High-Density GPU Micro-Tracer Cloud */}
      <points geometry={particleGeometry} frustumCulled={false}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={sharedUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
