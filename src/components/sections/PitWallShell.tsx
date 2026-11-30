'use client';

import { useState } from 'react';
import {
  Gauge,
  ArrowUpRight,
  Copy,
  Check,
  Terminal,
  Cpu,
  Database,
  Trophy,
  Send,
  Layers,
  Sparkles,
  Crosshair,
} from 'lucide-react';
import { getDictionary } from '@/i18n';
import { SITE_CONFIG } from '@/config/site';
import { usePitWallStore, type TrackSessionId } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';

function GithubMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.7 5.38-5.27 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const TELEMETRY_CURVES = {
  jarama: {
    simSpeed: 'M 0 38 L 95 22 L 150 96 L 210 112 L 270 105 L 350 64 L 440 30 L 520 18',
    realSpeed: 'M 0 36 L 105 18 L 158 84 L 212 96 L 268 88 L 345 50 L 440 22 L 520 12',
    simBrake: 'M 0 128 L 92 128 L 112 28 L 175 45 L 220 128 L 520 128',
    realBrake: 'M 0 128 L 102 128 L 118 22 L 166 64 L 208 128 L 520 128',
  },
  silverstone: {
    simSpeed: 'M 0 28 L 120 16 L 185 68 L 245 76 L 315 58 L 410 34 L 520 20',
    realSpeed: 'M 0 26 L 132 14 L 190 54 L 246 60 L 312 44 L 408 24 L 520 14',
    simBrake: 'M 0 128 L 118 128 L 138 74 L 195 96 L 235 128 L 520 128',
    realBrake: 'M 0 128 L 128 128 L 145 86 L 182 110 L 215 128 L 520 128',
  },
};

export function PitWallShell() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const activeTrackId = usePitWallStore((s) => s.activeTrackId);
  const setActiveTrackId = usePitWallStore((s) => s.setActiveTrackId);

  const [consoleTab, setConsoleTab] = useState<'orange' | 'motorsport' | 'academic'>('orange');
  const [telemetryPreset, setTelemetryPreset] = useState<'jarama' | 'silverstone'>('jarama');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const dict = getDictionary(locale);
  const currentSession =
    dict.simToReal.sessions.find((s) => s.id === activeTrackId) ?? dict.simToReal.sessions[0];
  const currentTelemetry =
    dict.telemetryLab.presets.find((p) => p.id === telemetryPreset) ??
    dict.telemetryLab.presets[0];
  const curvePaths = TELEMETRY_CURVES[telemetryPreset];

  const triggerClick = (freq = 940) => {
    if (audioEnabled) playTactileClick(freq);
  };

  const handleCopyEmail = async () => {
    triggerClick(1180);
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    triggerClick(1260);
    const formData = new FormData(e.currentTarget);
    const senderName = String(formData.get('name') || '');
    const senderEmail = String(formData.get('email') || '');
    const message = String(formData.get('message') || '');

    const subject = encodeURIComponent(`[Pit-Wall Portfolio] ${senderName}`);
    const body = encodeURIComponent(`From: ${senderName} (${senderEmail})\n\n${message}`);
    window.open(`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`, '_blank');
    setFormSent(true);
  };

  return (
    <div className="relative z-10 pb-24 pt-20">
      {/* PERSISTENT BACKGROUND MOUNT POINT FOR BLOCK 2 WEBGL 3D WIND-TUNNEL */}
      <div
        id="webgl-windtunnel-stage"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle aerodynamic CFD vector horizon lines (upgraded to full 50k GPGPU 3D mesh in Block 2) */}
        <svg
          className="absolute right-[-8%] top-[12%] h-[72vh] w-[72vw] opacity-25"
          viewBox="0 0 900 500"
          fill="none"
        >
          <path
            d="M 40 310 C 240 305, 340 210, 560 205 C 710 200, 810 245, 890 235"
            stroke="url(#cfd-papaya)"
            strokeWidth="1.5"
          />
          <path
            d="M 10 345 C 260 340, 380 250, 590 245 C 740 240, 820 275, 895 270"
            stroke="url(#cfd-lidar)"
            strokeWidth="1.2"
          />
          <path
            d="M 80 275 C 250 270, 330 168, 545 168 C 700 168, 795 210, 885 198"
            stroke="url(#cfd-lidar)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <defs>
            <linearGradient id="cfd-papaya" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5500" stopOpacity="0" />
              <stop offset="45%" stopColor="#FF5500" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="cfd-lidar" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#FF5500" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* =====================================================================
          ACT 01 // HERO — CODE, DATA & RACING PERFORMANCE
      ===================================================================== */}
      <section
        id="hero"
        className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1440px] flex-col justify-center px-4 py-12 sm:px-6 lg:px-10"
      >
        <div className="max-w-4xl">
          {/* Eyebrow Telemetry Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 border border-papaya/35 bg-papaya/[0.07] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-papaya">
            <span className="h-2 w-2 rounded-full bg-papaya shadow-[0_0_10px_#FF5500]" />
            <span>{dict.hero.eyebrow}</span>
          </div>

          {/* Monumental Racing-Swiss Display Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-titanium-100 sm:text-6xl lg:text-[4.65rem]">
            {dict.hero.headlineStart}
            <span className="bg-gradient-to-r from-papaya via-papaya-400 to-lidar bg-clip-text text-transparent">
              {dict.hero.headlineAccent}
            </span>
            {dict.hero.headlineEnd}
          </h1>

          {/* Editorial Bio */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-titanium-300 sm:text-lg">
            {dict.hero.bio}
          </p>

          {/* Tactical Action Bar + Verified Socials */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                triggerClick(980);
                scrollToSector('telemetry');
              }}
              className="pit-btn-primary inline-flex items-center gap-2.5 bg-papaya px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-carbon-950 transition-all hover:bg-papaya-400 hover:shadow-[0_0_30px_rgba(255,85,0,0.45)]"
              data-cursor="interactive"
            >
              <Gauge className="h-4 w-4" />
              <span>{dict.hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerClick(860);
                scrollToSector('contact');
              }}
              className="pit-btn-secondary inline-flex items-center gap-2.5 border border-white/15 bg-carbon-900/85 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-titanium-100 transition-all hover:border-lidar/60 hover:text-lidar"
              data-cursor="interactive"
            >
              <span>{dict.hero.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {/* Crisp inline SVG brand icons — replacing broken empty circles */}
            <div className="flex items-center gap-2 pl-1">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerClick(1040)}
                className="flex h-11 w-11 items-center justify-center border border-white/12 bg-carbon-900/85 text-titanium-300 transition-all hover:border-papaya hover:text-papaya"
                aria-label="GitHub — HugoThibaultM"
                title="GitHub — HugoThibaultM"
                data-cursor="interactive"
              >
                <GithubMark className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerClick(1040)}
                className="flex h-11 w-11 items-center justify-center border border-white/12 bg-carbon-900/85 text-titanium-300 transition-all hover:border-lidar hover:text-lidar"
                aria-label="LinkedIn — Hugo Thibault"
                title="LinkedIn — Hugo Thibault"
                data-cursor="interactive"
              >
                <LinkedinMark className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 4 Telemetry Benchmark Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.hero.highlights.map((item, idx) => (
            <div key={item.title} className="pit-panel p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-titanium-500">
                <span>CH-0{idx + 1}</span>
                <span
                  className={
                    item.accent === 'papaya'
                      ? 'text-papaya'
                      : item.accent === 'lidar'
                        ? 'text-lidar'
                        : 'text-telemetry-green'
                  }
                >
                  VERIFIED
                </span>
              </div>
              <div className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 tabular-telemetry">
                {item.value}
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-titanium-100">
                {item.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-titanium-400">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          ACT 02 // ABOUT — ORIGIN STORY & INTERACTIVE KERNEL CONSOLE
      ===================================================================== */}
      <section
        id="about"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-papaya">
            {dict.about.chapter}
          </div>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
            {dict.about.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Narrative */}
          <div className="space-y-5 lg:col-span-7">
            {dict.about.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-titanium-300 sm:text-[17px]">
                {paragraph}
              </p>
            ))}

            <div className="pit-panel mt-6 border-l-2 border-l-papaya p-6">
              <div className="flex items-center gap-2 font-display text-base font-bold text-titanium-100">
                <Sparkles className="h-4 w-4 text-papaya" />
                <span>{dict.about.calloutTitle}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-titanium-300">
                {dict.about.calloutBody}
              </p>
            </div>
          </div>

          {/* Multi-Tab Interactive SYSTEM_PROFILE Console */}
          <div className="lg:col-span-5">
            <div className="pit-panel overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 bg-carbon-950/90 px-4 py-3 font-mono text-[11px]">
                <div className="flex items-center gap-2 text-titanium-200">
                  <Terminal className="h-3.5 w-3.5 text-papaya" />
                  <span>{dict.about.consoleTitle}</span>
                </div>
                <span className="text-[10px] text-telemetry-green">{dict.about.consoleStatus}</span>
              </div>

              {/* Executable Console Tabs */}
              <div className="flex border-b border-white/10 bg-carbon-900/70 font-mono text-[11px]">
                {[
                  { id: 'orange', label: 'orange_cx.py' },
                  { id: 'motorsport', label: 'motorsport.json' },
                  { id: 'academic', label: 'degree_core.sql' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      triggerClick(1020);
                      setConsoleTab(tab.id as 'orange' | 'motorsport' | 'academic');
                    }}
                    className={`border-r border-white/10 px-3.5 py-2 transition-colors ${
                      consoleTab === tab.id
                        ? 'bg-papaya/15 text-papaya font-semibold'
                        : 'text-titanium-400 hover:text-titanium-100'
                    }`}
                    data-cursor="interactive"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 font-mono text-xs leading-6 text-titanium-300">
                {consoleTab === 'orange' && (
                  <pre className="overflow-x-auto whitespace-pre-wrap">
{`class OrangeCXCockpit:
    role = "CX Cockpit Analytics"
    location = "Madrid, ES"
    pipeline = ["SQL", "Python ETL", "Power BI DAX"]
    live_kpis = ["NPS", "CSAT", "FCR", "SLA_Resolution"]

    def decision_latency(self) -> str:
        return "REAL_TIME_OPERATIONAL_SYNC"`}
                  </pre>
                )}

                {consoleTab === 'motorsport' && (
                  <pre className="overflow-x-auto whitespace-pre-wrap">
{`{
  "endurance_peak": "24h Daytona Winner (iRacing)",
  "spa_24h": "P3 Overall GT3 Dynamic Weather",
  "f4_title": "2024 FIA F4 Regional Champion",
  "esports_rank": "Top 10 F1 Esports Spain (KR Gaming)",
  "real_track_tests": [
    "Formula 4 // Jarama",
    "GT3 // Silverstone GP",
    "McLaren Ice // Ivalo -22C"
  ]
}`}
                  </pre>
                )}

                {consoleTab === 'academic' && (
                  <pre className="overflow-x-auto whitespace-pre-wrap">
{`SELECT
  engineer_name,
  degree_program,
  specialization
FROM academic_kernel
WHERE engineer_name = 'Hugo Thibault'
  AND degree_program = 'B.Sc. Computer Engineering'
  AND focus IN ('Data Science', 'Software Systems', 'Algorithms');`}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 03 // SIM-TO-REAL — EMPIRICAL TRACK VALIDATION ATLAS
      ===================================================================== */}
      <section
        id="sim-to-real"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-lidar">
              {dict.simToReal.chapter}
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
              {dict.simToReal.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-titanium-300 sm:text-base">
              {dict.simToReal.subtitle}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.18em] text-papaya">
            {dict.simToReal.filterLabel}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 4 Interactive Circuit Selector Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {dict.simToReal.sessions.map((session) => {
              const selected = session.id === activeTrackId;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => {
                    triggerClick(940);
                    setActiveTrackId(session.id as TrackSessionId);
                  }}
                  className={`pit-panel p-4 text-left transition-all ${
                    selected
                      ? 'border-papaya/70 bg-papaya/[0.08] shadow-[0_0_30px_rgba(255,85,0,0.16)]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  data-cursor="interactive"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                    <span className={selected ? 'text-papaya' : 'text-titanium-400'}>
                      {session.code} · {session.category}
                    </span>
                    <span className="text-lidar">{session.countryCode}</span>
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-titanium-100">
                    {session.circuit}
                  </div>
                  <p className="mt-1 text-xs text-titanium-300">{session.headline}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Active Track Deep-Dive Telemetry Inspector */}
          <div className="pit-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 border border-lidar/35 bg-lidar/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-lidar">
                <Crosshair className="h-3.5 w-3.5" />
                <span>{currentSession.deepDive.badge}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-titanium-100 sm:text-3xl">
                {currentSession.deepDive.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-titanium-300 sm:text-base">
                {currentSession.summary}
              </p>

              {/* Spec Strip */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
                {currentSession.specs.map((spec) => (
                  <div key={spec.label}>
                    <div className="font-mono text-[10px] tracking-[0.18em] text-titanium-500">
                      {spec.label}
                    </div>
                    <div className="mt-1 font-mono text-xs font-bold text-titanium-100 sm:text-sm tabular-telemetry">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Engineering Objective & Empirical Finding */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="border border-white/[0.07] bg-carbon-950/60 p-4">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-papaya">
                    {currentSession.deepDive.objectiveLabel}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-titanium-300 sm:text-sm">
                    {currentSession.deepDive.objective}
                  </p>
                </div>

                <div className="border border-white/[0.07] bg-carbon-950/60 p-4">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-telemetry-green">
                    {currentSession.deepDive.findingLabel}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-titanium-300 sm:text-sm">
                    {currentSession.deepDive.finding}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
              <span className="text-titanium-400">KEY DELTA METRIC</span>
              <span className="font-bold text-papaya tabular-telemetry">
                {currentSession.deepDive.deltaHighlight}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 04 // TELEMETRY LAB — 60 HZ MULTI-CHANNEL OSCILLOSCOPE
      ===================================================================== */}
      <section
        id="telemetry"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-papaya">
              {dict.telemetryLab.chapter}
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
              {dict.telemetryLab.title}
            </h2>
            <p className="mt-2 text-sm text-titanium-300 sm:text-base">
              {dict.telemetryLab.subtitle}
            </p>
          </div>

          {/* Preset Switcher */}
          <div className="flex gap-2">
            {dict.telemetryLab.presets.map((preset) => {
              const active = preset.id === telemetryPreset;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    triggerClick(1080);
                    setTelemetryPreset(preset.id);
                  }}
                  className={`border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                    active
                      ? 'border-papaya bg-papaya text-carbon-950 font-bold'
                      : 'border-white/15 bg-carbon-900/80 text-titanium-300 hover:border-white/35'
                  }`}
                  data-cursor="interactive"
                >
                  {preset.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pit-panel mt-8 p-6 sm:p-8">
          {/* Top Channel Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-5">
              <span className="flex items-center gap-2 text-lidar">
                <span className="h-2 w-4 bg-lidar" />
                {currentTelemetry.baselineLabel}
              </span>
              <span className="flex items-center gap-2 text-papaya">
                <span className="h-2 w-4 bg-papaya" />
                {currentTelemetry.optimizedLabel}
              </span>
            </div>
            <div className="flex items-center gap-4 tabular-telemetry">
              <span className="text-telemetry-green font-bold">{currentTelemetry.deltaBadge}</span>
              <span className="border border-white/15 bg-carbon-950 px-2.5 py-1 text-titanium-100">
                APEX: {currentTelemetry.apexSpeed}
              </span>
            </div>
          </div>

          {/* Dual Vector Oscilloscope Trace */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="border border-white/[0.07] bg-carbon-950/90 p-4">
                <div className="mb-2 flex justify-between font-mono text-[10px] tracking-widest text-titanium-400">
                  <span>CH-01 // VELOCITY TRACE (KM/H)</span>
                  <span>60 HZ INTERPOLATED</span>
                </div>
                <svg viewBox="0 0 520 135" className="h-36 w-full overflow-visible">
                  <path
                    d={curvePaths.simSpeed}
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    opacity="0.8"
                  />
                  <path
                    d={curvePaths.realSpeed}
                    fill="none"
                    stroke="#FF5500"
                    strokeWidth="2.6"
                  />
                </svg>
              </div>

              <div className="border border-white/[0.07] bg-carbon-950/90 p-4">
                <div className="mb-2 flex justify-between font-mono text-[10px] tracking-widest text-titanium-400">
                  <span>CH-02 // HYDRAULIC BRAKE PRESSURE (BAR) — TRAIL-BRAKING</span>
                  <span>LOAD-CELL VS DUAL-PISTON</span>
                </div>
                <svg viewBox="0 0 520 135" className="h-32 w-full overflow-visible">
                  <path
                    d={curvePaths.simBrake}
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    opacity="0.75"
                  />
                  <path
                    d={curvePaths.realBrake}
                    fill="none"
                    stroke="#FF5500"
                    strokeWidth="2.6"
                  />
                </svg>
              </div>
            </div>

            {/* Sector Engineering Insights */}
            <div className="flex flex-col justify-between space-y-4 lg:col-span-4">
              <div className="space-y-3">
                {currentTelemetry.insights.map((ins, idx) => (
                  <div key={ins.label} className="border border-white/[0.08] bg-carbon-950/75 p-4">
                    <div className="font-mono text-[10px] tracking-[0.2em] text-papaya">
                      0{idx + 1} // {ins.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-titanium-300">
                      {ins.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border border-lidar/25 bg-lidar/[0.06] p-3 font-mono text-[10px] tracking-[0.15em] text-lidar">
                {dict.telemetryLab.stageNotice}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 05 // EXPERIENCE & TECHNICAL PROJECTS — ORANGE CX & PYTHON PIPELINE
      ===================================================================== */}
      <section
        id="experience"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-papaya">
            {dict.experience.chapter}
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
            {dict.experience.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Orange CX Cockpit Analytics */}
          <div className="pit-panel p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.18em]">
              <span className="text-papaya">{dict.experience.corporateLabel}</span>
              <span className="border border-telemetry-green/35 bg-telemetry-green/10 px-2.5 py-0.5 text-telemetry-green">
                {dict.experience.orangeRole.period}
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-titanium-100 sm:text-3xl">
                  {dict.experience.orangeRole.company}
                </h3>
                <div className="mt-1 font-mono text-xs text-papaya">
                  {dict.experience.orangeRole.role} · {dict.experience.orangeRole.department}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-titanium-300 sm:text-base">
              {dict.experience.orangeRole.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {dict.experience.orangeRole.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-titanium-200">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-papaya" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Technical Project: FastF1 & MoTeC Pipeline */}
          <div className="pit-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-lidar">
                <span>{dict.experience.projectsLabel}</span>
                <Database className="h-4 w-4" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-titanium-100">
                {dict.experience.featuredProject.title}
              </h3>
              <div className="mt-1 font-mono text-xs text-titanium-400">
                {dict.experience.featuredProject.subtitle}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-titanium-300">
                {dict.experience.featuredProject.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {dict.experience.featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/12 bg-carbon-950/80 px-2.5 py-1 font-mono text-[11px] text-titanium-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-4">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerClick(1040)}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-papaya transition-colors hover:text-lidar"
                data-cursor="interactive"
              >
                <GithubMark className="h-4 w-4" />
                <span>{dict.experience.featuredProject.repoCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 06 // TECH STACK — 3-PILLAR ENGINEERING MATRIX
      ===================================================================== */}
      <section
        id="stack"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-lidar">
            {dict.stack.chapter}
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
            {dict.stack.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {dict.stack.groups.map((group, gIdx) => (
            <div key={group.id} className="pit-panel p-6">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-titanium-400">
                <span>{group.code}</span>
                {gIdx === 0 ? (
                  <Cpu className="h-4 w-4 text-papaya" />
                ) : gIdx === 1 ? (
                  <Layers className="h-4 w-4 text-lidar" />
                ) : (
                  <Gauge className="h-4 w-4 text-telemetry-green" />
                )}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-titanium-100">
                {group.title}
              </h3>
              <p className="mt-1 text-xs text-titanium-400">{group.subtitle}</p>

              <div className="mt-6 space-y-4">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-titanium-100">{skill.name}</span>
                      <span className="font-mono text-[11px] text-papaya">{skill.level}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-white/[0.06]">
                      <div
                        className="h-full bg-gradient-to-r from-papaya to-lidar"
                        style={{ width: `${skill.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          ACT 07 // ACHIEVEMENTS — ELITE MOTORSPORT HONOURS VAULT
      ===================================================================== */}
      <section
        id="achievements"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-papaya">
            {dict.achievements.chapter}
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
            {dict.achievements.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {dict.achievements.items.map((item) => (
            <div key={item.year + item.title} className="pit-panel p-6 sm:p-7">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-display text-2xl font-bold text-papaya tabular-telemetry">
                  {item.year}
                </span>
                <span className="border border-white/15 bg-carbon-950 px-2.5 py-1 text-[10px] tracking-[0.18em] text-lidar">
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-3 flex items-center gap-2 font-display text-xl font-bold text-titanium-100">
                <Trophy className="h-4 w-4 shrink-0 text-papaya" />
                <span>{item.title}</span>
              </h3>
              <div className="mt-1 font-mono text-[11px] tracking-wider text-titanium-400">
                {item.series}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-titanium-300">{item.description}</p>

              {item.extraPodia && (
                <div className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-telemetry-green">
                  {item.extraPodia}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          ACT 08 // CONTACT — PIT-WALL RADIO & DIRECT DISPATCH
      ===================================================================== */}
      <section
        id="contact"
        className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10"
      >
        <div className="pit-panel p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-papaya">
                {dict.contact.chapter}
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-4xl">
                {dict.contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-titanium-300 sm:text-base">
                {dict.contact.subtitle}
              </p>

              {/* Direct Email Copy Module */}
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between border border-white/15 bg-carbon-950/90 px-4 py-3.5 font-mono text-xs text-titanium-100 transition-colors hover:border-papaya"
                  data-cursor="interactive"
                >
                  <span className="truncate">{SITE_CONFIG.email}</span>
                  <span className="ml-3 flex items-center gap-1.5 text-[11px] text-papaya">
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-telemetry-green" />
                        <span className="text-telemetry-green">{dict.contact.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{dict.contact.copyEmailLabel}</span>
                      </>
                    )}
                  </span>
                </button>

                <div className="flex items-center gap-3 pt-2 font-mono text-xs text-titanium-400">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/10 bg-carbon-950/70 px-3.5 py-2 hover:border-papaya hover:text-papaya"
                    data-cursor="interactive"
                  >
                    <GithubMark className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/10 bg-carbon-950/70 px-3.5 py-2 hover:border-lidar hover:text-lidar"
                    data-cursor="interactive"
                  >
                    <LinkedinMark className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <span className="ml-auto text-[11px] text-titanium-500">
                    {SITE_CONFIG.location[locale]}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Pit-Wall Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] text-titanium-400">
                    {dict.contact.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={dict.contact.form.namePlaceholder}
                    className="mt-1.5 w-full border border-white/15 bg-carbon-950/90 px-4 py-3 text-sm text-titanium-100 placeholder:text-titanium-500 focus:border-papaya focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] text-titanium-400">
                    {dict.contact.form.emailLabel}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder={dict.contact.form.emailPlaceholder}
                    className="mt-1.5 w-full border border-white/15 bg-carbon-950/90 px-4 py-3 text-sm text-titanium-100 placeholder:text-titanium-500 focus:border-papaya focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] text-titanium-400">
                  {dict.contact.form.messageLabel}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder={dict.contact.form.messagePlaceholder}
                  className="mt-1.5 w-full border border-white/15 bg-carbon-950/90 px-4 py-3 text-sm text-titanium-100 placeholder:text-titanium-500 focus:border-papaya focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="pit-btn-primary inline-flex items-center gap-2.5 bg-papaya px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-carbon-950 transition-all hover:bg-papaya-400 hover:shadow-[0_0_28px_rgba(255,85,0,0.45)]"
                  data-cursor="interactive"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{dict.contact.form.submitLabel}</span>
                </button>

                {formSent && (
                  <span className="font-mono text-xs text-telemetry-green">
                    {dict.contact.form.successMessage}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Technical Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.16em] text-titanium-500 sm:flex-row">
          <span>© {new Date().getFullYear()} HUGO THIBAULT</span>
          <span>{dict.contact.footerNote}</span>
        </footer>
      </section>
    </div>
  );
}
