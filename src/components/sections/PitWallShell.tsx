'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowDown, Copy, Check, Plus, Minus } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { SITE_CONFIG } from '@/config/site';
import { usePitWallStore, type TrackSessionId } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { TopographicLines, HugoSignature } from '@/components/ui/TopographicLines';
import { LidarPortraitStage } from '@/components/about/LidarPortraitStage';

const TRACK_SVG_PATHS: Record<TrackSessionId, string> = {
  jarama:
    'M 68 188 C 44 186, 36 154, 58 132 L 154 52 C 184 28, 224 46, 212 78 C 202 104, 166 102, 168 126 C 170 148, 228 134, 246 162 C 264 190, 224 214, 186 202 L 116 182 Z',
  silverstone:
    'M 54 156 L 118 52 C 134 32, 176 36, 192 58 L 244 96 C 266 114, 258 152, 232 162 L 196 174 C 178 180, 174 206, 146 208 L 78 202 C 48 198, 38 176, 54 156 Z',
  ivalo:
    'M 64 166 C 42 132, 74 74, 118 68 C 154 64, 148 112, 184 106 C 218 100, 236 56, 258 84 C 280 112, 246 184, 196 196 C 146 208, 86 200, 64 166 Z',
  monaco:
    'M 46 174 L 98 118 L 146 98 L 196 54 C 224 44, 254 68, 242 96 L 198 142 L 222 168 C 212 194, 164 202, 122 194 L 46 174 Z',
};

const TELEMETRY_CURVES = {
  jarama: {
    simSpeed: 'M 0 46 C 45 34, 78 24, 98 22 C 122 20, 142 94, 186 112 C 232 124, 286 98, 355 58 C 415 26, 470 20, 520 16',
    realSpeed: 'M 0 42 C 48 30, 86 18, 108 16 C 132 16, 152 82, 192 94 C 236 102, 284 78, 350 42 C 412 18, 470 14, 520 10',
    deltaValue: '-0.248s',
  },
  silverstone: {
    simSpeed: 'M 0 34 C 55 24, 102 18, 126 16 C 156 16, 178 68, 224 76 C 272 82, 334 52, 412 30 C 462 18, 495 16, 520 14',
    realSpeed: 'M 0 30 C 58 20, 110 14, 136 12 C 164 12, 186 50, 228 56 C 274 60, 332 38, 408 20 C 460 12, 495 10, 520 8',
    deltaValue: '-0.185s',
  },
};

const HERO_SUB_BY_MODE = {
  es: {
    'on-track': {
      kicker: '24H DAYTONA WINNER · F4 JARAMA · GT3 SILVERSTONE',
      serifLead: 'De exprimir milésimas',
      boldTail: 'AL DATO EN TIEMPO REAL',
    },
    'off-track': {
      kicker: 'ORANGE CX COCKPIT ANALYTICS · B.SC. COMPUTER ENGINEERING',
      serifLead: 'Ingeniería de software',
      boldTail: 'CON MENTALIDAD DE PIT-WALL',
    },
  },
  en: {
    'on-track': {
      kicker: '24H DAYTONA WINNER · F4 JARAMA · GT3 SILVERSTONE',
      serifLead: 'Extracting thousandths',
      boldTail: 'THROUGH LIVE TELEMETRY',
    },
    'off-track': {
      kicker: 'ORANGE CX COCKPIT ANALYTICS · B.SC. COMPUTER ENGINEERING',
      serifLead: 'Data & software systems',
      boldTail: 'BUILT WITH PIT-WALL SPEED',
    },
  },
  fr: {
    'on-track': {
      kicker: 'VAINQUEUR 24H DAYTONA · F4 JARAMA · GT3 SILVERSTONE',
      serifLead: 'Gagner des millièmes',
      boldTail: 'PAR LA TÉLÉMÉTRIE PURE',
    },
    'off-track': {
      kicker: 'ORANGE CX COCKPIT ANALYTICS · INGÉNIERIE INFORMATIQUE',
      serifLead: 'Ingénierie des données',
      boldTail: 'AVEC L’EXIGENCE F1',
    },
  },
} as const;

export function PitWallShell() {
  const locale = usePitWallStore((s) => s.locale);
  const trackMode = usePitWallStore((s) => s.trackMode);
  const setTrackMode = usePitWallStore((s) => s.setTrackMode);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const activeTrackId = usePitWallStore((s) => s.activeTrackId);
  const setActiveTrackId = usePitWallStore((s) => s.setActiveTrackId);

  const [telemetryPreset, setTelemetryPreset] = useState<'jarama' | 'silverstone'>('jarama');
  const [openDomain, setOpenDomain] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const dict = getDictionary(locale);
  const heroCopy = HERO_SUB_BY_MODE[locale][trackMode];

  const currentSession =
    dict.simToReal.sessions.find((s) => s.id === activeTrackId) ?? dict.simToReal.sessions[0];
  const currentTelemetry =
    dict.telemetryLab.presets.find((p) => p.id === telemetryPreset) ??
    dict.telemetryLab.presets[0];
  const trace = TELEMETRY_CURVES[telemetryPreset];

  const clickSound = (freq = 960) => {
    if (audioEnabled) playTactileClick(freq);
  };

  const handleCopyEmail = async () => {
    clickSound(1180);
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    clickSound(1240);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '');
    const email = String(fd.get('email') || '');
    const message = String(fd.get('message') || '');
    const subject = encodeURIComponent(`[Hugo Thibault] ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.open(`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`, '_blank');
    setFormSent(true);
  };

  return (
    <div className="relative">
      {/* =====================================================================
          HERO — LANDO NORRIS / OFF+BRAND MONUMENTAL 3-LAYER LOCKUP
          Layer 0: Organic Topographic Lines + Giant 16vw Wall-to-Wall Name
          Layer 1 (z-5 in WindTunnelCanvas): Studio-Lit 3D Topographic F1 Helmet
          Layer 2 (z-20): Editorial Serif Italic + Bold Foreground Lockup
      ===================================================================== */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian px-4 pb-8 pt-24 sm:px-8 sm:pb-12 sm:pt-28"
      >
        <TopographicLines variant="volt-subtle" />

        {/* Top Kicker Row */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-smoke-400">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-volt" />
            {heroCopy.kicker}
          </span>
          <span className="hidden sm:inline">{SITE_CONFIG.location[locale]}</span>
        </div>

        {/* Center Monumental Display Typography (Sandwiched Behind the 3D Helmet!) */}
        <div className="pointer-events-none relative z-[1] my-auto select-none py-8 text-center">
          <h1 className="flex flex-col items-center leading-[0.83] tracking-[-0.03em]">
            <span className="font-display text-[22vw] font-bold uppercase text-bone sm:text-[18.5vw] lg:text-[16.5vw]">
              HUGO
            </span>
            <span className="font-display text-[20vw] font-bold uppercase text-stroke-volt sm:text-[16.5vw] lg:text-[14.8vw]">
              THIBAULT
            </span>
          </h1>
        </div>

        {/* Foreground Editorial Bar (Sitting in front of the 3D Helmet at z-20) */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Bottom-Left: Serif Italic + Bold Statement + Handwritten Signature */}
          <div className="lg:col-span-5">
            <div className="font-serif text-3xl italic leading-none text-volt sm:text-5xl">
              {heroCopy.serifLead}
            </div>
            <div className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-bone sm:text-4xl">
              {heroCopy.boldTail}
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-smoke-300">
              {dict.hero.bio}
            </p>
            <div className="mt-4 flex items-center gap-5">
              <HugoSignature className="h-9 w-auto text-volt" />
              {/* Mobile ON/OFF Track quick switch */}
              <button
                type="button"
                onClick={() => {
                  clickSound(1020);
                  setTrackMode(trackMode === 'on-track' ? 'off-track' : 'on-track');
                }}
                className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-volt md:hidden"
              >
                {trackMode === 'on-track' ? 'SWITCH → OFF TRACK' : 'SWITCH → ON TRACK'}
              </button>
            </div>
          </div>

          {/* Center Scroll Down Cue */}
          <div className="hidden justify-center lg:col-span-2 lg:flex">
            <button
              type="button"
              onClick={() => {
                clickSound(880);
                scrollToSector('about');
              }}
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-obsidian/60 text-bone backdrop-blur-md transition-all hover:border-volt hover:bg-volt hover:text-obsidian"
              aria-label="Scroll to Story"
              data-cursor="interactive"
            >
              <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </div>

          {/* Bottom-Right: Clean Borderless Editorial Stat Strip */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-5">
            {dict.hero.highlights.map((h) => (
              <div key={h.title} className="border-t border-white/15 pt-3">
                <div className="font-display text-2xl font-bold uppercase tracking-tight text-volt sm:text-3xl tabular-telemetry">
                  {h.value.replace(' 🏆', '')}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-bone">{h.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          KINETIC VOLT MARQUEE RIBBON (#D2FF00 FULL-BLEED)
      ===================================================================== */}
      <div className="relative z-20 overflow-hidden bg-volt py-4 text-obsidian">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-10">
              <span className="font-display text-2xl font-bold uppercase tracking-tight sm:text-4xl">
                24H DAYTONA WINNER
              </span>
              <span className="font-serif text-2xl italic sm:text-4xl">Formula 4 Jarama</span>
              <span className="text-xl">✦</span>
              <span className="font-display text-2xl font-bold uppercase tracking-tight sm:text-4xl">
                ORANGE CX ANALYTICS
              </span>
              <span className="font-serif text-2xl italic sm:text-4xl">Silverstone GT3</span>
              <span className="text-xl">✦</span>
              <span className="font-display text-2xl font-bold uppercase tracking-tight sm:text-4xl">
                PYTHON · SQL · FASTF1
              </span>
              <span className="font-serif text-2xl italic sm:text-4xl">McLaren Arctic -22°C</span>
              <span className="text-xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          CHAPTER 01 // ABOUT — HIGH-CONTRAST #F3F3EE BONE EDITORIAL SPREAD
          (Zero dark terminal boxes! Pure OFF+BRAND magazine typography & curve mask)
      ===================================================================== */}
      <section
        id="about"
        className="relative z-20 overflow-hidden rounded-b-[40px] bg-bone px-4 py-24 text-obsidian sm:rounded-b-[64px] sm:px-8 sm:py-36"
      >
        <TopographicLines variant="dark-on-bone" />

        <div className="relative z-10 mx-auto max-w-[1480px]">
          {/* Huge Editorial Mix Headline (Bold Condensed + Instrument Serif Italic) */}
          <div className="max-w-5xl">
            <span className="inline-block rounded-full bg-obsidian px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-volt">
              {dict.about.chapter}
            </span>

            <h2 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.92] tracking-[-0.02em] text-obsidian sm:text-7xl lg:text-[5.8rem]">
              {dict.about.title}
            </h2>
          </div>

          {/* 2-Column Editorial Magazine Spread */}
          <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Rounded-Arch Portrait / 3D Biometric Helmet Cutout Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[32px] bg-obsidian p-4 text-bone shadow-2xl">
                <LidarPortraitStage />
                <div className="flex items-center justify-between px-3 pb-2 pt-4">
                  <div>
                    <div className="font-display text-lg font-bold uppercase tracking-wide text-bone">
                      Hugo Thibault
                    </div>
                    <div className="font-serif text-base italic text-volt">
                      Data Engineer &amp; Driver
                    </div>
                  </div>
                  <HugoSignature className="h-8 w-auto text-volt" />
                </div>
              </div>
            </div>

            {/* Right: Airy Editorial Story + Clean Expandable Pillars */}
            <div className="lg:col-span-7">
              <div className="space-y-6 text-lg leading-relaxed text-obsidian/85 sm:text-xl">
                {dict.about.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'font-medium text-obsidian text-xl sm:text-2xl leading-snug' : ''}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Editorial Serif Pull-Quote */}
              <blockquote className="my-10 border-l-4 border-obsidian pl-6">
                <p className="font-serif text-2xl italic leading-snug text-obsidian sm:text-3xl">
                  “{dict.about.calloutBody}”
                </p>
              </blockquote>

              {/* Clean Minimalist Accordion Rows (Replacing clunky terminal box) */}
              <div className="mt-10 divide-y divide-obsidian/15 border-y border-obsidian/15">
                {[
                  {
                    title: 'ORANGE ESPAÑA — CX COCKPIT ANALYTICS',
                    tag: 'DATA & BI',
                    items: dict.about.diagnosticOutput.orange,
                  },
                  {
                    title: 'SIM-TO-REAL — DAYTONA 24H, F4 & GT3',
                    tag: 'MOTORSPORT',
                    items: dict.about.diagnosticOutput.motorsport,
                  },
                  {
                    title: SITE_CONFIG.universityName.toUpperCase(),
                    tag: 'ENGINEERING',
                    items: dict.about.diagnosticOutput.academic,
                  },
                ].map((row, idx) => {
                  const isOpen = openDomain === idx;
                  return (
                    <div key={row.title} className="py-5">
                      <button
                        type="button"
                        onClick={() => {
                          clickSound(980);
                          setOpenDomain(isOpen ? -1 : idx);
                        }}
                        className="flex w-full items-center justify-between gap-4 text-left"
                        data-cursor="interactive"
                      >
                        <div className="flex items-center gap-4">
                          <span className="rounded-full bg-obsidian/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-obsidian">
                            {row.tag}
                          </span>
                          <span className="font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
                            {row.title}
                          </span>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-obsidian text-volt">
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>

                      {isOpen && (
                        <ul className="mt-4 space-y-2 pl-2 font-mono text-xs text-obsidian/75 sm:pl-20">
                          {row.items.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 02 // SIM-TO-REAL — MONUMENTAL TRACK SHOWCASE ON OBSIDIAN
      ===================================================================== */}
      <section
        id="sim-to-real"
        className="relative z-20 mx-auto max-w-[1520px] px-4 py-28 sm:px-8 sm:py-36"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-volt">
              {dict.simToReal.chapter}
            </div>
            <h2 className="mt-3 flex flex-wrap items-baseline gap-x-4 font-display text-5xl font-bold uppercase leading-[0.88] text-bone sm:text-7xl lg:text-8xl">
              <span>SIM</span>
              <span className="font-serif text-5xl font-normal italic lowercase text-volt sm:text-7xl lg:text-8xl">
                to
              </span>
              <span>REAL</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-smoke-300 sm:text-base">
            {dict.simToReal.subtitle}
          </p>
        </div>

        {/* Sleek Pill Track Selector */}
        <div className="mt-12 flex flex-wrap gap-2.5">
          {dict.simToReal.sessions.map((session, i) => {
            const active = session.id === activeTrackId;
            return (
              <button
                key={session.id}
                type="button"
                onClick={() => {
                  clickSound(960);
                  setActiveTrackId(session.id as TrackSessionId);
                }}
                className={`rounded-full px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider transition-all sm:text-base ${
                  active
                    ? 'bg-volt text-obsidian scale-[1.03]'
                    : 'bg-obsidian-800 text-smoke-300 hover:bg-obsidian-700 hover:text-bone'
                }`}
                data-cursor="interactive"
              >
                0{i + 1} · {session.circuit}
              </button>
            );
          })}
        </div>

        {/* Active Circuit Editorial Spread */}
        <div className="mt-10 grid grid-cols-1 gap-8 rounded-[36px] bg-obsidian-800/90 p-6 backdrop-blur-xl sm:p-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Topographic Circuit Contour + Giant Number */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-obsidian p-8 lg:col-span-5">
            <TopographicLines variant="volt-subtle" />

            <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-smoke-400">
              <span>{currentSession.category}</span>
              <span className="text-volt">{currentSession.countryCode}</span>
            </div>

            {/* Dynamic Volt Track Silhouette */}
            <div className="relative z-10 my-6 flex items-center justify-center">
              <svg viewBox="0 0 300 240" className="h-52 w-full max-w-xs overflow-visible">
                <path
                  d={TRACK_SVG_PATHS[currentSession.id]}
                  fill="none"
                  stroke="rgba(210,255,0,0.18)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={TRACK_SVG_PATHS[currentSession.id]}
                  fill="none"
                  stroke="#D2FF00"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-smoke-400">
                EMPIRICAL DELTA
              </div>
              <div className="mt-1 font-display text-3xl font-bold uppercase text-volt sm:text-4xl tabular-telemetry">
                {currentSession.deepDive.deltaHighlight}
              </div>
            </div>
          </div>

          {/* Right: Editorial Findings & Specs */}
          <div className="lg:col-span-7 lg:pl-4">
            <span className="font-serif text-2xl italic text-volt sm:text-3xl">
              {currentSession.deepDive.badge}
            </span>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-[0.95] text-bone sm:text-5xl">
              {currentSession.circuit}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-smoke-300 sm:text-lg">
              {currentSession.summary}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
              {currentSession.specs.map((sp) => (
                <div key={sp.label}>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-smoke-400">
                    {sp.label}
                  </div>
                  <div className="mt-1 font-display text-xl font-bold uppercase text-bone sm:text-2xl tabular-telemetry">
                    {sp.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-volt">
                  {currentSession.deepDive.objectiveLabel}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-smoke-300">
                  {currentSession.deepDive.objective}
                </p>
              </div>
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bone">
                  {currentSession.deepDive.findingLabel}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-smoke-300">
                  {currentSession.deepDive.finding}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 03 // 60HZ TELEMETRY — CLEAN WIDESCREEN TRACE
      ===================================================================== */}
      <section
        id="telemetry"
        className="relative z-20 mx-auto max-w-[1520px] px-4 py-24 sm:px-8 sm:py-32"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-volt">
              {dict.telemetryLab.chapter}
            </div>
            <h2 className="mt-3 font-display text-5xl font-bold uppercase leading-[0.9] text-bone sm:text-7xl">
              {dict.telemetryLab.title}
            </h2>
          </div>

          <div className="flex rounded-full bg-obsidian-800 p-1.5">
            {dict.telemetryLab.presets.map((preset) => {
              const active = preset.id === telemetryPreset;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    clickSound(1080);
                    setTelemetryPreset(preset.id);
                  }}
                  className={`rounded-full px-5 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all sm:text-sm ${
                    active ? 'bg-volt text-obsidian' : 'text-smoke-300 hover:text-bone'
                  }`}
                  data-cursor="interactive"
                >
                  {preset.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleek Borderless Widescreen Telemetry Stage */}
        <div className="mt-12 rounded-[36px] bg-obsidian-800/85 p-6 backdrop-blur-xl sm:p-12">
          <div className="flex flex-wrap items-baseline justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider">
              <span className="flex items-center gap-2 text-smoke-300">
                <span className="h-[2px] w-6 bg-smoke-400" />
                {currentTelemetry.baselineLabel}
              </span>
              <span className="flex items-center gap-2 text-volt">
                <span className="h-[3px] w-6 bg-volt" />
                {currentTelemetry.optimizedLabel}
              </span>
            </div>

            <div className="flex items-baseline gap-6 tabular-telemetry">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-smoke-400">
                  GAIN{' '}
                </span>
                <span className="font-display text-4xl font-bold text-volt sm:text-5xl">
                  {trace.deltaValue}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-smoke-400">
                  APEX{' '}
                </span>
                <span className="font-display text-4xl font-bold text-bone sm:text-5xl">
                  {currentTelemetry.apexSpeed}
                </span>
              </div>
            </div>
          </div>

          {/* Fluid Spline Telemetry Curve */}
          <div className="my-10">
            <svg viewBox="0 0 520 135" className="h-44 w-full overflow-visible sm:h-56">
              <path
                d={trace.simSpeed}
                fill="none"
                stroke="rgba(243, 243, 238, 0.32)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d={trace.realSpeed}
                fill="none"
                stroke="#D2FF00"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
            {currentTelemetry.insights.map((ins, i) => (
              <div key={ins.label}>
                <div className="font-serif text-xl italic text-volt">
                  0{i + 1} — {ins.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-smoke-300">{ins.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 04 & 05 // EXPERIENCE & STACK — EDITORIAL CONTRAST
      ===================================================================== */}
      <section
        id="experience"
        className="relative z-20 mx-auto max-w-[1520px] px-4 py-24 sm:px-8 sm:py-32"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Orange CX Analytics Card */}
          <div className="rounded-[36px] bg-bone p-8 text-obsidian sm:p-12 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-widest">
              <span>{dict.experience.corporateLabel}</span>
              <span className="rounded-full bg-obsidian px-3.5 py-1 text-volt">
                {dict.experience.orangeRole.period}
              </span>
            </div>

            <h2 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.9] sm:text-6xl">
              {dict.experience.orangeRole.company}
            </h2>
            <div className="mt-2 font-serif text-2xl italic text-obsidian/75 sm:text-3xl">
              {dict.experience.orangeRole.role} — {dict.experience.orangeRole.department}
            </div>

            <p className="mt-6 text-base leading-relaxed text-obsidian/80 sm:text-lg">
              {dict.experience.orangeRole.summary}
            </p>

            <ul className="mt-8 space-y-3 border-t border-obsidian/15 pt-6">
              {dict.experience.orangeRole.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm font-medium sm:text-base">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-obsidian" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Python Telemetry Pipeline Card */}
          <div className="flex flex-col justify-between rounded-[36px] bg-obsidian-800 p-8 text-bone sm:p-12 lg:col-span-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-volt">
                {dict.experience.projectsLabel}
              </div>
              <h3 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.94] sm:text-5xl">
                {dict.experience.featuredProject.title}
              </h3>
              <div className="mt-2 font-serif text-2xl italic text-volt">
                {dict.experience.featuredProject.subtitle}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-smoke-300 sm:text-base">
                {dict.experience.featuredProject.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {dict.experience.featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 px-3.5 py-1 font-mono text-[11px] text-bone"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-4">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => clickSound(1040)}
                className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-obsidian transition-transform hover:scale-105"
                data-cursor="interactive"
              >
                <span>{dict.experience.featuredProject.repoCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Stack Capabilities Strip (#stack) */}
        <div id="stack" className="mt-24 pt-8">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-volt">
            {dict.stack.chapter}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/15 pt-10 md:grid-cols-3">
            {dict.stack.groups.map((group) => (
              <div key={group.id}>
                <h3 className="font-display text-3xl font-bold uppercase text-bone">
                  {group.title}
                </h3>
                <div className="font-serif text-xl italic text-volt">{group.subtitle}</div>
                <ul className="mt-6 divide-y divide-white/10">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <span className="text-bone">{item.name}</span>
                      <span className="font-mono text-xs text-smoke-400">{item.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 06 // ACHIEVEMENTS — FULL-WIDTH HOVER-FLOOD HONOURS INDEX
      ===================================================================== */}
      <section
        id="achievements"
        className="relative z-20 mx-auto max-w-[1520px] px-4 py-24 sm:px-8 sm:py-32"
      >
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-volt">
            {dict.achievements.chapter}
          </div>
          <h2 className="mt-3 font-display text-5xl font-bold uppercase leading-[0.9] text-bone sm:text-7xl">
            {dict.achievements.title}
          </h2>
        </div>

        <div className="divide-y divide-white/15 border-y border-white/15">
          {dict.achievements.items.map((item) => (
            <div
              key={item.year + item.title}
              className="group grid grid-cols-1 gap-4 px-4 py-8 transition-colors duration-300 hover:bg-volt hover:text-obsidian sm:px-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="font-display text-4xl font-bold text-volt transition-colors group-hover:text-obsidian lg:col-span-2 tabular-telemetry">
                {item.year}
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                  {item.title.replace(' 🏆', '')}
                </h3>
                <div className="font-serif text-xl italic text-smoke-300 group-hover:text-obsidian/75">
                  {item.series}
                </div>
              </div>

              <div className="text-sm leading-relaxed text-smoke-300 group-hover:text-obsidian/85 lg:col-span-5">
                <p>{item.description}</p>
                {item.extraPodia && (
                  <p className="mt-2 font-semibold text-volt group-hover:text-obsidian">
                    {item.extraPodia}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 07 // CONTACT — FULL-BLEED #D2FF00 ACID VOLT MONUMENTAL FINALE
      ===================================================================== */}
      <section
        id="contact"
        className="relative z-20 overflow-hidden rounded-t-[40px] bg-volt px-4 pb-12 pt-24 text-obsidian sm:rounded-t-[64px] sm:px-8 sm:pt-36"
      >
        <TopographicLines variant="dark-on-volt" />

        <div className="relative z-10 mx-auto max-w-[1520px]">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.22em]">
            {dict.contact.chapter}
          </div>

          {/* Wall-to-Wall Finale Display Headline */}
          <h2 className="mt-4 font-display text-[13vw] font-bold uppercase leading-[0.86] tracking-[-0.03em] text-obsidian sm:text-[10vw]">
            {locale === 'es'
              ? 'HABLEMOS.'
              : locale === 'fr'
                ? 'PARLONS-EN.'
                : "LET'S TALK."}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left: Direct Email Pill + Socials */}
            <div className="lg:col-span-5">
              <p className="font-serif text-2xl italic leading-snug sm:text-3xl">
                {dict.contact.subtitle}
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-obsidian px-7 py-4 font-mono text-xs font-bold uppercase tracking-wider text-volt transition-transform hover:scale-105"
                data-cursor="interactive"
              >
                <span>{copiedEmail ? dict.contact.copiedLabel : SITE_CONFIG.email}</span>
                {copiedEmail ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>

              <div className="mt-8 flex flex-wrap items-center gap-4 font-display text-lg font-bold uppercase">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border-2 border-obsidian px-5 py-2 transition-colors hover:bg-obsidian hover:text-volt"
                  data-cursor="interactive"
                >
                  GitHub <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border-2 border-obsidian px-5 py-2 transition-colors hover:bg-obsidian hover:text-volt"
                  data-cursor="interactive"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right: Minimalist Editorial Underline Form */}
            <form onSubmit={handleFormSubmit} className="space-y-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-wider">
                    {dict.contact.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={dict.contact.form.namePlaceholder}
                    className="mt-2 w-full border-b-2 border-obsidian/40 bg-transparent py-3 text-base font-medium text-obsidian placeholder:text-obsidian/45 focus:border-obsidian focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-wider">
                    {dict.contact.form.emailLabel}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder={dict.contact.form.emailPlaceholder}
                    className="mt-2 w-full border-b-2 border-obsidian/40 bg-transparent py-3 text-base font-medium text-obsidian placeholder:text-obsidian/45 focus:border-obsidian focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider">
                  {dict.contact.form.messageLabel}
                </label>
                <textarea
                  name="message"
                  rows={3}
                  required
                  placeholder={dict.contact.form.messagePlaceholder}
                  className="mt-2 w-full border-b-2 border-obsidian/40 bg-transparent py-3 text-base font-medium text-obsidian placeholder:text-obsidian/45 focus:border-obsidian focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-obsidian px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-volt transition-transform hover:scale-105"
                  data-cursor="interactive"
                >
                  <span>{dict.contact.form.submitLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {formSent && (
                  <span className="font-mono text-xs font-bold">
                    {dict.contact.form.successMessage}
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Editorial Bottom Signature Bar */}
          <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-obsidian/20 pt-8 sm:flex-row">
            <HugoSignature className="h-10 w-auto text-obsidian" />
            <div className="font-mono text-xs font-semibold uppercase tracking-widest">
              © {new Date().getFullYear()} HUGO THIBAULT · {SITE_CONFIG.location[locale]}
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
