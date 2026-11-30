'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePitWallStore } from '@/store/usePitWallStore';

const floorVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const floorFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uDistance;
  uniform vec3 uAccentColor;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Rolling-road coordinates moving backward (-Z) at wind-tunnel airspeed
    vec2 coord = vWorldPos.xz;
    coord.y -= uDistance;

    // Primary 1.0m telemetry grid + fine 0.25m sub-grid
    vec2 gridMajor = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float lineMajor = min(gridMajor.x, gridMajor.y);
    float majorAlpha = 1.0 - min(lineMajor, 1.0);

    vec2 gridMinor = abs(fract(coord * 4.0 - 0.5) - 0.5) / fwidth(coord * 4.0);
    float lineMinor = min(gridMinor.x, gridMinor.y);
    float minorAlpha = (1.0 - min(lineMinor, 1.0)) * 0.28;

    // Central wind-tunnel laser spine along X = 0
    float centerSpine = smoothstep(0.035, 0.0, abs(vWorldPos.x));

    // Under-chassis aerodynamic Venturi suction shadow + glow ring
    float carFootprint = length(vWorldPos.xz * vec2(1.15, 0.42));
    float underbodyShadow = smoothstep(0.35, 2.2, carFootprint);
    float venturiGlow = smoothstep(2.4, 0.7, carFootprint) * 0.16;

    // Radial fade into anechoic carbon horizon
    float dist = length(vWorldPos.xz);
    float radialFade = 1.0 - smoothstep(4.5, 18.0, dist);

    vec3 gridCol = mix(vec3(0.12, 0.16, 0.22), uAccentColor, centerSpine * 0.85);
    float alpha = (majorAlpha * 0.22 + minorAlpha + centerSpine * 0.38 + venturiGlow) * radialFade * underbodyShadow;

    vec3 finalColor = gridCol + uAccentColor * venturiGlow * 1.4;
    gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 0.65));
  }
`;

export function RollingRoadFloor() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const distanceRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistance: { value: 0 },
      uAccentColor: { value: new THREE.Color('#FF5500') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!matRef.current) return;
    const store = usePitWallStore.getState();
    const dt = Math.min(delta, 0.05);

    // Base wind-tunnel rolling-road speed (6.5 m/s) + dynamic scroll boost
    const tunnelSpeed = 6.5 + (store.scrollVelocityKmh / 340) * 18.0;
    distanceRef.current += dt * tunnelSpeed;

    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uDistance.value = distanceRef.current;

    // Subtle hue shift by active track session when inside Sim-to-Real
    const targetHex =
      store.activeSector === 'sim-to-real' && store.activeTrackId === 'ivalo'
        ? '#00F0FF'
        : '#FF5500';
    matRef.current.uniforms.uAccentColor.value.lerp(new THREE.Color(targetHex), dt * 4);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.52, 0]}>
      <planeGeometry args={[42, 42, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={floorVertexShader}
        fragmentShader={floorFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
