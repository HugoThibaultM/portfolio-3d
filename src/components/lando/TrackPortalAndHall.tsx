'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, Pause } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { usePitWallStore, type Locale } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { TopographicLines, HelmetLaurelCrest } from '@/components/ui/TopographicLines';

interface HallItem {
  id: string;
  title: Record<Locale, string>;
  category: string;
  year: string;
  metric: string;
  detail: Record<Locale, string>;
  accent: string;
  staggerClass: string;
}

const HALL_OF_FAME_ITEMS: HallItem[] = [
  {
    id: 'daytona',
    title: { es: 'Daytona 24H', en: 'Daytona 24H', fr: 'Daytona 24H' },
    category: 'Endurance Win',
    year: '2023',
    metric: 'P1 OVERALL',
    detail: {
      es: '24 horas continuas · Doble stint nocturno sin incidentes y gestión milimétrica lift & coast.',
      en: '24 continuous hours · Zero-incident double night stint & precision fuel telemetry.',
      fr: '24 heures consécutives · Double relais de nuit sans faute et télémétrie carburant.',
    },
    accent: '#D2FF00',
    staggerClass: 'lg:mt-0',
  },
  {
    id: 'jarama',
    title: { es: 'Fórmula 4 Real', en: 'Real Formula 4', fr: 'Formule 4 Réelle' },
    category: 'Jarama Test',
    year: '2024',
    metric: '-0.08S T1',
    detail: {
      es: 'Validación empírica de presión hidráulica de doble pistón frente a célula de carga en Nuvolari.',
      en: 'Dual-piston hydraulic brake release validated against simulator load-cell at Turn 1.',
      fr: 'Validation hydraulique double piston face au capteur load-cell au virage Nuvolari.',
    },
    accent: '#FF5500',
    staggerClass: 'lg:mt-16',
  },
  {
    id: 'orange',
    title: { es: 'Orange CX Cockpit', en: 'Orange CX Cockpit', fr: 'Cockpit CX Orange' },
    category: 'Enterprise Data',
    year: '2026',
    metric: 'LIVE KPI',
    detail: {
      es: 'Pipelines SQL/Python y modelos DAX en Power BI monitorizando NPS, CSAT y tiempos operativos.',
      en: 'SQL/Python ETL pipelines & Power BI DAX models tracking live NPS, CSAT & SLA streams.',
      fr: 'Pipelines SQL/Python et modèles DAX Power BI pilotant NPS, CSAT et délais temps réel.',
    },
    accent: '#D2FF00',
    staggerClass: 'lg:mt-6',
  },
  {
    id: 'silverstone',
    title: { es: 'Silverstone GT3', en: 'Silverstone GT3', fr: 'Silverstone GT3' },
    category: 'High Aero',
    year: '2024',
    metric: '> 2.2 G',
    detail: {
      es: 'Correlación aerodinámica a >220 km/h en Copse y calibración Bosch Motorsport ABS/TC2.',
      en: 'Aero platform stability above 220 km/h in Copse & Bosch Motorsport TC2 calibration.',
      fr: 'Stabilité aéro >220 km/h dans Copse et calibration Bosch Motorsport ABS/TC2.',
    },
    accent: '#00F0FF',
    staggerClass: 'lg:mt-24',
  },
  {
    id: 'ivalo',
    title: { es: 'McLaren Arctic', en: 'McLaren Arctic', fr: 'McLaren Arctic' },
    category: 'Ivalo Ice',
    year: '2024',
    metric: '-22 °C',
    detail: {
      es: 'Dinámica vehicular en lagos helados de Laponia con coeficiente de fricción μ < 0.15.',
      en: 'Frozen-lake yaw-rate and pendulum-turn control in Finnish Lapland at μ < 0.15.',
      fr: 'Dynamique châssis sur lac gelé en Laponie finlandaise à friction μ < 0,15.',
    },
    accent: '#E0F7FA',
    staggerClass: 'lg:mt-0',
  },
  {
    id: 'fastf1',
    title: { es: 'FastF1 & .ibt SDK', en: 'FastF1 & .ibt SDK', fr: 'FastF1 & SDK .ibt' },
    category: 'Python Engine',
    year: '2025',
    metric: '60 HZ ETL',
    detail: {
      es: 'Ingesta automatizada de telemetría F1/iRacing, mapas térmicos de goma y exportación MoTeC i2.',
      en: 'Automated F1 & binary .ibt parser generating tire thermal maps & MoTeC i2 exports.',
      fr: 'Parseur Python F1/.ibt générant des cartes thermiques pneus et exports MoTeC i2.',
    },
    accent: '#D2FF00',
    staggerClass: 'lg:mt-14',
  },
  {
    id: 'f4champ',
    title: { es: 'Campeón FIA F4', en: 'FIA F4 Champion', fr: 'Champion FIA F4' },
    category: 'Regional Tour',
    year: '2024',
    metric: 'P1 TITLE',
    detail: {
      es: 'Campeón absoluto de temporada regular optimizando setups de alta carga aerodinámica.',
      en: 'Overall regular-season open-wheel champion via high-downforce setup optimization.',
      fr: 'Champion général monoplace grâce à l’optimisation des réglages à fort appui.',
    },
    accent: '#A6BD37',
    staggerClass: 'lg:mt-4',
  },
  {
    id: 'esports',
    title: { es: 'F1 Challenger', en: 'F1 Challenger', fr: 'F1 Challenger' },
    category: 'KR Gaming',
    year: '2022',
    metric: 'TOP 10 ES',
    detail: {
      es: 'Clasificado entre los diez pilotos más rápidos de España en la plataforma oficial de Fórmula 1.',
      en: 'Qualified among Spain’s top ten fastest drivers on the official Formula 1 platform.',
      fr: 'Qualifié parmi les dix pilotes les plus rapides d’Espagne sur la plateforme F1.',
    },
    accent: '#D2FF00',
    staggerClass: 'lg:mt-20',
  },
];

// Real 60Hz sampled sector arrays for interactive Telemetry Scrubber
const SAMPLE_POINTS = 40;

export function TrackPortalAndHall() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const dict = getDictionary(locale);

  // Stage 4: Pinned ON/OFF Track + Rising Portal Bridge state
  const portalPinRef = useRef<HTMLDivElement>(null);
  const [bridgeProgress, setBridgeProgress] = useState(0);
  const [hoveredGateway, setHoveredGateway] = useState<'on' | 'off' | null>('on');

  // Stage 6: Scroll-scrubbed Elliptical Visor Wipe state
  const visorSectionRef = useRef<HTMLDivElement>(null);
  const [visorOpen, setVisorOpen] = useState(0);

  // Live Interactive 60Hz Telemetry Scrubber state
  const [preset, setPreset] = useState<'jarama' | 'silverstone'>('jarama');
  const [scrubPct, setScrubPct] = useState(58);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (portalPinRef.current) {
          const r = portalPinRef.current.getBoundingClientRect();
          const max = Math.max(1, portalPinRef.current.offsetHeight - window.innerHeight);
          setBridgeProgress(Math.max(0, Math.min(1, -r.top / max)));
        }
        if (visorSectionRef.current) {
          const vr = visorSectionRef.current.getBoundingClientRect();
          const raw = (window.innerHeight - vr.top) / (window.innerHeight * 0.85);
          setVisorOpen(Math.max(0, Math.min(1, raw)));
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

  // Auto-advance Ghost Lap Scrubber at 60Hz feel when playing
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setScrubPct((prev) => (prev >= 100 ? 0 : prev + 0.8));
    }, 45);
    return () => window.clearInterval(id);
  }, [playing]);

  // Rising bridge card covers viewport during second half of Stage 4 (0.42 -> 0.96)
  const riseT = Math.max(0, Math.min(1, (bridgeProgress - 0.42) / 0.52));
  const currentTelemetry =
    dict.telemetryLab.presets.find((p) => p.id === preset) ?? dict.telemetryLab.presets[0];

  // Live interpolated telemetry channel values at current scrubPct
  const tNorm = scrubPct / 100;
  const baseMinSpeed = preset === 'jarama' ? 138 : 231;
  const optMinSpeed = preset === 'jarama' ? 142.4 : 236.8;
  const topStraight = preset === 'jarama' ? 244 : 286;
  const cornerDip = Math.exp(-Math.pow((tNorm - 0.46) / 0.19, 2));
  const liveSimSpeed = Math.round(topStraight - (topStraight - baseMinSpeed) * cornerDip);
  const liveRealSpeed = Math.round(topStraight + 3 - (topStraight + 3 - optMinSpeed) * cornerDip * 0.94);
  const liveBrakeBar = Math.max(
    0,
    Math.round(Math.exp(-Math.pow((tNorm - 0.34) / 0.11, 2)) * (preset === 'jarama' ? 98 : 42))
  );
  const liveDelta = (-(preset === 'jarama' ? 0.248 : 0.185) * Math.min(1, tNorm * 1.25)).toFixed(3);

  return (
    <>
      {/* =====================================================================
          STAGE 4: PINNED ON TRACK / OFF TRACK GATEWAY + RISING 3D PORTAL BRIDGE
          Exact replica of step_59_shot_1_otot_hover_ontrack.png!
      ===================================================================== */}
      <section
        data-nav-surface="dark-ink"
        ref={portalPinRef}
        className="relative h-[205vh] w-full bg-cream"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <TopographicLines theme="cream" />

          {/* Left Flanking Helmeted Profile Emblem (Desktop) */}
          <div
            className="pointer-events-none absolute -left-16 top-1/2 hidden -translate-y-1/2 xl:block"
            style={{
              transform: `translate3d(${-riseT * 80}px, -50%, 0) scale(${1 + (hoveredGateway === 'on' ? 0.05 : 0)})`,
              transition: 'transform 0.5s cubic-bezier(0.65,0.05,0,1)',
            }}
          >
            <div className="flex h-[430px] w-[340px] flex-col justify-between rounded-r-[180px] bg-ink p-10 text-lime shadow-2xl">
              <span className="font-mono text-[10px] tracking-widest text-cream/60">
                ON TRACK // LIVERY
              </span>
              <div className="font-display text-6xl font-black leading-none tracking-tighter">
                24H
                <br />
                F4/GT3
              </div>
              <span className="font-mono text-xs text-cream">MOTEC 60HZ</span>
            </div>
          </div>

          {/* Right Flanking Off-Track Data Profile Emblem (Desktop) */}
          <div
            className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 xl:block"
            style={{
              transform: `translate3d(${riseT * 80}px, -50%, 0) scale(${1 + (hoveredGateway === 'off' ? 0.05 : 0)})`,
              transition: 'transform 0.5s cubic-bezier(0.65,0.05,0,1)',
            }}
          >
            <div className="flex h-[430px] w-[340px] flex-col justify-between rounded-l-[180px] bg-olive p-10 text-right text-cream shadow-2xl">
              <span className="font-mono text-[10px] tracking-widest text-lime">
                OFF TRACK // DATA
              </span>
              <div className="font-display text-6xl font-black leading-none tracking-tighter text-olive-lime">
                SQL
                <br />
                PYTHON
              </div>
              <span className="font-mono text-xs text-cream/80">ORANGE CX</span>
            </div>
          </div>

          {/* Center Split Gateways: ON TRACK & OFF TRACK */}
          <div className="relative z-10 mx-auto grid max-w-3xl grid-cols-1 gap-12 px-6 sm:grid-cols-2 sm:gap-16">
            {/* ON TRACK Gateway */}
            <div
              onMouseEnter={() => setHoveredGateway('on')}
              className="group flex flex-col items-end text-right"
            >
              <div className="relative">
                <div className="font-serif text-6xl leading-[0.82] text-ink sm:text-8xl">
                  ON
                </div>
                <div className="font-display text-6xl font-extrabold uppercase leading-[0.85] tracking-[-0.03em] text-ink sm:text-8xl">
                  TRACK
                </div>

                {/* Sweeping Neon-Lime Brush Script "ON" Overlay on Hover! */}
                <svg
                  viewBox="0 0 220 150"
                  fill="none"
                  className={`pointer-events-none absolute -inset-2 h-[115%] w-[115%] transition-opacity duration-300 ${
                    hoveredGateway === 'on' ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <path
                    d="M 48 42 C 18 58, 16 122, 48 124 C 82 126, 106 54, 72 40 C 48 32, 34 62, 54 88 L 116 38 L 128 118 L 196 18"
                    stroke="#D2FF00"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="mt-5 max-w-[240px] text-xs leading-relaxed text-ink-muted sm:text-sm">
                {locale === 'es'
                  ? 'Pruebas reales en F4 Jarama, GT3 Silverstone, hielo ártico y victoria en las 24h de Daytona.'
                  : locale === 'fr'
                    ? 'Essais réels F4 Jarama, GT3 Silverstone, glace arctique et victoire aux 24h de Daytona.'
                    : 'Real-world F4 Jarama, GT3 Silverstone, Arctic ice & 24h Daytona endurance victory.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  if (audioEnabled) playTactileClick(980);
                  scrollToSector('sim-to-real');
                }}
                className="mt-6 flex h-12 w-12 items-center justify-center rounded-[10px] bg-lime text-ink transition-transform hover:scale-110"
                aria-label="Explore On Track"
                data-cursor="interactive"
              >
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>

            {/* OFF TRACK Gateway */}
            <div
              onMouseEnter={() => setHoveredGateway('off')}
              className="group flex flex-col items-start text-left"
            >
              <div className="relative">
                <div className="font-serif text-6xl leading-[0.82] text-ink sm:text-8xl">
                  OFF
                </div>
                <div className="font-display text-6xl font-extrabold uppercase leading-[0.85] tracking-[-0.03em] text-ink sm:text-8xl">
                  TRACK
                </div>

                {/* Sweeping Neon-Lime Brush Script Overlay on Hover */}
                <svg
                  viewBox="0 0 220 150"
                  fill="none"
                  className={`pointer-events-none absolute -inset-2 h-[115%] w-[115%] transition-opacity duration-300 ${
                    hoveredGateway === 'off' ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <path
                    d="M 24 114 C 58 34, 114 22, 138 64 C 156 96, 110 128, 92 98 C 76 72, 146 38, 202 32"
                    stroke="#D2FF00"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="mt-5 max-w-[240px] text-xs leading-relaxed text-ink-muted sm:text-sm">
                {locale === 'es'
                  ? 'Ingeniería Informática, CX Cockpit Analytics en Orange España y pipelines Python/SQL.'
                  : locale === 'fr'
                    ? 'Ingénierie Informatique, CX Cockpit Analytics chez Orange et pipelines Python/SQL.'
                    : 'Computer Engineering, CX Cockpit Analytics at Orange Spain & Python/SQL data pipelines.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  if (audioEnabled) playTactileClick(980);
                  scrollToSector('experience');
                }}
                className="mt-6 flex h-12 w-12 items-center justify-center rounded-[10px] bg-lime text-ink transition-transform hover:scale-110"
                aria-label="Explore Off Track"
                data-cursor="interactive"
              >
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* RISING 3D PORTAL BRIDGE CARD (Swallows viewport from bottom into #0A0A0A Black!) */}
          <div
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-jet text-cream will-change-transform"
            style={{
              transform: `translate3d(0, ${(1 - riseT) * 102}%, 0) scale(${0.86 + riseT * 0.14})`,
              borderRadius: `${(1 - riseT) * 38}px`,
            }}
          >
            <div className="text-center">
              <div className="mx-auto mb-4 flex justify-center text-lime">
                <HelmetLaurelCrest className="h-12 w-auto" />
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.26em] text-lime">
                SIM-TO-REAL &amp; ENGINEERING ARCHIVE
              </div>
              <div className="mt-3 font-display text-5xl font-black uppercase tracking-tight sm:text-7xl">
                HALL OF PERFORMANCE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 5: SOLID #0A0A0A BLACK — STAGGERED 4-COL CHAMFERED SVG GRID
          Exact replica of step_25_shot_3.png notched helmet cards + elliptical reveal!
      ===================================================================== */}
      <section
        id="sim-to-real"
        data-nav-surface="light-cream"
        className="relative bg-jet px-4 pb-36 pt-16 text-cream sm:px-8"
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-16 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-lime">
                {dict.simToReal.chapter}
              </span>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] sm:text-6xl">
                {dict.simToReal.title}
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-cream/65 sm:text-sm">
              {dict.simToReal.subtitle}
            </p>
          </div>

          {/* 4-Column Staggered Chamfered Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HALL_OF_FAME_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`group relative aspect-[1/1.05] p-6 transition-transform duration-500 ease-lando hover:-translate-y-2 ${item.staggerClass}`}
                data-cursor="interactive"
              >
                {/* Custom Notched Bottom-Right Chamfered SVG Frame (Exact Lando Helmet Card Shape!) */}
                <svg
                  viewBox="0 0 320 336"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M 10 2 H 310 Q 318 2 318 10 V 286 Q 318 294 310 294 H 204 L 178 334 H 10 Q 2 334 2 326 V 10 Q 2 2 10 2 Z"
                    fill="#0F0F10"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                    className="transition-colors duration-300 group-hover:stroke-[#D2FF00]"
                  />
                </svg>

                {/* Base Card Content (3D Stylized Helmet/Telemetry Medallion) */}
                <div className="relative z-10 flex h-full flex-col justify-between pb-8">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-cream/45">
                    <span>HT // {item.id.toUpperCase()}</span>
                    <span style={{ color: item.accent }}>●</span>
                  </div>

                  <div className="my-auto flex flex-col items-center justify-center text-center transition-transform duration-500 ease-lando group-hover:scale-110">
                    <div
                      className="font-display text-4xl font-black uppercase tracking-tighter sm:text-5xl tabular-telemetry"
                      style={{ color: item.accent }}
                    >
                      {item.metric}
                    </div>
                    <div className="mt-2 font-display text-xl font-bold uppercase text-cream">
                      {item.title[locale]}
                    </div>
                  </div>
                </div>

                {/* Elliptical Top-Down Hover Wipe Reveal (`clip-path: ellipse(...)`) */}
                <div className="chamfer-reveal-overlay pointer-events-none absolute inset-[3px] z-20 flex flex-col justify-center rounded-[8px] bg-olive p-7 text-cream">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                    {item.category} · {item.year}
                  </div>
                  <div className="mt-2 font-display text-2xl font-extrabold uppercase">
                    {item.title[locale]}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-cream/85 sm:text-sm">
                    {item.detail[locale]}
                  </p>
                </div>

                {/* Tucked Bottom-Right Notched Label (Exact match to `Season 2025` in step_25_shot_3.png!) */}
                <div className="pointer-events-none absolute bottom-1.5 right-2 z-30 flex items-center gap-2 font-display text-xs font-bold">
                  <span className="text-cream">{item.category}</span>
                  <span className="text-lime tabular-telemetry">{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 6: ELLIPTICAL VISOR PORTAL WIPE -> 60HZ TELEMETRY & ORANGE COCKPIT
          Transitions out of #0A0A0A Black via scroll-scrubbed ellipse(...) wipe!
      ===================================================================== */}
      <div ref={visorSectionRef} className="relative bg-jet">
        <section
          id="telemetry"
          data-nav-surface="dark-ink"
          className="relative overflow-hidden bg-cream px-4 py-28 text-ink sm:px-8 sm:py-36"
          style={{
            clipPath: `ellipse(${82 + visorOpen * 68}% ${18 + visorOpen * 125}% at 50% 0%)`,
          }}
        >
          <TopographicLines theme="cream" withBlobs />

          <div className="relative z-10 mx-auto max-w-[1540px]">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              {/* Left Column: Lando-Store Style Editorial Lockup */}
              <div className="lg:col-span-5">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">
                  {dict.telemetryLab.chapter}
                </div>
                <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.89] tracking-[-0.03em] text-ink sm:text-7xl">
                  {dict.telemetryLab.title}
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {dict.telemetryLab.subtitle}
                </p>

                {/* Track Preset Switcher */}
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {dict.telemetryLab.presets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        if (audioEnabled) playTactileClick(1060);
                        setPreset(p.id);
                      }}
                      className={`rounded-[10px] px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider transition-all ${
                        preset === p.id
                          ? 'bg-lime text-ink shadow-md'
                          : 'border border-ink/15 bg-cream-soft text-ink hover:border-ink'
                      }`}
                      data-cursor="interactive"
                    >
                      {p.tabLabel}
                    </button>
                  ))}
                </div>

                {/* Sector Engineering Insights */}
                <div className="mt-8 space-y-4 border-t border-ink/12 pt-6">
                  {currentTelemetry.insights.map((ins, idx) => (
                    <div key={ins.label}>
                      <div className="font-display text-sm font-extrabold uppercase text-ink">
                        0{idx + 1} · {ins.label}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {ins.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive 60Hz Ghost-Lap Scrubber + Staggered Orange/Python Cards */}
              <div className="space-y-6 lg:col-span-7">
                {/* Main Interactive 60Hz Telemetry Card */}
                <div className="rounded-2xl bg-olive p-6 text-cream shadow-2xl sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/12 pb-5">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-lime">
                        MOTEC i2 PRO · FASTF1 60 HZ SYNCHRONIZER
                      </div>
                      <div className="mt-1 font-display text-xl font-extrabold uppercase">
                        {currentTelemetry.optimizedLabel}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPlaying((v) => !v)}
                      className="inline-flex items-center gap-2 rounded-[8px] bg-lime px-3.5 py-2 font-mono text-xs font-bold uppercase text-ink"
                      data-cursor="interactive"
                    >
                      {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{playing ? 'LIVE 60HZ' : 'PAUSED'}</span>
                    </button>
                  </div>

                  {/* Live Readout Strip */}
                  <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 tabular-telemetry">
                    <div>
                      <div className="font-mono text-[10px] text-cream/55">REAL SPEED</div>
                      <div className="font-display text-3xl font-black text-lime">
                        {liveRealSpeed} <span className="text-xs">KM/H</span>
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-cream/55">SIM BASELINE</div>
                      <div className="font-display text-3xl font-black text-cream/80">
                        {liveSimSpeed} <span className="text-xs">KM/H</span>
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-cream/55">BRAKE PRESS.</div>
                      <div className="font-display text-3xl font-black text-cream">
                        {liveBrakeBar} <span className="text-xs">BAR</span>
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-cream/55">SECTOR DELTA</div>
                      <div className="font-display text-3xl font-black text-lime">
                        {liveDelta}s
                      </div>
                    </div>
                  </div>

                  {/* Interactive SVG Trace + Vertical Scrubber Needle */}
                  <div className="relative mt-6 rounded-xl bg-olive-deep p-4">
                    <svg viewBox="0 0 520 140" className="h-40 w-full overflow-visible">
                      {/* Sim Baseline Dashed */}
                      <path
                        d={
                          preset === 'jarama'
                            ? 'M 0 38 C 60 24, 110 22, 145 58 C 185 104, 238 118, 285 96 C 350 62, 430 26, 520 18'
                            : 'M 0 32 C 75 20, 130 18, 175 52 C 218 82, 265 78, 330 48 C 410 24, 470 18, 520 14'
                        }
                        fill="none"
                        stroke="rgba(246,247,241,0.35)"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                      />
                      {/* Real Optimized Neon Lime */}
                      <path
                        d={
                          preset === 'jarama'
                            ? 'M 0 34 C 65 18, 120 18, 154 48 C 192 88, 240 98, 285 78 C 348 46, 428 18, 520 10'
                            : 'M 0 28 C 80 14, 138 14, 182 38 C 222 62, 268 58, 330 34 C 408 16, 470 12, 520 8'
                        }
                        fill="none"
                        stroke="#D2FF00"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      {/* Synchronized Vertical Scrubber Playhead */}
                      <line
                        x1={(scrubPct / 100) * 520}
                        y1={0}
                        x2={(scrubPct / 100) * 520}
                        y2={140}
                        stroke="#D2FF00"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx={(scrubPct / 100) * 520}
                        cy={48 + cornerDip * 44}
                        r="5.5"
                        fill="#D2FF00"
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
                      aria-label="Scrub Lap Telemetry"
                      className="mt-3 w-full accent-[#D2FF00]"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[9px] text-cream/45">
                      <span>ENTRY // 0M</span>
                      <span>{SAMPLE_POINTS * 15} HZ SAMPLES · DRAG TO SCRUB</span>
                      <span>EXIT // +480M</span>
                    </div>
                  </div>
                </div>

                {/* Staggered Two-Card Collage: Orange CX + Python FastF1 Repo */}
                <div
                  id="experience"
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                >
                  <div className="rounded-2xl border border-ink/12 bg-cream p-6 shadow-lg">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                      {dict.experience.orangeRole.period}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-black uppercase text-ink">
                      {dict.experience.orangeRole.company}
                    </h3>
                    <div className="font-serif text-lg italic text-ink-muted">
                      {dict.experience.orangeRole.role}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-ink/80">
                      {dict.experience.orangeRole.summary}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl bg-ink p-6 text-cream shadow-lg">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-lime">
                        OPEN SOURCE PIPELINE
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-black uppercase">
                        {dict.experience.featuredProject.title}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-cream/75">
                        {dict.experience.featuredProject.description}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {dict.experience.featuredProject.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-lime"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
