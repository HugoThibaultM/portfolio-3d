'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import {
  detectOptimalQuality,
  QUALITY_PROFILES,
  type QualityProfile,
} from './gpuQuality';
import { LandoHelmet3D } from './LandoHelmet3D';
import { usePitWallStore } from '@/store/usePitWallStore';

export function WindTunnelCanvas() {
  const [quality, setQuality] = useState<QualityProfile>(QUALITY_PROFILES.medium);
  const [webglSupported, setWebglSupported] = useState(true);
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(undefined);
  const activeSector = usePitWallStore((s) => s.activeSector);

  useEffect(() => {
    setEventSource(document.body);
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    detectOptimalQuality().then(setQuality);
  }, []);

  if (!webglSupported) return null;

  // Dim 3D layer cleanly during light-bone (#about) and volt (#contact) full-bleed editorial sections
  const isLightEditorialSection =
    activeSector === 'about' || activeSector === 'contact';

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[5] overflow-hidden transition-opacity duration-700 ${
        isLightEditorialSection ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <Canvas
        dpr={quality.dpr}
        camera={{ position: [0, 0.05, 4.15], fov: 36, near: 0.1, far: 40 }}
        gl={{
          antialias: quality.tier !== 'low',
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        eventSource={eventSource}
        eventPrefix="client"
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-5, 2, -3]} intensity={1.4} color="#D2FF00" />

        <Suspense fallback={null}>
          {/* Procedural Cinema4D / Octane Studio Softbox Environment for liquid-chrome visor reflections */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 4, -0.3, 0]}>
              {/* Overhead studio key softbox */}
              <Lightformer
                intensity={4}
                rotation-x={Math.PI / 2}
                position={[0, 5, -2]}
                scale={[10, 3, 1]}
                color="#ffffff"
              />
              {/* Signature Volt #D2FF00 aggressive rim lightformer */}
              <Lightformer
                intensity={5}
                rotation-y={Math.PI / 2}
                position={[-5, 1, -1]}
                scale={[8, 2, 1]}
                color="#D2FF00"
              />
              {/* Cool studio fill strip */}
              <Lightformer
                intensity={2.5}
                rotation-y={-Math.PI / 2}
                position={[6, 1, 1]}
                scale={[8, 2.5, 1]}
                color="#f3f3ee"
              />
              {/* Front horizon reflection strip across the curved visor */}
              <Lightformer
                intensity={2.2}
                position={[0, 0.8, 6]}
                scale={[6, 0.6, 1]}
                color="#ffffff"
              />
            </group>
          </Environment>

          <LandoHelmet3D />

          {quality.enableBloom && (
            <EffectComposer multisampling={0} enableNormalPass={false}>
              <Bloom
                intensity={0.42}
                luminanceThreshold={0.72}
                luminanceSmoothing={0.5}
                mipmapBlur
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
