'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Original Hugo Thibault 3D Centerpiece:
 * A sculpted aerodynamic carbon-titanium racing form surrounded by 3 orbital telemetry rings
 * and 420 laminar airflow particles. Moving the cursor sweeps a live FLIR THERMAL & CFD
 * PRESSURE LENS across the 3D surface (Arctic Blue #38BDF8 -> Signal Orange #FF4D00 -> White-Hot)!
 */
function buildAeroCoreGeometry(uSteps = 112, vSteps = 84): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= vSteps; iv++) {
    const v = iv / vSteps;
    const phi = -Math.PI * 0.44 + v * Math.PI * 0.94;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    for (let iu = 0; iu <= uSteps; iu++) {
      const u = iu / uSteps;
      const theta = (u - 0.5) * Math.PI * 2.0;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Sculpted wind-tunnel teardrop / motorsport helmet aero monolith
      let rx = 0.86 * cosPhi;
      let rz = 1.06 * cosPhi;
      const y = sinPhi * 0.88;

      // Forward aerodynamic splitter lip
      rz += Math.max(0, cosT) * Math.exp(-Math.pow((v - 0.25) / 0.17, 2)) * 0.22;
      // Extended rear CFD teardrop wake tail
      rz += Math.max(0, -cosT) * Math.exp(-Math.pow((v - 0.56) / 0.22, 2)) * 0.34;
      // Side Venturi sculptural undercut
      rx += Math.pow(Math.abs(sinT), 1.8) * Math.exp(-Math.pow((v - 0.32) / 0.16, 2)) * 0.08;

      const x = sinT * rx;
      const z = cosT * rz;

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

function ThermalAeroScene({ morph }: { morph: number }) {
  const { size, gl } = useThree();
  const sculptureRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const aeroGeo = useMemo(() => buildAeroCoreGeometry(112, 84), []);

  // 5-node damped cursor trail for smooth FLIR thermal lens sweep
  const trail = useMemo(
    () => Array.from({ length: 5 }, () => new THREE.Vector2(0, 0)),
    []
  );

  const thermalUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1280, 800) },
      uTrail: { value: trail },
      uMorph: { value: 0 },
    }),
    [trail]
  );

  // PBR Brushed Carbon-Titanium Material enhanced with Live FLIR Thermal & CFD Pressure Cursor Lens!
  const aeroMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#131720'),
      roughness: 0.22,
      metalness: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.9,
    });

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, thermalUniforms);

      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLocalP;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocalP = position;');

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          uniform float uTime;
          uniform vec2 uResolution;
          uniform vec2 uTrail[5];
          uniform float uMorph;
          varying vec3 vLocalP;

          float sdSeg(vec2 p, vec2 a, vec2 b) {
            vec2 pa = p - a, ba = b - a;
            float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
            return length(pa - ba * h);
          }

          float smin(float a, float b, float k) {
            float h = max(k - abs(a - b), 0.0) / k;
            return min(a, b) - h * h * k * 0.25;
          }

          // FLIR Motorsport CFD Pressure Color Ramp (Midnight -> Arctic Ice -> Signal Orange -> White Hot)
          vec3 flirThermal(float t) {
            vec3 c0 = vec3(0.04, 0.08, 0.16);
            vec3 c1 = vec3(0.22, 0.74, 0.97); // #38BDF8 Arctic Ice
            vec3 c2 = vec3(1.00, 0.30, 0.00); // #FF4D00 Signal Orange
            vec3 c3 = vec3(1.00, 0.94, 0.80); // Peak Downforce Hot
            if (t < 0.38) return mix(c0, c1, t / 0.38);
            if (t < 0.78) return mix(c1, c2, (t - 0.38) / 0.40);
            return mix(c2, c3, (t - 0.78) / 0.22);
          }
          `
        )
        .replace(
          '#include <color_fragment>',
          /* glsl */ `
          #include <color_fragment>
          vec2 uv = (gl_FragCoord.xy / max(vec2(1.0), uResolution)) * 2.0 - 1.0;
          float aspect = uResolution.x / max(1.0, uResolution.y);
          vec2 p = vec2(uv.x * aspect, uv.y);

          float d = 10.0;
          for (int i = 0; i < 4; i++) {
            vec2 a = vec2(uTrail[i].x * aspect, uTrail[i].y);
            vec2 b = vec2(uTrail[i + 1].x * aspect, uTrail[i + 1].y);
            d = smin(d, sdSeg(p, a, b), 0.22);
          }

          float lensRadius = mix(0.38, 0.55, uMorph);
          float thermalMask = 1.0 - smoothstep(lensRadius - 0.08, lensRadius + 0.04, d);

          // Aerodynamic pressure field across the sculpted body
          float aeroPressure = sin(vLocalP.z * 3.2 - uTime * 2.2) * 0.35 + cos(vLocalP.y * 4.5 + vLocalP.x * 2.0) * 0.3 + 0.52;
          float isoLine = smoothstep(0.92, 0.99, abs(sin(vLocalP.z * 22.0 - uTime * 3.0)));

          // Base sleek carbon weave + subtle Signal Orange apex pinstripe
          float weave = sin(vLocalP.x * 85.0) * sin(vLocalP.z * 85.0) * 0.012;
          vec3 carbon = vec3(0.065, 0.08, 0.115) + weave;
          float centerStripe = smoothstep(0.045, 0.015, abs(vLocalP.x)) * step(0.1, vLocalP.y);
          carbon = mix(carbon, vec3(1.0, 0.30, 0.0), centerStripe * 0.85);

          vec3 flir = flirThermal(clamp(aeroPressure, 0.0, 1.0)) + vec3(1.0, 0.45, 0.15) * isoLine * 0.55;
          diffuseColor.rgb = mix(carbon, flir, thermalMask);
          `
        );
    };

    mat.customProgramCacheKey = () => 'ht-thermal-aero-v1';
    return mat;
  }, [thermalUniforms]);

  // 420 GPU-friendly Laminar Wind-Tunnel Particles
  const particleGeo = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const rad = 1.45 + Math.random() * 1.65;
      positions[i3] = Math.cos(angle) * rad;
      positions[i3 + 1] = (Math.random() - 0.5) * 2.4;
      positions[i3 + 2] = Math.sin(angle) * rad;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const dpr = gl.getPixelRatio();

    thermalUniforms.uResolution.value.set(size.width * dpr, size.height * dpr);
    thermalUniforms.uTime.value = t;
    thermalUniforms.uMorph.value = THREE.MathUtils.damp(thermalUniforms.uMorph.value, morph, 5, dt);

    // Cursor tracking or smooth autonomous aerodynamic thermal sweep when idle
    const idle = Math.hypot(state.pointer.x, state.pointer.y) < 0.02;
    const tx = idle ? Math.sin(t * 1.15) * 0.45 : state.pointer.x;
    const ty = idle ? Math.cos(t * 1.65) * 0.22 : state.pointer.y;

    trail[0].x = THREE.MathUtils.damp(trail[0].x, tx, 13, dt);
    trail[0].y = THREE.MathUtils.damp(trail[0].y, ty, 13, dt);
    for (let i = 1; i < trail.length; i++) {
      const k = Math.max(3.5, 11 - i * 1.8);
      trail[i].x = THREE.MathUtils.damp(trail[i].x, trail[i - 1].x, k, dt);
      trail[i].y = THREE.MathUtils.damp(trail[i].y, trail[i - 1].y, k, dt);
    }

    if (sculptureRef.current) {
      const targetRotY = -0.52 + state.pointer.x * 0.48 + morph * Math.PI * 0.9 + Math.sin(t * 0.45) * 0.08;
      const targetRotX = 0.14 - state.pointer.y * 0.26;
      const targetScale = THREE.MathUtils.lerp(1.06, 0.78, morph);

      sculptureRef.current.rotation.y = THREE.MathUtils.damp(sculptureRef.current.rotation.y, targetRotY, 4.5, dt);
      sculptureRef.current.rotation.x = THREE.MathUtils.damp(sculptureRef.current.rotation.x, targetRotX, 4.5, dt);
      sculptureRef.current.position.y = Math.sin(t * 1.5) * 0.04;
      const s = THREE.MathUtils.damp(sculptureRef.current.scale.x, targetScale, 5, dt);
      sculptureRef.current.scale.setScalar(s);
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.35;
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * -0.28;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.22;
    if (particlesRef.current) particlesRef.current.rotation.y = t * 0.14;
  });

  return (
    <group ref={sculptureRef}>
      {/* Main Sculpted Carbon-Titanium Aero Core with Live FLIR Thermal Cursor Lens */}
      <mesh geometry={aeroGeo} material={aeroMaterial} />

      {/* Mirrored Arctic-Chrome Visor Accent Arc */}
      <mesh position={[0, 0.08, 0.56]} rotation={[0.06, 0, 0]} scale={[0.84, 0.32, 0.58]}>
        <sphereGeometry args={[0.92, 48, 24, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.35, Math.PI * 0.3]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          metalness={1.0}
          roughness={0.04}
          clearcoat={1.0}
          iridescence={0.85}
          envMapIntensity={2.6}
        />
      </mesh>

      {/* 3 Counter-Rotating Precision Telemetry Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.44, 0.28, 0]}>
        <torusGeometry args={[1.48, 0.008, 16, 128]} />
        <meshBasicMaterial color="#FF4D00" transparent opacity={0.78} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI * 0.36, -0.42, 0]}>
        <torusGeometry args={[1.72, 0.005, 16, 128]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[Math.PI * 0.12, 0.65, 0.25]}>
        <torusGeometry args={[1.95, 0.0035, 12, 128]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.3} />
      </mesh>

      {/* Orbiting Laminar Telemetry Micro-Particles */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#FF4D00"
          size={0.028}
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function HeroAeroSculptureWebGL({ morph }: { morph: number }) {
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(undefined);

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.04, 4.1], fov: 36, near: 0.1, far: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      eventSource={eventSource}
      eventPrefix="client"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-5, 2, -2]} intensity={1.6} color="#FF4D00" />
      <directionalLight position={[3, -3, -4]} intensity={1.3} color="#38BDF8" />

      <Suspense fallback={null}>
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, -0.25, 0]}>
            <Lightformer
              intensity={4}
              rotation-x={Math.PI / 2}
              position={[0, 5, -2]}
              scale={[10, 3, 1]}
              color="#ffffff"
            />
            <Lightformer
              intensity={4.5}
              rotation-y={Math.PI / 2}
              position={[-5, 1, -1]}
              scale={[8, 2, 1]}
              color="#FF4D00"
            />
            <Lightformer
              intensity={3.5}
              rotation-y={-Math.PI / 2}
              position={[5, 1, 1]}
              scale={[8, 2, 1]}
              color="#38BDF8"
            />
          </group>
        </Environment>

        <ThermalAeroScene morph={morph} />
      </Suspense>
    </Canvas>
  );
}
