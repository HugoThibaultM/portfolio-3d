'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getDictionary } from '@/i18n';
import { usePitWallStore, type Locale } from '@/store/usePitWallStore';
import { LaminarStreamlines } from '@/components/ui/AeroVisuals';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TOKENS: Record<Locale, { text: string; accent?: 'signal' | 'arctic' }[]> = {
  es: [
    { text: 'Analizando' },
    { text: 'milisegundos' },
    { text: 'a' },
    { text: '60 Hz,' },
    { text: 'automatizando' },
    { text: 'pipelines', accent: 'arctic' },
    { text: 'de' },
    { text: 'datos' },
    { text: 'y' },
    { text: 'convirtiendo' },
    { text: 'telemetría' },
    { text: 'pura' },
    { text: 'en' },
    { text: 'decisiones', accent: 'signal' },
    { text: 'en' },
    { text: 'circuito' },
    { text: 'y' },
    { text: 'en' },
    { text: 'Orange CX.', accent: 'signal' },
  ],
  en: [
    { text: 'Dissecting' },
    { text: 'milliseconds' },
    { text: 'at' },
    { text: '60 Hz,' },
    { text: 'engineering' },
    { text: 'real-time', accent: 'arctic' },
    { text: 'data' },
    { text: 'pipelines,' },
    { text: 'and' },
    { text: 'turning' },
    { text: 'raw' },
    { text: 'telemetry' },
    { text: 'into' },
    { text: 'precision', accent: 'signal' },
    { text: 'decisions' },
    { text: 'on' },
    { text: 'track' },
    { text: 'and' },
    { text: 'at' },
    { text: 'Orange CX.', accent: 'signal' },
  ],
  fr: [
    { text: 'Analyser' },
    { text: 'chaque' },
    { text: 'milliseconde' },
    { text: 'à' },
    { text: '60 Hz,' },
    { text: 'bâtir' },
    { text: 'des' },
    { text: 'pipelines', accent: 'arctic' },
    { text: 'temps' },
    { text: 'réel' },
    { text: 'et' },
    { text: 'transformer' },
    { text: 'la' },
    { text: 'télémétrie' },
    { text: 'en' },
    { text: 'décisions', accent: 'signal' },
    { text: 'sur' },
    { text: 'piste' },
    { text: 'et' },
    { text: 'chez' },
    { text: 'Orange CX.', accent: 'signal' },
  ],
};

interface CurvedSlide {
  id: string;
  tag: string;
  metric: string;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  tone: 'midnight' | 'signal-edge' | 'arctic-edge';
}

const CURVED_TIMELINE: CurvedSlide[] = [
  {
    id: 'daytona',
    tag: '01 // 24H ENDURANCE',
    metric: 'P1 WINNER',
    title: { es: '24 Horas de Daytona', en: '24 Hours of Daytona', fr: '24 Heures de Daytona' },
    caption: {
      es: 'Doble stint nocturno sin errores · Estrategia de combustible lift & coast en vivo.',
      en: 'Incident-free double night stint · Live fuel telemetry & endurance strategy.',
      fr: 'Double relais nocturne sans erreur · Stratégie carburant en direct.',
    },
    tone: 'signal-edge',
  },
  {
    id: 'jarama',
    tag: '02 // FORMULA 4 REAL',
    metric: '-0.08S T1',
    title: { es: 'Test Privado Jarama', en: 'Jarama F4 Private Test', fr: 'Essais F4 Jarama' },
    caption: {
      es: 'Descompresión hidráulica de freno en Nuvolari correlacionada contra simulador.',
      en: 'Hydraulic master-cylinder release correlated against load-cell sim baseline.',
      fr: 'Décompression hydraulique au T1 corrélée au simulateur MoTeC.',
    },
    tone: 'midnight',
  },
  {
    id: 'orange',
    tag: '03 // ORANGE ESPAÑA',
    metric: 'CX COCKPIT',
    title: { es: 'Analítica CX en Tiempo Real', en: 'Real-Time CX Analytics', fr: 'Analytique CX Temps Réel' },
    caption: {
      es: 'Pipelines ETL con SQL y Python alimentando modelos DAX ejecutivos en Power BI.',
      en: 'SQL & Python ETL pipelines powering live Power BI DAX executive cockpits.',
      fr: 'Pipelines ETL SQL/Python pilotant les tableaux de bord DAX Power BI.',
    },
    tone: 'arctic-edge',
  },
  {
    id: 'silverstone',
    tag: '04 // GT3 COMPETITION',
    metric: '> 2.2 G',
    title: { es: 'Silverstone GP · Copse', en: 'Silverstone GP · Copse', fr: 'Silverstone GP · Copse' },
    caption: {
      es: 'Carga aerodinámica >220 km/h y ajuste fino del control de tracción Bosch TC2.',
      en: 'High-speed aero platform above 220 km/h & Bosch Motorsport TC2 calibration.',
      fr: 'Plateforme aéro >220 km/h et calibration Bosch Motorsport TC2.',
    },
    tone: 'midnight',
  },
  {
    id: 'ivalo',
    tag: '05 // MCLAREN ARCTIC',
    metric: '-22 °C ICE',
    title: { es: 'Laponia · Hielo Puro', en: 'Lapland · Pure Ice Lab', fr: 'Laponie · Glace Vive' },
    caption: {
      es: 'Dominio del ángulo de deriva (yaw rate) y pendulum turn a fricción μ < 0.15.',
      en: 'Yaw-rate stabilization & pendulum-turn dynamics on frozen lakes (μ < 0.15).',
      fr: 'Maîtrise du lacet et appel/contre-appel sur lac gelé (μ < 0,15).',
    },
    tone: 'arctic-edge',
  },
  {
    id: 'monaco',
    tag: '06 // FIA PADDOCK OPS',
    metric: 'PIT-WALL',
    title: { es: 'GP Mónaco & 24h Dubái', en: 'Monaco GP & Dubai 24h', fr: 'GP Monaco & 24h Dubaï' },
    caption: {
      es: 'Arquitectura de decisión bajo Safety Car y Code 60 aplicada a KPIs críticos.',
      en: 'Safety Car & Code 60 live decision architecture mirrored in CX operations.',
      fr: 'Décision stratégique sous Safety Car transposée aux opérations CX.',
    },
    tone: 'signal-edge',
  },
  {
    id: 'fastf1',
    tag: '07 // PYTHON ENGINE',
    metric: '60 HZ .IBT',
    title: { es: 'FastF1 & MoTeC Pipeline', en: 'FastF1 & MoTeC Pipeline', fr: 'Pipeline FastF1 & MoTeC' },
    caption: {
      es: 'Ingesta binaria en Python, mapas térmicos de goma y exportación a MoTeC i2 Pro.',
      en: 'Python binary .ibt ingestion, tire heatmaps & native MoTeC i2 Pro export.',
      fr: 'Parseur Python .ibt, cartes thermiques pneus et export MoTeC i2 Pro.',
    },
    tone: 'midnight',
  },
];

export function ManifestoAndCurvedTrack() {
  const locale = usePitWallStore((s) => s.locale);
  const dict = getDictionary(locale);
  const tokens = MANIFESTO_TOKENS[locale];

  const manifestoRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  // Original Stage 2 Animation: Word-by-word scroll-scrubbed illumination!
  useEffect(() => {
    const el = manifestoRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.illum-word');
      gsap.fromTo(
        words,
        { opacity: 0.14, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.55,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [locale]);

  // Original Stage 3 Animation: 3D Cylindrical Depth-Arc Horizontal Track
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const pin = pinRef.current;
        if (!pin) return;
        const r = pin.getBoundingClientRect();
        const max = Math.max(1, pin.offsetHeight - window.innerHeight);
        setProgress(Math.max(0, Math.min(1, -r.top / max)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* =====================================================================
          STAGE 2 (ORIGINAL): WORD-BY-WORD ILLUMINATION MANIFESTO (DAYTONA MIDNIGHT)
      ===================================================================== */}
      <section
        id="about"
        data-nav-surface="light-cream"
        ref={manifestoRef}
        className="relative overflow-hidden bg-midnight px-5 py-28 text-glacier sm:px-10 sm:py-40"
      >
        <LaminarStreamlines theme="midnight" />

        <div className="relative z-10 mx-auto max-w-[1380px]">
          <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-signal">
            <span className="h-[1px] w-10 bg-signal" />
            <span>{dict.about.chapter}</span>
          </div>

          <h2 className="flex flex-wrap gap-x-3 gap-y-2 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:gap-x-4 sm:text-6xl lg:text-[4.8rem]">
            {tokens.map((w, i) => (
              <span
                key={i}
                className={`illum-word inline-block ${
                  w.accent === 'signal'
                    ? 'font-serif font-normal italic text-signal'
                    : w.accent === 'arctic'
                      ? 'font-serif font-normal italic text-arctic'
                      : 'text-glacier'
                }`}
              >
                {w.text}
              </span>
            ))}
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 text-sm leading-relaxed text-glacier/70 md:grid-cols-3 sm:text-base">
            <p>{dict.about.paragraphs[0]}</p>
            <p>{dict.about.paragraphs[1]}</p>
            <p>{dict.about.paragraphs[2]}</p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 3 (ORIGINAL): 3D CYLINDRICAL DEPTH-ARC TIMELINE TRACK (GLACIER)
          Cards bend in 3D space (rotateY + translateZ + elevation arc) as they sweep center!
      ===================================================================== */}
      <section
        data-nav-surface="dark-ink"
        ref={pinRef}
        className="relative h-[320vh] w-full bg-glacier"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
          <LaminarStreamlines theme="glacier" />

          {/* Top Progress Header */}
          <div className="relative z-20 mx-auto mb-8 flex w-full max-w-[1540px] items-end justify-between px-6 sm:px-10">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-signal">
                CHRONOLOGY // 2021 — 2026
              </div>
              <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-graphite sm:text-4xl">
                {dict.about.title}
              </h3>
            </div>
            <div className="hidden items-center gap-3 font-mono text-xs text-graphite-muted sm:flex tabular-telemetry">
              <div className="h-1 w-28 overflow-hidden rounded-full bg-graphite/10">
                <div
                  className="h-full bg-gradient-to-r from-arctic to-signal"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span>{String(Math.round(progress * 100)).padStart(3, '0')}%</span>
            </div>
          </div>

          {/* 3D Cylindrical Carousel Track */}
          <div className="perspective-1400 relative z-10 flex items-center">
            <div
              className="flex items-center gap-8 pl-[16vw] pr-[24vw] will-change-transform sm:gap-12"
              style={{
                transform: `translate3d(${-progress * 64}%, 0, 0)`,
              }}
            >
              {CURVED_TIMELINE.map((item, idx) => {
                // Compute normalized distance from center focal point [-1 .. +1]
                const cardCenterP = idx / (CURVED_TIMELINE.length - 1);
                const rel = Math.max(-1.2, Math.min(1.2, (cardCenterP - progress) * 2.8));
                const rotY = rel * -16; // 3D cylindrical angle
                const zPop = (1 - Math.min(1, Math.abs(rel))) * 55;
                const yArc = Math.abs(rel) * 26;
                const scale = 1.04 - Math.min(1, Math.abs(rel)) * 0.08;

                const ringClass =
                  item.tone === 'signal-edge'
                    ? 'ring-1 ring-signal/50'
                    : item.tone === 'arctic-edge'
                      ? 'ring-1 ring-arctic/50'
                      : 'ring-1 ring-white/10';

                return (
                  <article
                    key={item.id}
                    className={`flex h-[390px] w-[300px] shrink-0 flex-col justify-between rounded-[28px] bg-midnight p-7 text-glacier shadow-[0_32px_70px_-24px_rgba(13,16,23,0.35)] sm:h-[440px] sm:w-[355px] ${ringClass}`}
                    style={{
                      transform: `translate3d(0, ${yArc}px, ${zPop}px) rotateY(${rotY}deg) scale(${scale})`,
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className={item.tone === 'arctic-edge' ? 'text-arctic' : 'text-signal'}>
                        {item.tag}
                      </span>
                      <span className="text-glacier/40">HT°24</span>
                    </div>

                    <div className="my-auto py-4">
                      <div
                        className={`font-display text-4xl font-extrabold tracking-tight sm:text-5xl tabular-telemetry ${
                          item.tone === 'arctic-edge' ? 'text-arctic' : 'text-signal'
                        }`}
                      >
                        {item.metric}
                      </div>
                      <h4 className="mt-3 font-display text-2xl font-bold leading-tight text-glacier">
                        {item.title[locale]}
                      </h4>
                    </div>

                    <p className="border-t border-white/10 pt-4 text-xs leading-relaxed text-glacier/70 sm:text-sm">
                      {item.caption[locale]}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
