'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { TrackSessionId } from '@/store/usePitWallStore';

/**
 * 3D Real Elevation & Curvature Track Control Points for Hugo's 4 real track sessions:
 * Jarama (uphill Bugatti/Monza), Silverstone GP (fast Copse/Maggotts/Becketts),
 * Ivalo Frozen Lake (wide drifting sweepers), and Monaco GP (Sainte Dévote -> Casino climb).
 */
const TRACK_SPLINE_DATA: Record<
  TrackSessionId,
  { points: [number, number, number][]; color: string; accent: string }
> = {
  jarama: {
    color: '#FF4D00',
    accent: '#38BDF8',
    points: [
      [-1.7, -0.05, 0.9],
      [-0.2, -0.02, 0.98],
      [1.35, 0.05, 0.85],
      [1.82, 0.14, 0.25],
      [1.25, 0.28, -0.2],
      [0.45, 0.36, -0.05],
      [0.18, 0.42, -0.68],
      [-0.78, 0.26, -0.95],
      [-1.62, 0.08, -0.58],
      [-1.95, -0.02, 0.22],
    ],
  },
  silverstone: {
    color: '#38BDF8',
    accent: '#FF4D00',
    points: [
      [-1.85, 0.0, 0.6],
      [-0.65, 0.03, 1.05],
      [0.75, 0.06, 0.92],
      [1.78, 0.04, 0.45],
      [1.92, 0.02, -0.35],
      [0.95, 0.05, -0.68],
      [0.32, 0.08, -1.02],
      [-0.85, 0.04, -0.82],
      [-1.55, 0.02, -0.25],
    ],
  },
  ivalo: {
    color: '#7DD3FC',
    accent: '#FF4D00',
    points: [
      [-1.6, 0.0, 0.75],
      [-0.75, 0.02, 1.1],
      [0.15, 0.0, 0.45],
      [0.95, 0.02, 0.95],
      [1.85, 0.0, 0.25],
      [1.35, -0.02, -0.78],
      [0.25, 0.0, -0.45],
      [-0.75, -0.02, -0.95],
      [-1.8, 0.0, -0.2],
    ],
  },
  monaco: {
    color: '#FF4D00',
    accent: '#F4F5F7',
    points: [
      [-1.9, -0.1, 0.65],
      [-0.8, 0.08, 0.85],
      [0.3, 0.35, 0.75],
      [1.55, 0.44, 0.45],
      [1.85, 0.16, -0.25],
      [0.95, -0.06, -0.72],
      [-0.3, -0.08, -0.58],
      [-1.25, -0.1, -0.85],
      [-1.85, -0.12, -0.15],
    ],
  },
};

function ExtrudedCircuitMesh({ trackId }: { trackId: TrackSessionId }) {
  const groupRef = useRef<THREE.Group>(null);
  const sparkRef = useRef<THREE.Mesh>(null);
  const ghostSparkRef = useRef<THREE.Mesh>(null);
  const orbitT = useRef(0);

  const spec = TRACK_SPLINE_DATA[trackId];

  const { curve, tubeGeo, haloGeo } = useMemo(() => {
    const vectors = spec.points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const c = new THREE.CatmullRomCurve3(vectors, true, 'catmullrom', 0.5);
    return {
      curve: c,
      tubeGeo: new THREE.TubeGeometry(c, 160, 0.055, 16, true),
      haloGeo: new THREE.TubeGeometry(c, 160, 0.11, 12, true),
    };
  }, [spec]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    orbitT.current = (orbitT.current + dt * 0.14) % 1;

    // Move live Real Optimized spark & Sim Baseline ghost spark around the 3D circuit!
    if (sparkRef.current) {
      const p = curve.getPointAt(orbitT.current);
      sparkRef.current.position.copy(p);
    }
    if (ghostSparkRef.current) {
      const pGhost = curve.getPointAt((orbitT.current + 0.96) % 1);
      ghostSparkRef.current.position.copy(pGhost);
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        t * 0.18 + state.pointer.x * 0.55,
        4,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.58 - state.pointer.y * 0.28,
        4,
        dt
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.58, 0, 0]}>
      {/* Base holographic telemetry grid plane beneath the 3D circuit */}
      <gridHelper args={[5.4, 18, '#1E293B', '#111827']} position={[0, -0.35, 0]} />

      {/* Outer Translucent Aerodynamic Glow Halo */}
      <mesh geometry={haloGeo}>
        <meshBasicMaterial color={spec.color} transparent opacity={0.14} />
      </mesh>

      {/* Main Extruded Metallic 3D Circuit Ribbon */}
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial
          color={spec.color}
          emissive={spec.color}
          emissiveIntensity={0.65}
          metalness={0.65}
          roughness={0.22}
        />
      </mesh>

      {/* Live Orbiting Real Telemetry Spark */}
      <mesh ref={sparkRef}>
        <sphereGeometry args={[0.115, 20, 20]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Trailing Sim Baseline Ghost Marker */}
      <mesh ref={ghostSparkRef}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color={spec.accent} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

export function Circuits3DWebGL({ trackId }: { trackId: TrackSessionId }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '150px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="h-[340px] w-full sm:h-[420px]" data-cursor="interactive">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.6]}
        camera={{ position: [0, 1.35, 4.1], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 4]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-3, 2, 2]} intensity={1.2} color="#FF4D00" />
        <ExtrudedCircuitMesh trackId={trackId} />
      </Canvas>
    </div>
  );
}
