'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SITE_CONFIG } from '@/config/site';
import { getDictionary } from '@/i18n';
import { usePitWallStore } from '@/store/usePitWallStore';
import { playTactileClick } from '@/lib/pitWallAudio';

export type LidarScanMode = 0 | 1; // 0: Volt Point Cloud, 1: Topographic Contour

const lidarVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScanY;
  uniform float uUsePhoto;
  uniform sampler2D uPhotoTex;
  uniform vec2 uPointer;

  attribute vec2 aGridUv;
  attribute float aPartId;

  varying float vDepth;
  varying float vPartId;
  varying float vScanGlow;

  void main() {
    vPartId = aPartId;
    vec3 pos = position;

    if (uUsePhoto > 0.5) {
      vec4 tex = texture2D(uPhotoTex, aGridUv);
      float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
      float vignette = smoothstep(0.52, 0.18, length(aGridUv - 0.5));
      pos = vec3(
        (aGridUv.x - 0.5) * 2.15,
        (aGridUv.y - 0.5) * 2.45,
        (lum - 0.35) * 0.85 * vignette
      );
      vPartId = lum > 0.58 ? 1.0 : 0.0;
    }

    vec2 cursorWorld = uPointer * vec2(1.05, 1.15);
    float distCursor = length(pos.xy - cursorWorld);
    float ripple = exp(-distCursor * distCursor * 3.8) * 0.14;
    pos.z += ripple * sin(uTime * 5.0 - distCursor * 7.5) + ripple * 0.45;

    float scanDist = abs(pos.y - uScanY);
    vScanGlow = smoothstep(0.14, 0.0, scanDist);
    pos.z += vScanGlow * 0.035;

    vDepth = pos.z;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((2.5 + vScanGlow * 1.6) * (3.6 / max(1.0, -mvPos.z)), 1.2, 6.0);
  }
`;

const lidarFragmentShader = /* glsl */ `
  uniform float uMode;
  uniform vec3 uVolt;
  uniform vec3 uBone;

  varying float vDepth;
  varying float vPartId;
  varying float vScanGlow;

  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float r = length(pc);
    if (r > 0.5) discard;

    float softDot = smoothstep(0.5, 0.1, r);
    float normZ = clamp((vDepth + 0.75) / 1.55, 0.0, 1.0);

    vec3 col = mix(vec3(0.28, 0.28, 0.30), uBone, normZ * 0.85);
    float alpha = 0.82 * softDot;

    if (uMode < 0.5) {
      if (abs(vPartId - 1.0) < 0.2) {
        col = uVolt;
      } else {
        col = mix(col, uVolt, smoothstep(0.62, 0.96, normZ) * 0.75);
      }
    } else {
      float iso = abs(fract(vDepth * 13.0) - 0.5);
      float band = smoothstep(0.24, 0.03, iso);
      col = mix(vec3(0.14, 0.14, 0.15), uVolt, band);
      alpha *= 0.28 + band * 0.72;
    }

    col += uVolt * vScanGlow * 1.15;
    gl_FragColor = vec4(col, clamp(alpha + vScanGlow * 0.2, 0.0, 0.98));
  }
`;

function PortraitPoints({ mode }: { mode: LidarScanMode }) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const cols = 136;
    const rows = 120;
    const count = cols * rows;

    const positions = new Float32Array(count * 3);
    const gridUvs = new Float32Array(count * 2);
    const partIds = new Float32Array(count);

    let idx3 = 0;
    let idx2 = 0;

    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1);
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const theta = (u - 0.5) * Math.PI * 1.65;

        let x = 0;
        let y = 0;
        let z = 0;
        let partId = 0;

        if (v < 0.15) {
          const collarT = v / 0.15;
          const radX = THREE.MathUtils.lerp(0.84, 0.6, collarT);
          const radZ = THREE.MathUtils.lerp(0.76, 0.64, collarT);
          x = Math.sin(theta) * radX;
          z = Math.cos(theta) * radZ - 0.05;
          y = -0.94 + collarT * 0.22;
        } else {
          const hv = (v - 0.15) / 0.85;
          const phi = (hv - 0.46) * Math.PI * 0.94;
          const cosPhi = Math.cos(phi);
          const sinPhi = Math.sin(phi);

          let rx = 0.72 * cosPhi;
          let rz = 0.84 * cosPhi;
          const py = sinPhi * 0.84 + 0.06;

          if (hv < 0.36 && Math.abs(theta) < 0.85) {
            rz += (1 - hv / 0.36) * Math.cos(theta * 1.4) * 0.16;
          }

          if (hv >= 0.36 && hv <= 0.64 && Math.abs(theta) < 1.02) {
            rx *= 0.965;
            rz *= 0.975;
            partId = 1;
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
    const dummy = new Uint8Array([128, 128, 128, 255]);
    const fallbackTex = new THREE.DataTexture(dummy, 1, 1);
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
        uVolt: { value: new THREE.Color('#D2FF00') },
        uBone: { value: new THREE.Color('#F3F3EE') },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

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
    shaderMaterial.uniforms.uScanY.value = Math.sin(t * 1.35) * 1.02;
    shaderMaterial.uniforms.uPointer.value.lerp(state.pointer, 1 - Math.exp(-8 * dt));

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.42 + Math.sin(t * 0.5) * 0.14,
        5,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.24 + 0.05,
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

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-[24px] bg-obsidian-950"
      data-cursor="interactive"
    >
      {/* Floating Minimal Pill Switcher */}
      <div className="absolute left-4 top-4 z-10 flex gap-1 rounded-full bg-obsidian-800/90 p-1 backdrop-blur-md">
        {[
          { id: 0 as LidarScanMode, label: dict.about.lidarModule.modes.lidar },
          { id: 1 as LidarScanMode, label: dict.about.lidarModule.modes.contour },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              if (audioEnabled) playTactileClick(1080);
              setMode(m.id);
            }}
            className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-all ${
              mode === m.id ? 'bg-volt text-obsidian' : 'text-smoke-300 hover:text-bone'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="h-[360px] w-full sm:h-[410px]">
        <Canvas
          frameloop={inView ? 'always' : 'never'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.04, 2.55], fov: 40 }}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        >
          <PortraitPoints mode={mode} />
        </Canvas>
      </div>
    </div>
  );
}
