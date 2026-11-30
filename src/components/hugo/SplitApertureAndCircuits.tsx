'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowUpRight, Play, Pause, Activity } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { SITE_CONFIG } from '@/config/site';
import {
  usePitWallStore,
  type Locale,
  type TrackSessionId,
} from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { LaminarStreamlines } from '@/components/ui/AeroVisuals';

const Circuits3DWebGL = dynamic(
  () => import('./Circuits3DWebGL').then((m) => m.Circuits3DWebGL),
  { ssr: false }
);

/**
 * Interactive 3D Mouse-Tilt Specular Engineering Card
 */
function TiltCard3D({
  badge,
  year,
  title,
  metric,
  body,
  accent = 'signal',
}: {
  badge: string;
  year: string;
  title: string;
  metric: string;
  body: string;
  accent?: 'signal' | 'arctic';
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      className="ht-glass-dark relative flex flex-col justify-between overflow-hidden rounded-[24px] p-7 transition-transform duration-200 ease-out"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.02 : 1})`,
      }}
      data-cursor="interactive"
    >
      {/* Dynamic cursor-tracked specular sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, ${
            accent === 'signal' ? 'rgba(255,77,0,0.22)' : 'rgba(56,189,248,0.22)'
          }, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className={accent === 'signal' ? 'text-signal' : 'text-arctic'}>
          {badge}
        </span>
        <span className="text-glacier/45">{year}</span>
      </div>

      <div className="relative z-10 my-6">
        <div className="font-display text-3xl font-extrabold tracking-tight text-glacier tabular-telemetry">
          {metric}
        </div>
        <h4 className="mt-1 font-display text-lg font-bold text-glacier/90">{title}</h4>
      </div>

      <p className="relative z-10 border-t border-white/10 pt-4 text-xs leading-relaxed text-glacier/65">
        {body}
      </p>
    </div>
  );
}

export function SplitApertureAndCircuits() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const activeTrackId = usePitWallStore((s) => s.activeTrackId);
  const setActiveTrackId = usePitWallStore((s) => s.setActiveTrackId);
  const dict = getDictionary(locale);

  // Stage 4: Diagonal Interactive Split Aperture + Circular Iris Portal
  const splitPinRef = useRef<HTMLDivElement>(null);
  const [splitScroll, setSplitScroll] = useState(0);
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  // Stage 6: Diagonal Blade Wipe transition into Glacier Telemetry Studio
  const bladeRef = useRef<HTMLDivElement>(null);
  const [bladeOpen, setBladeOpen] = useState(0);

  // 60Hz Dual-Channel Live Telemetry Scrubber
  const [preset, setPreset] = useState<'jarama' | 'silverstone'>('jarama');
  const [scrubPct, setScrubPct] = useState(44);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (splitPinRef.current) {
          const r = splitPinRef.current.getBoundingClientRect();
          const max = Math.max(1, splitPinRef.current.offsetHeight - window.innerHeight);
          setSplitScroll(Math.max(0, Math.min(1, -r.top / max)));
        }
        if (bladeRef.current) {
          const br = bladeRef.current.getBoundingClientRect();
          const raw = (window.innerHeight - br.top) / (window.innerHeight * 0.85);
          setBladeOpen(Math.max(0, Math.min(1, raw)));
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setScrubPct((prev) => (prev >= 100 ? 0 : prev + 0.75));
    }, 45);
    return () => window.clearInterval(id);
  }, [playing]);

  // Dynamic diagonal split percentage [50% default, expands to 66% on left hover or 34% on right hover]
  const splitTop = hoveredSide === 'left' ? 68 : hoveredSide === 'right' ? 38 : 54;
  const splitBottom = hoveredSide === 'left' ? 58 : hoveredSide === 'right' ? 28 : 44;

  // Expanding circular iris plunging into Deep Velvet Carbon during second half of Stage 4
  const irisDive = Math.max(0, Math.min(150, ((splitScroll - 0.48) / 0.46) * 150));

  const currentSession =
    dict.simToReal.sessions.find((s) => s.id === activeTrackId) ?? dict.simToReal.sessions[0];
  const currentTelemetry =
    dict.telemetryLab.presets.find((p) => p.id === preset) ?? dict.telemetryLab.presets[0];

  // Interpolated 60Hz dual-channel physics
  const tNorm = scrubPct / 100;
  const cornerDip = Math.exp(-Math.pow((tNorm - 0.46) / 0.18, 2));
  const topSpd = preset === 'jarama' ? 244 : 286;
  const simMin = preset === 'jarama' ? 138 : 231;
  const realMin = preset === 'jarama' ? 142.4 : 236.8;
  const realSpeed = Math.round(topSpd + 3 - (topSpd + 3 - realMin) * cornerDip * 0.94);
  const simSpeed = Math.round(topSpd - (topSpd - simMin) * cornerDip);
  const brakeBar = Math.max(
    0,
    Math.round(Math.exp(-Math.pow((tNorm - 0.34) / 0.1, 2)) * (preset === 'jarama' ? 98 : 42))
  );
  const latG = (0.25 + cornerDip * (preset === 'jarama' ? 1.85 : 2.25)).toFixed(2);
  const delta = (-(preset === 'jarama' ? 0.248 : 0.185) * Math.min(1, tNorm * 1.25)).toFixed(3);

  const dualLabels: Record<Locale, { leftTitle: string; rightTitle: string; leftSub: string; rightSub: string }> = {
    es: {
      leftTitle: 'CIRCUITO',
      rightTitle: 'DATA LAB',
      leftSub: 'F4 Jarama · GT3 Silverstone · Hielo Laponia · 24h Daytona',
      rightSub: 'Orange España CX Cockpit · Python FastF1 · SQL & Power BI',
    },
    en: {
      leftTitle: 'TRACKSIDE',
      rightTitle: 'DATA LAB',
      leftSub: 'F4 Jarama · GT3 Silverstone · Lapland Ice · 24h Daytona',
      rightSub: 'Orange Spain CX Cockpit · Python FastF1 · SQL & Power BI',
    },
    fr: {
      leftTitle: 'SUR PISTE',
      rightTitle: 'DATA LAB',
      leftSub: 'F4 Jarama · GT3 Silverstone · Glace Laponie · 24h Daytona',
      rightSub: 'Orange Espagne Cockpit CX · Python FastF1 · SQL & Power BI',
    },
  };

  return (
    <>
      {/* =====================================================================
          STAGE 4 (ORIGINAL): EXPANDING DIAGONAL DUAL-WORLD APERTURE + IRIS PORTAL
      ===================================================================== */}
      <section
        data-nav-surface="light-cream"
        ref={splitPinRef}
        className="relative h-[195vh] w-full bg-midnight"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* RIGHT FULL LAYER: Glacier Alabaster DATA LAB */}
          <div
            onMouseEnter={() => setHoveredSide('right')}
            onMouseLeave={() => setHoveredSide(null)}
            className="absolute inset-0 flex items-center justify-end bg-glacier px-6 text-graphite sm:px-14 lg:px-20"
          >
            <LaminarStreamlines theme="glacier" />
            <div className="relative z-10 max-w-md text-right">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-arctic-deep">
                02 // ENTERPRISE ENGINEERING
              </div>
              <h3 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight sm:text-7xl">
                {dualLabels[locale].rightTitle}
              </h3>
              <p className="mt-4 text-sm text-graphite-muted sm:text-base">
                {dualLabels[locale].rightSub}
              </p>
              <button
                type="button"
                onClick={() => scrollToSector('telemetry')}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-glacier transition-transform hover:scale-105 hover:bg-arctic-deep"
                data-cursor="interactive"
              >
                <span>{locale === 'es' ? 'VER DATA & CX' : locale === 'fr' ? 'VOIR DATA & CX' : 'OPEN DATA LAB'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* LEFT DIAGONAL APERTURE LAYER: Daytona Midnight TRACKSIDE */}
          <div
            onMouseEnter={() => setHoveredSide('left')}
            onMouseLeave={() => setHoveredSide(null)}
            className="absolute inset-0 flex items-center justify-start bg-midnight px-6 text-glacier transition-[clip-path] duration-700 ease-expo sm:px-14 lg:px-20"
            style={{
              clipPath: `polygon(0 0, ${splitTop}% 0, ${splitBottom}% 100%, 0 100%)`,
            }}
          >
            <LaminarStreamlines theme="midnight" />
            <div className="relative z-10 max-w-md text-left">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-signal">
                01 // MOTORSPORT VALIDATION
              </div>
              <h3 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight sm:text-7xl">
                {dualLabels[locale].leftTitle}
              </h3>
              <p className="mt-4 text-sm text-glacier/75 sm:text-base">
                {dualLabels[locale].leftSub}
              </p>
              <button
                type="button"
                onClick={() => scrollToSector('sim-to-real')}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-glacier transition-transform hover:scale-105"
                data-cursor="interactive"
              >
                <span>{locale === 'es' ? 'CIRCUITOS 3D' : locale === 'fr' ? 'CIRCUITS 3D' : 'EXPLORE 3D TRACKS'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* EXPANDING CIRCULAR IRIS PORTAL -> PLUNGES INTO 3D CIRCUITS VAULT (#07090D) */}
          <div
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-midnight-deep text-glacier"
            style={{
              clipPath: `circle(${irisDive}% at 50% 50%)`,
            }}
          >
            <div className="text-center">
              <div className="font-mono text-xs uppercase tracking-[0.26em] text-signal">
                3D EXTRUDED TELEMETRY ARCHIVE
              </div>
              <div className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight sm:text-7xl">
                SIM <span className="font-serif font-normal italic text-arctic">to</span> REAL
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 5 (ORIGINAL): REAL WEBGL 3D MORPHING CIRCUITS + 3D TILT PROJECTS
      ===================================================================== */}
      <section
        id="sim-to-real"
        data-nav-surface="light-cream"
        className="relative bg-midnight-deep px-4 pb-36 pt-16 text-glacier sm:px-8"
      >
        <div className="mx-auto max-w-[1560px]">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-signal">
                {dict.simToReal.chapter}
              </div>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
                {dict.simToReal.title}
              </h2>
            </div>

            {/* 4 Real Circuit Pill Selectors */}
            <div className="flex flex-wrap gap-2">
              {dict.simToReal.sessions.map((s, i) => {
                const active = s.id === activeTrackId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (audioEnabled) playTactileClick(980);
                      setActiveTrackId(s.id as TrackSessionId);
                    }}
                    className={`rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                      active
                        ? 'bg-signal text-glacier shadow-[0_0_24px_rgba(255,77,0,0.45)]'
                        : 'bg-midnight-card text-glacier/65 ring-1 ring-white/10 hover:text-glacier'
                    }`}
                    data-cursor="interactive"
                  >
                    0{i + 1} · {s.circuit}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Real-Time WebGL 3D Extruded Circuit Stage + Technical Deep-Dive */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-[32px] bg-midnight-card/90 p-6 ring-1 ring-white/10 sm:p-10 lg:grid-cols-12">
            {/* Left: Interactive 3D Extruded Circuit WebGL Canvas */}
            <div className="relative overflow-hidden rounded-[24px] bg-midnight-deep ring-1 ring-white/[0.07] lg:col-span-6">
              <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-arctic">
                <span className="h-2 w-2 animate-pulse rounded-full bg-signal" />
                <span>3D WEBGL ELEVATION · {currentSession.countryCode}</span>
              </div>
              <Circuits3DWebGL trackId={activeTrackId} />
              <div className="pointer-events-none absolute bottom-4 right-4 z-10 font-mono text-[10px] tracking-widest text-glacier/45">
                MOVE CURSOR TO ORBIT 3D CIRCUIT
              </div>
            </div>

            {/* Right: Empirical Telemetry Correlation Readout */}
            <div className="lg:col-span-6 lg:pl-4">
              <div className="font-serif text-2xl italic text-arctic sm:text-3xl">
                {currentSession.deepDive.badge}
              </div>
              <h3 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                {currentSession.circuit}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-glacier/75 sm:text-base">
                {currentSession.summary}
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
                {currentSession.specs.map((sp) => (
                  <div key={sp.label}>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-glacier/45">
                      {sp.label}
                    </div>
                    <div className="mt-1 font-display text-lg font-bold text-glacier sm:text-xl tabular-telemetry">
                      {sp.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-signal">
                    {currentSession.deepDive.objectiveLabel}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-glacier/75">
                    {currentSession.deepDive.objective}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-arctic">
                    {currentSession.deepDive.findingLabel}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-glacier/75">
                    {currentSession.deepDive.finding}
                  </p>
                </div>
              </div>

              <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-signal/15 px-4 py-2 font-mono text-xs font-bold text-signal ring-1 ring-signal/40">
                <span>DELTA VERIFIED:</span>
                <span>{currentSession.deepDive.deltaHighlight}</span>
              </div>
            </div>
          </div>

          {/* 4 Interactive 3D Mouse-Tilt Specular Engineering & Racing Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <TiltCard3D
              badge="ORANGE ESPAÑA"
              year="2026"
              metric="CX COCKPIT"
              title={dict.experience.orangeRole.role}
              body={dict.experience.orangeRole.summary}
              accent="signal"
            />
            <TiltCard3D
              badge="OPEN SOURCE PYTHON"
              year="2025"
              metric="FASTF1 .IBT"
              title={dict.experience.featuredProject.title}
              body={dict.experience.featuredProject.description}
              accent="arctic"
            />
            <TiltCard3D
              badge="FIA F4 PLATFORM"
              year="2024"
              metric="P1 TITLE"
              title={dict.achievements.items[0].title}
              body={dict.achievements.items[0].description}
              accent="signal"
            />
            <TiltCard3D
              badge="KR GAMING ESPORTS"
              year="2022"
              metric="TOP 10 ES"
              title={dict.achievements.items[2].title}
              body={dict.achievements.items[2].description}
              accent="arctic"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 6 (ORIGINAL): DIAGONAL BLADE WIPE -> 60 HZ DUAL-CHANNEL TELEMETRY & ORANGE CX
      ===================================================================== */}
      <div ref={bladeRef} className="relative bg-midnight-deep">
        <section
          id="telemetry"
          data-nav-surface="dark-ink"
          className="relative overflow-hidden bg-glacier px-4 py-28 text-graphite sm:px-8 sm:py-36"
          style={{
            clipPath: `polygon(0 ${Math.max(0, (1 - bladeOpen) * 14)}%, 100% 0, 100% 100%, 0 100%)`,
          }}
        >
          <LaminarStreamlines theme="glacier" />

          <div className="relative z-10 mx-auto max-w-[1540px]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-signal">
                  {dict.telemetryLab.chapter}
                </div>
                <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight sm:text-6xl">
                  {dict.telemetryLab.title}
                </h2>
              </div>

              <div className="flex gap-2">
                {dict.telemetryLab.presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      if (audioEnabled) playTactileClick(1060);
                      setPreset(p.id);
                    }}
                    className={`rounded-full px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                      preset === p.id
                        ? 'bg-signal text-glacier shadow-lg'
                        : 'bg-glacier-soft text-graphite ring-1 ring-graphite/12 hover:ring-graphite'
                    }`}
                    data-cursor="interactive"
                  >
                    {p.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left (8 cols): Dual-Channel 60Hz Telemetry Synchronizer */}
              <div className="rounded-[30px] bg-midnight p-6 text-glacier shadow-2xl sm:p-10 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-arctic">
                      DUAL-CHANNEL 60 HZ TELEMETRY // MOTEC &amp; FASTF1
                    </div>
                    <div className="mt-1 font-display text-xl font-bold">
                      {currentTelemetry.optimizedLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaying((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 font-mono text-xs font-bold uppercase text-glacier"
                    data-cursor="interactive"
                  >
                    {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{playing ? 'LIVE 60HZ' : 'PAUSED'}</span>
                  </button>
                </div>

                {/* 5 Live Metric Channels */}
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5 tabular-telemetry">
                  <div>
                    <div className="font-mono text-[10px] text-glacier/50">REAL SPD</div>
                    <div className="font-display text-2xl font-extrabold text-signal">
                      {realSpeed} <span className="text-xs">km/h</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-glacier/50">SIM SPD</div>
                    <div className="font-display text-2xl font-extrabold text-arctic">
                      {simSpeed} <span className="text-xs">km/h</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-glacier/50">BRAKE</div>
                    <div className="font-display text-2xl font-extrabold text-glacier">
                      {brakeBar} <span className="text-xs">bar</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-glacier/50">LAT. G</div>
                    <div className="font-display text-2xl font-extrabold text-glacier">
                      {latG} <span className="text-xs">G</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-glacier/50">DELTA</div>
                    <div className="font-display text-2xl font-extrabold text-signal">
                      {delta}s
                    </div>
                  </div>
                </div>

                {/* Dual Channel Vector Oscilloscope */}
                <div className="mt-6 rounded-2xl bg-midnight-deep p-4 ring-1 ring-white/[0.06]">
                  <svg viewBox="0 0 520 155" className="h-44 w-full overflow-visible">
                    {/* Speed Sim Baseline (Arctic Ice Dashed) */}
                    <path
                      d={
                        preset === 'jarama'
                          ? 'M 0 38 C 60 24, 110 22, 145 58 C 185 104, 238 118, 285 96 C 350 62, 430 26, 520 18'
                          : 'M 0 32 C 75 20, 130 18, 175 52 C 218 82, 265 78, 330 48 C 410 24, 470 18, 520 14'
                      }
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      opacity="0.75"
                    />
                    {/* Speed Real Optimized (Signal Orange) */}
                    <path
                      d={
                        preset === 'jarama'
                          ? 'M 0 34 C 65 18, 120 18, 154 48 C 192 88, 240 98, 285 78 C 348 46, 428 18, 520 10'
                          : 'M 0 28 C 80 14, 138 14, 182 38 C 222 62, 268 58, 330 34 C 408 16, 470 12, 520 8'
                      }
                      fill="none"
                      stroke="#FF4D00"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {/* Brake Pressure Sub-Trace */}
                    <path
                      d="M 0 145 L 120 145 L 155 102 L 210 124 L 245 145 L 520 145"
                      fill="rgba(255,77,0,0.12)"
                      stroke="#FF4D00"
                      strokeWidth="1.4"
                      opacity="0.7"
                    />
                    {/* Scrubber Vertical Needle */}
                    <line
                      x1={(scrubPct / 100) * 520}
                      y1={0}
                      x2={(scrubPct / 100) * 520}
                      y2={155}
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={(scrubPct / 100) * 520}
                      cy={45 + cornerDip * 44}
                      r="5.5"
                      fill="#FF4D00"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </svg>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.5}
                    value={scrubPct}
                    onChange={(e) => {
                      setPlaying(false);
                      setScrubPct(Number(e.target.value));
                    }}
                    aria-label="Scrub 60Hz Telemetry"
                    className="mt-3 w-full accent-[#FF4D00]"
                  />
                </div>
              </div>

              {/* Right (4 cols): Orange España CX Cockpit Live Preview */}
              <div
                id="experience"
                className="flex flex-col justify-between rounded-[30px] border border-graphite/12 bg-white p-7 shadow-xl lg:col-span-4"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="text-signal">{dict.experience.orangeRole.period}</span>
                    <Activity className="h-4 w-4 text-arctic-deep" />
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-graphite">
                    {dict.experience.orangeRole.company}
                  </h3>
                  <div className="font-serif text-xl italic text-graphite-muted">
                    {dict.experience.orangeRole.role}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-graphite/80 sm:text-sm">
                    {dict.experience.orangeRole.summary}
                  </p>

                  {/* Executive CX Cockpit Mini-Metrics Preview */}
                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-glacier p-4 font-mono">
                    <div>
                      <div className="text-[9px] text-graphite-muted">ETL PIPELINES</div>
                      <div className="mt-0.5 text-lg font-bold text-graphite">SQL · PY</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-graphite-muted">BI ENGINE</div>
                      <div className="mt-0.5 text-lg font-bold text-signal">DAX · PBI</div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-xs text-graphite/80">
                    {dict.experience.orangeRole.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-graphite/10 pt-4">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-signal hover:text-graphite"
                    data-cursor="interactive"
                  >
                    <span>{dict.experience.featuredProject.repoCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
