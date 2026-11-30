'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { SITE_CONFIG } from '@/config/site';

function smoothstepJS(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildHelmetShellGeometry(uSteps = 112, vSteps = 84): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= vSteps; iv++) {
    const v = iv / vSteps;
    const phi = -Math.PI * 0.43 + v * Math.PI * 0.93;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    for (let iu = 0; iu <= uSteps; iu++) {
      const u = iu / uSteps;
      const theta = (u - 0.5) * Math.PI * 2.0;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      let rx = 0.85 * cosPhi;
      let rz = 0.99 * cosPhi;
      const y = sinPhi * 0.93 + 0.12;

      // Aggressive Formula chin bar
      rz += Math.max(0, cosT) * Math.exp(-Math.pow((v - 0.22) / 0.18, 2)) * 0.16;
      // Rear aerodynamic spoiler ducktail
      rz += Math.max(0, -cosT) * Math.exp(-Math.pow((v - 0.62) / 0.2, 2)) * 0.15;
      // Cheekbone sculpt
      rx += Math.pow(Math.abs(sinT), 1.6) * Math.exp(-Math.pow((v - 0.26) / 0.16, 2)) * 0.05;

      // Recessed visor cavity
      const inVisorV = Math.exp(-Math.pow((v - 0.49) / 0.12, 4));
      const inVisorH = smoothstepJS(0.28, 0.46, cosT);
      const recess = inVisorV * inVisorH * 0.055;

      let x = sinT * rx * (1 - recess * 0.5);
      let z = cosT * rz - recess;

      if (v < 0.08) {
        const nt = (0.08 - v) / 0.08;
        x *= 1 - nt * 0.14;
        z *= 1 - nt * 0.12;
      }

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const stride = uSteps + 1;
  for (let iv = 0; iv < vSteps; iv++) {
    for (let iu = 0; iu < uSteps; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = (iv + 1) * stride + iu;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildVisorGeometry(uSteps = 64, vSteps = 24): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= vSteps; iv++) {
    const v = iv / vSteps;
    const phi = -0.11 + v * 0.36;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    for (let iu = 0; iu <= uSteps; iu++) {
      const u = iu / uSteps;
      const theta = (u - 0.5) * 2.12;
      const x = Math.sin(theta) * (0.835 * cosPhi);
      const y = sinPhi * 0.92 + 0.11;
      const z = Math.cos(theta) * (0.985 * cosPhi + 0.024);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const stride = uSteps + 1;
  for (let iv = 0; iv < vSteps; iv++) {
    for (let iu = 0; iu < uSteps; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = (iv + 1) * stride + iu;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Shared GLSL Metaball Capsule Trail Slice Function:
 * Returns mask [0..1] where 1.0 = inside the fluid cursor reveal ribbon (shows glossy painted 3D helmet)
 * and 0.0 = outside (shows translucent architectural wireframe dome & driver bust).
 */
const FLUID_SLICE_GLSL = /* glsl */ `
  uniform vec2 uResolution;
  uniform vec2 uTrail[6];
  uniform float uTime;
  uniform float uDockMix;
  uniform float uSliceStrength;

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
    return length(pa - ba * h);
  }

  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }

  float computeFluidSliceMask() {
    // As Hero docks into the Olive Marquee card, reveal 100% of the glossy 3D helmet!
    if (uDockMix > 0.88) return 1.0;

    vec2 uv = (gl_FragCoord.xy / max(vec2(1.0), uResolution)) * 2.0 - 1.0;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2(uv.x * aspect, uv.y);

    float d = 10.0;
    for (int i = 0; i < 5; i++) {
      vec2 a = vec2(uTrail[i].x * aspect, uTrail[i].y);
      vec2 b = vec2(uTrail[i + 1].x * aspect, uTrail[i + 1].y);
      float seg = sdSegment(p, a, b);
      d = smin(d, seg, 0.26);
    }

    // Organic slanted fluid wave edge (matches step_13.png diagonal fluid helmet slice!)
    float wave = sin(p.x * 5.2 - p.y * 3.4 + uTime * 2.6) * 0.045;
    float baseRadius = mix(0.32 * uSliceStrength, 2.4, smoothstep(0.15, 0.85, uDockMix));
    float mask = 1.0 - smoothstep(baseRadius - 0.02, baseRadius + 0.015, d + wave);
    return clamp(mask, 0.0, 1.0);
  }
`;

function HelmetSliceScene({ dockProgress }: { dockProgress: number }) {
  const { size, gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const portraitMeshRef = useRef<THREE.Mesh>(null);
  const [photoTexture, setPhotoTexture] = useState<THREE.Texture | null>(null);

  const helmetGeo = useMemo(() => buildHelmetShellGeometry(112, 84), []);
  const visorGeo = useMemo(() => buildVisorGeometry(64, 24), []);
  const wireframeGeo = useMemo(() => buildHelmetShellGeometry(46, 34), []);

  // Load Hugo's portrait when SITE_CONFIG.portraitImageUrl is set
  useEffect(() => {
    if (!SITE_CONFIG.portraitImageUrl) return;
    const loader = new THREE.TextureLoader();
    loader.load(SITE_CONFIG.portraitImageUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      setPhotoTexture(tex);
    });
  }, []);

  // 6-node damped cursor trail in NDC [-1..1]
  const trailPoints = useMemo(
    () => Array.from({ length: 6 }, () => new THREE.Vector2(0, 0.15)),
    []
  );

  const sharedSliceUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1280, 800) },
      uTrail: { value: trailPoints },
      uDockMix: { value: 0 },
      uSliceStrength: { value: 0.85 },
    }),
    [trailPoints]
  );

  // 1. INNER GLOSSY PAINTED #D2FF00 TOPOGRAPHIC CHAMPIONSHIP HELMET SHELL
  const paintedShellMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#141612'),
      roughness: 0.18,
      metalness: 0.3,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.85,
    });

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, sharedSliceUniforms);

      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjPos = position;');

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vObjPos;
          ${FLUID_SLICE_GLSL}

          float lndTopo(vec3 p, float t) {
            float n = sin(p.x * 5.2 + sin(p.y * 4.3 + t * 0.2)) * 0.55;
            n += cos(p.y * 5.8 - sin(p.z * 4.6)) * 0.45;
            n += sin((p.x - p.z) * 6.4) * 0.35;
            return n;
          }
          `
        )
        .replace(
          '#include <color_fragment>',
          /* glsl */ `
          #include <color_fragment>
          float sliceMask = computeFluidSliceMask();
          if (sliceMask < 0.02) discard;

          float tf = lndTopo(vObjPos, uTime);
          // Bold Lando-style organic blob bands (#D2FF00 Neon Lime over #141612 Obsidian)
          float blobBand = smoothstep(0.06, 0.11, abs(fract(tf * 1.45) - 0.5));
          vec3 limeCol = vec3(0.824, 1.0, 0.0);
          vec3 darkCol = vec3(0.07, 0.08, 0.06);

          // White & Lime sponsor brow stripe above visor
          float browBand = smoothstep(0.32, 0.35, vObjPos.y) * (1.0 - smoothstep(0.42, 0.45, vObjPos.y)) * step(0.3, vObjPos.z);
          vec3 livery = mix(limeCol, darkCol, blobBand);
          livery = mix(livery, vec3(0.96, 0.97, 0.95), browBand * 0.9);

          diffuseColor.rgb = livery;
          `
        );
    };
    mat.customProgramCacheKey = () => 'lando-slice-painted-shell-v2';
    return mat;
  }, [sharedSliceUniforms]);

  // 2. INNER GLOSSY CHROME IRIDIUM VISOR (Also clipped to the fluid slice!)
  const paintedVisorMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1b1e16'),
      emissive: new THREE.Color('#202800'),
      emissiveIntensity: 0.3,
      metalness: 0.98,
      roughness: 0.04,
      clearcoat: 1.0,
      iridescence: 0.92,
      iridescenceIOR: 1.6,
      envMapIntensity: 2.5,
    });

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, sharedSliceUniforms);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\n${FLUID_SLICE_GLSL}`)
        .replace(
          '#include <color_fragment>',
          /* glsl */ `
          #include <color_fragment>
          if (computeFluidSliceMask() < 0.02) discard;
          `
        );
    };
    mat.customProgramCacheKey = () => 'lando-slice-visor-v2';
    return mat;
  }, [sharedSliceUniforms]);

  // 3. OUTER ARCHITECTURAL TRANSLUCENT WIREFRAME HELMET DOME (Visible OUTSIDE the fluid slice, just like step_4.png!)
  const outerWireframeMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        ...sharedSliceUniforms,
        uWireColor: { value: new THREE.Color('#272922') },
      },
      wireframe: true,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uWireColor;
        varying vec3 vPos;
        ${FLUID_SLICE_GLSL}

        void main() {
          float sliceMask = computeFluidSliceMask();
          if (sliceMask > 0.95) discard;

          // Fade wireframe gracefully below cheek level like Lando's floating helmet dome
          float domeFade = smoothstep(-0.42, 0.08, vPos.y);
          float alpha = (1.0 - sliceMask) * domeFade * (1.0 - uDockMix) * 0.22;
          if (alpha < 0.01) discard;

          gl_FragColor = vec4(uWireColor, alpha);
        }
      `,
    });
  }, [sharedSliceUniforms]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const dpr = gl.getPixelRatio();
    sharedSliceUniforms.uResolution.value.set(size.width * dpr, size.height * dpr);
    sharedSliceUniforms.uTime.value = t;
    sharedSliceUniforms.uDockMix.value = THREE.MathUtils.damp(
      sharedSliceUniforms.uDockMix.value,
      dockProgress,
      6.0,
      dt
    );

    // Target cursor position (or gentle figure-8 autonomous ribbon if pointer is idle near origin)
    const pointerIdle = Math.hypot(state.pointer.x, state.pointer.y) < 0.02;
    const targetX = pointerIdle ? Math.sin(t * 1.35) * 0.36 : state.pointer.x;
    const targetY = pointerIdle ? 0.14 + Math.cos(t * 2.1) * 0.12 : state.pointer.y;

    trailPoints[0].x = THREE.MathUtils.damp(trailPoints[0].x, targetX, 14, dt);
    trailPoints[0].y = THREE.MathUtils.damp(trailPoints[0].y, targetY, 14, dt);

    for (let i = 1; i < trailPoints.length; i++) {
      const rate = Math.max(3.5, 12 - i * 1.7);
      trailPoints[i].x = THREE.MathUtils.damp(trailPoints[i].x, trailPoints[i - 1].x, rate, dt);
      trailPoints[i].y = THREE.MathUtils.damp(trailPoints[i].y, trailPoints[i - 1].y, rate, dt);
    }

    if (groupRef.current) {
      const rotY = state.pointer.x * 0.32 + dockProgress * 0.45 + Math.sin(t * 0.6) * 0.05;
      const rotX = -state.pointer.y * 0.18 + 0.04;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, rotY, 5, dt);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, rotX, 5, dt);
    }

    if (portraitMeshRef.current) {
      portraitMeshRef.current.rotation.y = state.pointer.x * 0.08;
    }
  });

  return (
    <group>
      {/* Optional Real Portrait Plane if Hugo populates SITE_CONFIG.portraitImageUrl */}
      {photoTexture && (
        <mesh ref={portraitMeshRef} position={[0, -0.25, -0.35]}>
          <planeGeometry args={[2.1, 2.5]} />
          <meshBasicMaterial map={photoTexture} transparent />
        </mesh>
      )}

      {/* Sculpted Editorial Driver Shoulders & Bust Silhouette (anchored cleanly below the dome) */}
      {!photoTexture && (
        <group position={[0, -0.06, -0.06]}>
          {/* Matte sculpted head/neck silhouette */}
          <mesh position={[0, 0.06, -0.02]} scale={[0.64, 0.78, 0.72]}>
            <sphereGeometry args={[1, 48, 36]} />
            <meshStandardMaterial color="#23251f" roughness={0.78} metalness={0.08} />
          </mesh>
          {/* High-collar racing fleece / race-suit shoulders */}
          <mesh position={[0, -0.76, -0.02]} scale={[0.42, 0.42, 0.36]}>
            <cylinderGeometry args={[0.72, 1.05, 0.95, 36]} />
            <meshStandardMaterial color="#1b1d18" roughness={0.85} />
          </mesh>
          <mesh position={[0, -1.28, -0.04]} scale={[1.45, 0.62, 0.68]}>
            <sphereGeometry args={[1, 48, 32]} />
            <meshStandardMaterial color="#181915" roughness={0.88} />
          </mesh>
        </group>
      )}

      {/* 1:1 Aligned 3D Helmet Group (Outer Wireframe Dome + Fluid-Sliced Glossy Championship Helmet) */}
      <group ref={groupRef} position={[0, 0.04, 0.04]} scale={1.08}>
        {/* Outer Translucent Bell/F1 Wireframe Dome */}
        <mesh geometry={wireframeGeo} material={outerWireframeMaterial} scale={1.035} />

        {/* Inner Glossy Painted Topographic Helmet + Chrome Visor (Revealed inside Cursor Fluid Slice!) */}
        <mesh geometry={helmetGeo} material={paintedShellMaterial} />
        <mesh geometry={visorGeo} material={paintedVisorMaterial} />
      </group>
    </group>
  );
}

export function HeroHelmetSliceWebGL({ dockProgress }: { dockProgress: number }) {
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(undefined);

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.02, 3.35], fov: 36, near: 0.1, far: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      eventSource={eventSource}
      eventPrefix="client"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-4, 2, -2]} intensity={1.5} color="#D2FF00" />

      <Suspense fallback={null}>
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, -0.3, 0]}>
            <Lightformer
              intensity={4.2}
              rotation-x={Math.PI / 2}
              position={[0, 5, -2]}
              scale={[10, 3, 1]}
              color="#ffffff"
            />
            <Lightformer
              intensity={5}
              rotation-y={Math.PI / 2}
              position={[-5, 1, -1]}
              scale={[8, 2, 1]}
              color="#D2FF00"
            />
            <Lightformer
              intensity={2.8}
              position={[0, 0.8, 6]}
              scale={[6, 0.6, 1]}
              color="#ffffff"
            />
          </group>
        </Environment>

        <HelmetSliceScene dockProgress={dockProgress} />
      </Suspense>
    </Canvas>
  );
}
