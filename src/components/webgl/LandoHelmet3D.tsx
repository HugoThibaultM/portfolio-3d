'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePitWallStore } from '@/store/usePitWallStore';

/**
 * Generates a high-resolution, organically smooth sculpted Formula 1 Helmet shell
 * (excluding the recessed visor window so the separate mirror-chrome visor sits flush inside).
 */
function createSculptedHelmetGeometry(uSteps = 128, vSteps = 96): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= vSteps; iv++) {
    const v = iv / vSteps; // 0 = bottom neck rim, 1 = top crown apex
    const phi = -Math.PI * 0.44 + v * Math.PI * 0.94; // -79 deg .. +90 deg
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    for (let iu = 0; iu <= uSteps; iu++) {
      const u = iu / uSteps;
      const theta = (u - 0.5) * Math.PI * 2.0; // -PI .. +PI (0 = +Z front nose)

      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Base aerodynamic ovoid proportions (sleek F1 front-to-back elongation)
      let rx = 0.84 * cosPhi;
      let rz = 0.98 * cosPhi;
      let y = sinPhi * 0.92;

      // Smooth aggressive Formula chin bar jutting forward at bottom front
      const chinFactor =
        Math.max(0, cosT) *
        Math.exp(-Math.pow((v - 0.22) / 0.18, 2.0)) *
        0.16;
      rz += chinFactor;

      // Sculpted aerodynamic rear ducktail spoiler at crown/back (-Z)
      const rearFactor =
        Math.max(0, -cosT) *
        Math.exp(-Math.pow((v - 0.62) / 0.2, 2.0)) *
        0.15;
      rz += rearFactor;

      // Subtle sculpted lower cheek-line flare
      const cheekFlare =
        Math.pow(Math.abs(sinT), 1.6) *
        Math.exp(-Math.pow((v - 0.26) / 0.16, 2.0)) *
        0.055;
      rx += cheekFlare;

      // Carve recessed visor bay on front face so chrome visor sits cleanly inside
      const inVisorVertical = Math.exp(-Math.pow((v - 0.49) / 0.12, 4.0));
      const inVisorHorizontal = smoothstepJS(0.28, 0.46, cosT);
      const visorRecess = inVisorVertical * inVisorHorizontal * 0.055;

      let x = sinT * rx;
      let z = cosT * rz;

      // Pull visor cavity inward slightly
      x *= 1 - visorRecess * 0.55;
      z -= visorRecess;

      // Taper bottom neck opening cleanly inward
      if (v < 0.08) {
        const neckT = (0.08 - v) / 0.08;
        x *= 1 - neckT * 0.14;
        z *= 1 - neckT * 0.12;
      }

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const rowStride = uSteps + 1;
  for (let iv = 0; iv < vSteps; iv++) {
    for (let iu = 0; iu < uSteps; iu++) {
      const a = iv * rowStride + iu;
      const b = a + 1;
      const c = (iv + 1) * rowStride + iu;
      const d = c + 1;

      indices.push(a, c, b);
      indices.push(b, c, d);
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
 * Generates the curved wrap-around Formula 1 Visor + upper Zylon strip.
 */
function createVisorGeometry(uSteps = 72, vSteps = 28): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= vSteps; iv++) {
    const v = iv / vSteps; // 0 bottom visor lip -> 1 top zylon brow
    const phi = -0.11 + v * 0.36;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    for (let iu = 0; iu <= uSteps; iu++) {
      const u = iu / uSteps;
      const theta = (u - 0.5) * 2.12; // ~121 deg wrap-around front aperture

      const rx = 0.825 * cosPhi;
      const rz = 0.975 * cosPhi + 0.025;
      const x = Math.sin(theta) * rx;
      const y = sinPhi * 0.91 - 0.01;
      const z = Math.cos(theta) * rz;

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
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function smoothstepJS(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function LandoHelmet3D() {
  const { size } = useThree();
  const rootGroupRef = useRef<THREE.Group>(null);
  const visorGroupRef = useRef<THREE.Group>(null);
  const orbitalRingRef = useRef<THREE.Mesh>(null);

  const helmetGeo = useMemo(() => createSculptedHelmetGeometry(128, 96), []);
  const visorGeo = useMemo(() => createVisorGeometry(72, 28), []);

  // Custom uniforms injected into PBR MeshPhysicalMaterial for authentic Lando Topographic Livery!
  const liveryUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uModeMix: { value: 0 }, // 0 = ON TRACK (#D2FF00 Volt Topographic), 1 = OFF TRACK (Titanium Data Contour)
    }),
    []
  );

  const shellMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#121214'),
      roughness: 0.24,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.65,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = liveryUniforms.uTime;
      shader.uniforms.uModeMix = liveryUniforms.uModeMix;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        varying vec3 vObjPos;
        `
      );

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vObjPos = position;
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uTime;
        uniform float uModeMix;
        varying vec3 vObjPos;

        // Smooth 3D organic wave field for Lando Norris style topographic helmet livery
        float topoField(vec3 p, float t) {
          float n = sin(p.x * 4.4 + sin(p.y * 3.7 + t * 0.25)) * 0.55;
          n += cos(p.y * 5.1 - sin(p.z * 4.2 - t * 0.18)) * 0.45;
          n += sin((p.x + p.z) * 6.3 + cos(p.y * 4.8)) * 0.32;
          return n;
        }
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        /* glsl */ `
        #include <color_fragment>
        float field = topoField(vObjPos, uTime);

        // Sharp organic topographic contour ribbons
        float contour = abs(fract(field * 2.45) - 0.5);
        float lineMask = 1.0 - smoothstep(0.035, 0.075, contour);

        // Bold Volt #D2FF00 accent islands + crisp contour lines
        float islandMask = smoothstep(0.58, 0.62, field);

        vec3 voltCol = vec3(0.824, 1.0, 0.0);     // #D2FF00 Signature Volt
        vec3 offTrackCol = vec3(0.88, 0.90, 0.94); // Brushed Titanium Data Silver
        vec3 activeAccent = mix(voltCol, offTrackCol, uModeMix);

        vec3 baseObsidian = mix(vec3(0.055, 0.055, 0.062), vec3(0.11, 0.115, 0.13), uModeMix);
        float pattern = clamp(lineMask * 0.95 + islandMask * 0.22, 0.0, 1.0);

        // Mask out inner recessed visor bay so cavity stays matte carbon
        float visorCavity = smoothstep(0.55, 0.82, vObjPos.z) * (1.0 - smoothstep(0.0, 0.36, abs(vObjPos.y - 0.02)));
        pattern *= (1.0 - visorCavity * 0.85);

        diffuseColor.rgb = mix(baseObsidian, activeAccent, pattern);
        `
      );
    };

    mat.customProgramCacheKey = () => 'lando-topo-helmet-v1';
    return mat;
  }, [liveryUniforms]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const store = usePitWallStore.getState();

    liveryUniforms.uTime.value = t;
    const targetMode = store.trackMode === 'off-track' ? 1.0 : 0.0;
    liveryUniforms.uModeMix.value = THREE.MathUtils.damp(
      liveryUniforms.uModeMix.value,
      targetMode,
      4.5,
      dt
    );

    if (!rootGroupRef.current) return;

    const scroll = store.scrollProgress;
    const isDesktop = size.width >= 960;

    // Scroll-linked Hero Focal Transform (inspired directly by landonorris.com):
    // Centered & monumental in Hero -> glides right & turns in profile -> scales gracefully in deep sections
    const heroWeight = 1 - THREE.MathUtils.smoothstep(scroll, 0.0, 0.16);
    const targetX = isDesktop
      ? THREE.MathUtils.lerp(1.55, 0.0, heroWeight)
      : 0.0;
    const targetY = THREE.MathUtils.lerp(-0.15, -0.02, heroWeight) + Math.sin(t * 1.6) * 0.035;
    const baseScale = isDesktop ? 1.26 : 0.98;
    const targetScale = baseScale * THREE.MathUtils.lerp(0.76, 1.0, heroWeight);

    rootGroupRef.current.position.x = THREE.MathUtils.damp(
      rootGroupRef.current.position.x,
      targetX + state.pointer.x * 0.18,
      4.5,
      dt
    );
    rootGroupRef.current.position.y = THREE.MathUtils.damp(
      rootGroupRef.current.position.y,
      targetY + state.pointer.y * 0.12,
      4.5,
      dt
    );

    const s = THREE.MathUtils.damp(rootGroupRef.current.scale.x, targetScale, 4.5, dt);
    rootGroupRef.current.scale.setScalar(s);

    // Interactive cursor tilt + full sculptural rotation across page scroll
    const targetRotY =
      -0.32 + state.pointer.x * 0.48 + scroll * Math.PI * 1.65 + Math.sin(t * 0.5) * 0.08;
    const targetRotX = 0.08 - state.pointer.y * 0.28;
    const targetRotZ = -state.pointer.x * 0.08;

    rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
      rootGroupRef.current.rotation.y,
      targetRotY,
      5.0,
      dt
    );
    rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
      rootGroupRef.current.rotation.x,
      targetRotX,
      5.0,
      dt
    );
    rootGroupRef.current.rotation.z = THREE.MathUtils.damp(
      rootGroupRef.current.rotation.z,
      targetRotZ,
      5.0,
      dt
    );

    // Subtle interactive "Visor / Helmet Slice" articulation on pointer proximity
    if (visorGroupRef.current) {
      const pointerHover = Math.max(0, 1 - Math.hypot(state.pointer.x, state.pointer.y));
      const targetVisorLift = pointerHover * -0.14 + (store.trackMode === 'off-track' ? -0.18 : 0);
      visorGroupRef.current.rotation.x = THREE.MathUtils.damp(
        visorGroupRef.current.rotation.x,
        targetVisorLift,
        6.0,
        dt
      );
    }

    if (orbitalRingRef.current) {
      orbitalRingRef.current.rotation.z = t * 0.22;
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* 1. SCULPTED TOPOGRAPHIC F1 HELMET SHELL */}
      <mesh geometry={helmetGeo} material={shellMaterial} />

      {/* Inner Dark Padded Cockpit Liner Sphere */}
      <mesh scale={[0.77, 0.84, 0.89]}>
        <sphereGeometry args={[1, 48, 36]} />
        <meshStandardMaterial color="#09090b" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Bottom Carbon HANS Collar Trim Ring */}
      <mesh position={[0, -0.78, -0.02]} rotation={[Math.PI / 2 + 0.08, 0, 0]}>
        <torusGeometry args={[0.56, 0.048, 20, 64]} />
        <meshStandardMaterial color="#18181b" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* 2. ARTICULATED MIRROR-CHROME VOLT IRIDIUM VISOR */}
      <group ref={visorGroupRef} position={[0, 0.05, 0]}>
        <mesh geometry={visorGeo} position={[0, -0.05, 0.018]}>
          <meshPhysicalMaterial
            color="#d2ff00"
            emissive="#1a2200"
            emissiveIntensity={0.22}
            metalness={0.96}
            roughness={0.05}
            clearcoat={1.0}
            clearcoatRoughness={0.03}
            iridescence={0.9}
            iridescenceIOR={1.55}
            envMapIntensity={2.3}
          />
        </mesh>

        {/* Top Visor Zylon Brand Brow Strip (#D2FF00 Volt with dark trim) */}
        <mesh position={[0, 0.21, 0.89]} rotation={[0.16, 0, 0]}>
          <boxGeometry args={[0.74, 0.048, 0.03]} />
          <meshStandardMaterial color="#D2FF00" roughness={0.25} metalness={0.2} />
        </mesh>

        {/* Left & Right CNC Aluminum Visor Hinge Pivots */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.74, 0.03, 0.34]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.055, 0.055, 0.04, 24]} />
            <meshStandardMaterial color="#D2FF00" metalness={0.85} roughness={0.18} />
          </mesh>
        ))}
      </group>

      {/* 3. SUBTLE ARCHITECTURAL VOLT ORBITAL HALO RING */}
      <mesh ref={orbitalRingRef} rotation={[Math.PI * 0.42, 0.22, 0]}>
        <torusGeometry args={[1.42, 0.0035, 12, 128]} />
        <meshBasicMaterial color="#D2FF00" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}
