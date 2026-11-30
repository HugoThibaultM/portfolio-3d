'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import {
  detectOptimalQuality,
  QUALITY_PROFILES,
  type QualityProfile,
} from './gpuQuality';
import { SplineCameraRig } from './SplineCameraRig';
import { AeroPrototypeCar } from './AeroPrototypeCar';
import { WindTunnelFlow } from './WindTunnelFlow';
import { RollingRoadFloor } from './RollingRoadFloor';

export function WindTunnelCanvas() {
  const [quality, setQuality] = useState<QualityProfile>(QUALITY_PROFILES.medium);
  const [webglSupported, setWebglSupported] = useState(true);
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(undefined);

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

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={quality.dpr}
        camera={{ position: [3.85, 1.28, 4.85], fov: 42, near: 0.1, far: 65 }}
        gl={{
          antialias: quality.tier !== 'low',
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        eventSource={eventSource}
        eventPrefix="client"
      >
        {/* Deep Wind-Tunnel Atmospheric Fog */}
        <fog attach="fog" args={['#050608', 6.5, 22]} />

        {/* Studio Anechoic Wind-Tunnel Lighting Rig */}
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 8, 5]} intensity={1.55} color="#f4f6fa" />
        <directionalLight position={[-6, 3, -5]} intensity={0.85} color="#00F0FF" />
        <pointLight position={[0, 1.6, 2.8]} intensity={1.2} distance={8} color="#FF5500" />

        <Suspense fallback={null}>
          <SplineCameraRig />
          <RollingRoadFloor />
          <AeroPrototypeCar />
          <WindTunnelFlow
            particleCount={quality.particleCount}
            ribbonCount={quality.ribbonCount}
          />

          {quality.enableBloom && (
            <EffectComposer multisampling={0} enableNormalPass={false}>
              <Bloom
                intensity={0.75}
                luminanceThreshold={0.42}
                luminanceSmoothing={0.65}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.2} darkness={0.62} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
