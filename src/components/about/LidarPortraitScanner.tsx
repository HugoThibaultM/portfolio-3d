'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Scan, Radio } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getDictionary } from '@/i18n';
import { usePitWallStore } from '@/store/usePitWallStore';
import { playTactileClick } from '@/lib/pitWallAudio';

export type LidarScanMode = 0 | 1 | 2; // 0: LiDAR Cloud, 1: Thermal IR, 2: CAD Contour

const lidarVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScanY;
  uniform float uMode;
  uniform float uUsePhoto;
  uniform sampler2D uPhotoTex;
  uniform vec2 uPointer;

  attribute vec2 aGridUv;
  attribute float aPartId; // 0: shell, 1: visor, 2: aero chin/spoiler, 3: collar

  varying float vDepth;
  varying float vPartId;
  varying float vScanGlow;
  varying float vLum;
  varying vec2 vUv;

  void main() {
    vUv = aGridUv;
    vPartId = aPartId;

    vec3 pos = position;
    float lum = 0.55;

    // Automatic switch: if Hugo's real portrait photo is configured in SITE_CONFIG, extrude real 3D photo depth!
    if (uUsePhoto > 0.5) {
      vec4 tex = texture2D(uPhotoTex, aGridUv);
      lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
      float vignette = smoothstep(0.52, 0.18, length(aGridUv - 0.5));
      pos = vec3(
        (aGridUv.x - 0.5) * 2.15,
        (aGridUv.y - 0.5) * 2.45,
        (lum - 0.35) * 0.85 * vignette
      );
      vPartId = lum > 0.6 ? 1.0 : 0.0;
    } else {
      lum = clamp((pos.z + 0.85) / 1.7, 0.0, 1.0);
    }

    vLum = lum;

    // Interactive cursor magnetic depth ripple
    vec2 cursorWorld = uPointer * vec2(1.05, 1.15);
    float distCursor = length(pos.xy - cursorWorld);
    float ripple = exp(-distCursor * distCursor * 3.8) * 0.16;
    pos.z += ripple * sin(uTime * 6.0 - distCursor * 8.0) + ripple * 0.55;

    // Horizontal LiDAR elevation scan bar
    float scanDist = abs(pos.y - uScanY);
    vScanGlow = smoothstep(0.14, 0.0, scanDist);
    pos.z += vScanGlow * 0.045;

    vDepth = pos.z;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float basePt = uMode > 1.5 ? 2.1 : 2.6;
    gl_PointSize = clamp((basePt + vScanGlow * 1.8) * (3.6 / max(1.0, -mvPos.z)), 1.2, 6.5);
  }
`;

const lidarFragmentShader = /* glsl */ `
  uniform float uMode;
  uniform vec3 uPapaya;
  uniform vec3 uLidar;

  varying float vDepth;
  varying float vPartId;
  varying float vScanGlow;
  varying float vLum;
  varying vec2 vUv;

  vec3 thermalRamp(float t) {
    vec3 c0 = vec3(0.04, 0.07, 0.24);
    vec3 c1 = vec3(0.52, 0.08, 0.58);
    vec3 c2 = vec3(1.00, 0.33, 0.00);
    vec3 c3 = vec3(1.00, 0.92, 0.55);
    if (t < 0.33) return mix(c0, c1, t / 0.33);
    if (t < 0.72) return mix(c1, c2, (t - 0.33) / 0.39);
    return mix(c2, c3, (t - 0.72) / 0.28);
  }

  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float r = length(pc);
    if (r > 0.5) discard;

    float softDot = smoothstep(0.5, 0.12, r);
    float normZ = clamp((vDepth + 0.75) / 1.55, 0.0, 1.0);

    vec3 col = vec3(0.0);
    float alpha = 0.82 * softDot;

    if (uMode < 0.5) {
      // MODE 0: LIDAR POINT CLOUD (Cyan Visor + Papaya/Titanium Aero Shell)
      if (abs(vPartId - 1.0) < 0.2) {
        col = mix(uLidar, vec3(0.85, 0.98, 1.0), 0.35);
      } else if (abs(vPartId - 2.0) < 0.2) {
        col = uPapaya * 1.15;
      } else {
        col = mix(vec3(0.22, 0.30, 0.42), uLidar, normZ * 0.78);
        col = mix(col, uPapaya, smoothstep(0.68, 0.98, normZ) * 0.55);
      }
    } else if (uMode < 1.5) {
      // MODE 1: FLIR THERMAL IR MAP
      float heat = clamp(normZ * 0.78 + (abs(vPartId - 1.0) < 0.2 ? 0.22 : 0.0), 0.0, 1.0);
      col = thermalRamp(heat);
    } else {
      // MODE 2: CAD TOPOGRAPHIC CONTOUR SLICES
      float iso = abs(fract(vDepth * 14.0) - 0.5);
      float band = smoothstep(0.24, 0.03, iso);
      col = mix(vec3(0.08, 0.14, 0.22), uLidar, band);
      col = mix(col, uPapaya, smoothstep(0.2, 0.0, abs(fract(vDepth * 3.5) - 0.5)) * 0.75);
      alpha *= 0.32 + band * 0.68;
    }

    // Add bright laser scan highlight
    col += mix(uLidar, uPapaya, 0.45) * vScanGlow * 1.25;

    gl_FragColor = vec4(col, clamp(alpha + vScanGlow * 0.25, 0.0, 0.98));
  }
`;

function LidarHologramPoints({ mode }: { mode: LidarScanMode }) {
  const groupRef = useRef<THREE.Group>(null);

  // Build 18,432 (144 x 128) procedural FIA Formula 1 Aero Helmet + Visor + Collar points!
  const geometry = useMemo(() => {
    const cols = 144;
    const rows = 128;
    const count = cols * rows;

    const positions = new Float32Array(count * 3);
    const gridUvs = new Float32Array(count * 2);
    const partIds = new Float32Array(count);

    let idx3 = 0;
    let idx2 = 0;

    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1); // 0 bottom (HANS collar) -> 1 top crown
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const theta = (u - 0.5) * Math.PI * 1.65; // -148 deg .. +148 deg front-facing wrap

        let x = 0;
        let y = 0;
        let z = 0;
        let partId = 0; // 0: carbon shell, 1: iridium visor, 2: papaya chin/spoiler accent, 3: collar

        if (v < 0.16) {
          // HANS Carbon Neck Collar Base
          const collarT = v / 0.16;
          const radX = THREE.MathUtils.lerp(0.86, 0.62, collarT);
          const radZ = THREE.MathUtils.lerp(0.78, 0.66, collarT);
          x = Math.sin(theta) * radX;
          z = Math.cos(theta) * radZ - 0.05;
          y = -0.96 + collarT * 0.24;
          partId = 3;
        } else {
          // Sculpted FIA Formula Helmet Shell (v: 0.16 .. 1.0)
          const hv = (v - 0.16) / 0.84; // 0 chin -> 1 crown
          const phi = (hv - 0.46) * Math.PI * 0.94;

          const cosPhi = Math.cos(phi);
          const sinPhi = Math.sin(phi);

          // Aerodynamic elongated front-to-back Formula helmet proportions
          let rx = 0.72 * cosPhi;
          let rz = 0.84 * cosPhi;
          let py = sinPhi * 0.84 + 0.06;

          // Aggressive Formula chin-bar forward projection
          if (hv < 0.36 && Math.abs(theta) < 0.85) {
            const chinBoost = (1 - hv / 0.36) * Math.cos(theta * 1.4) * 0.16;
            rz += chinBoost;
            partId = hv < 0.24 ? 2 : 0;
          }

          // Recessed Curved Visor Aperture (hv: 0.36 .. 0.64, front arc)
          if (hv >= 0.36 && hv <= 0.64 && Math.abs(theta) < 1.02) {
            rx *= 0.965;
            rz *= 0.975;
            partId = 1;
          }

          // Rear Aero Top Spoiler Fin
          if (hv > 0.62 && Math.abs(theta) > 1.85) {
            rz += 0.12;
            partId = 2;
          }

          x = Math.sin(theta) * rx;
          z = Math.cos(theta) * rz;
          y = py;
        }

        positions[idx3] = x;
        positions[idx3 + 1] = y;
        positions[idx3 + 2] = z;
        idx3 += 3;

        gridUvs[idx2] = u;
        gridUvs[idx2 + 1] = v;
        idx2 += 2;

        partIds[r * cols + c] = partId;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aGridUv', new THREE.BufferAttribute(gridUvs, 2));
    geo.setAttribute('aPartId', new THREE.BufferAttribute(partIds, 1));
    return geo;
  }, []);

  const shaderMaterial = useMemo(() => {
    const dummyData = new Uint8Array([128, 128, 128, 255]);
    const fallbackTex = new THREE.DataTexture(dummyData, 1, 1);
    fallbackTex.needsUpdate = true;

    return new THREE.ShaderMaterial({
      vertexShader: lidarVertexShader,
      fragmentShader: lidarFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uScanY: { value: 0 },
        uMode: { value: 0 },
        uUsePhoto: { value: 0 },
        uPhotoTex: { value: fallbackTex },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPapaya: { value: new THREE.Color('#FF5500') },
        uLidar: { value: new THREE.Color('#00F0FF') },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  // Automatically load Hugo's portrait photo when SITE_CONFIG.portraitImageUrl is populated!
  useEffect(() => {
    const url = SITE_CONFIG.portraitImageUrl;
    if (!url) {
      shaderMaterial.uniforms.uUsePhoto.value = 0;
      return;
    }

    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (tex) => {
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        shaderMaterial.uniforms.uPhotoTex.value = tex;
        shaderMaterial.uniforms.uUsePhoto.value = 1;
      },
      undefined,
      () => {
        shaderMaterial.uniforms.uUsePhoto.value = 0;
      }
    );
  }, [shaderMaterial]);

  useEffect(() => {
    shaderMaterial.uniforms.uMode.value = mode;
  }, [mode, shaderMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    shaderMaterial.uniforms.uTime.value = t;
    shaderMaterial.uniforms.uScanY.value = Math.sin(t * 1.45) * 1.02;
    shaderMaterial.uniforms.uPointer.value.lerp(state.pointer, 1 - Math.exp(-8 * dt));

    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.42 + Math.sin(t * 0.55) * 0.14;
      const targetRotX = -state.pointer.y * 0.24 + 0.06;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY,
        5,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        5,
        dt
      );
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry} material={shaderMaterial} />
    </group>
  );
}

export function LidarPortraitScanner() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const dict = getDictionary(locale);

  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<LidarScanMode>(0);
  const [inView, setInView] = useState(false);

  // Zero-GPU idle optimization: pause canvas frameloop whenever scrolled out of viewport!
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '150px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const selectMode = (nextMode: LidarScanMode) => {
    if (audioEnabled) playTactileClick(1080);
    setMode(nextMode);
  };

  const hasPhoto = Boolean(SITE_CONFIG.portraitImageUrl);

  return (
    <div ref={containerRef} className="pit-panel overflow-hidden">
      {/* Scanner Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-carbon-950/95 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em]">
        <div className="flex items-center gap-2 text-lidar">
          <Scan className="h-3.5 w-3.5" />
          <span>{dict.about.lidarModule.header}</span>
        </div>
        <span className="text-titanium-400 tabular-telemetry">
          {dict.about.lidarModule.subHeader}
        </span>
      </div>

      {/* Mode Switcher Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-carbon-900/70 px-3 py-1.5 font-mono text-[10px]">
        <div className="flex gap-1">
          {[
            { id: 0 as LidarScanMode, label: dict.about.lidarModule.modes.lidar },
            { id: 1 as LidarScanMode, label: dict.about.lidarModule.modes.thermal },
            { id: 2 as LidarScanMode, label: dict.about.lidarModule.modes.contour },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => selectMode(m.id)}
              className={`px-2.5 py-1 uppercase tracking-wider transition-colors ${
                mode === m.id
                  ? 'bg-lidar text-carbon-950 font-bold'
                  : 'text-titanium-400 hover:text-titanium-100'
              }`}
              data-cursor="interactive"
            >
              {m.label}
            </button>
          ))}
        </div>

        <span className="hidden items-center gap-1.5 text-[9px] tracking-widest text-papaya sm:inline-flex">
          <Radio className="h-3 w-3" />
          {hasPhoto ? 'PORTRAIT_DEPTH // ACTIVE' : dict.about.lidarModule.slotHint}
        </span>
      </div>

      {/* 3D Volumetric LiDAR Viewport */}
      <div
        className="relative h-[300px] w-full bg-carbon-950/90 sm:h-[330px]"
        data-cursor="interactive"
      >
        {/* Corner CAD Target Brackets */}
        <div className="pointer-events-none absolute inset-4 border border-white/[0.05]">
          <span className="absolute left-2 top-2 font-mono text-[9px] tracking-widest text-titanium-500">
            Z-DEPTH // +-0.85M
          </span>
          <span className="absolute bottom-2 right-2 font-mono text-[9px] tracking-widest text-titanium-500">
            {dict.about.lidarModule.dragHint}
          </span>
        </div>

        <Canvas
          frameloop={inView ? 'always' : 'never'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.04, 2.55], fov: 40 }}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        >
          <LidarHologramPoints mode={mode} />
        </Canvas>
      </div>
    </div>
  );
}
