'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getDictionary } from '@/i18n';
import { usePitWallStore, type Locale } from '@/store/usePitWallStore';
import {
  TopographicLines,
  HelmetLaurelCrest,
  GiantBrushSignature,
} from '@/components/ui/TopographicLines';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_LINES: Record<
  Locale,
  { eyebrow: string; lines: { pre: string; serif?: string; post?: string }[] }
> = {
  es: {
    eyebrow: 'ORANGE CX ANALYTICS · 24H DAYTONA WINNER',
    lines: [
      { pre: 'EXPRIMIENDO MILÉSIMAS,' },
      { pre: 'AUTOMATIZANDO PIPELINES,' },
      { pre: 'LLEVANDO LA TELEMETRÍA A CADA' },
      { pre: '', serif: 'DECISIÓN', post: ' EN PISTA Y EN' },
      { pre: 'INGENIERÍA DE DATOS.' },
    ],
  },
  en: {
    eyebrow: 'ORANGE CX ANALYTICS · 24H DAYTONA WINNER',
    lines: [
      { pre: 'EXTRACTING THOUSANDTHS,' },
      { pre: 'ENGINEERING PIPELINES,' },
      { pre: 'BRINGING PIT-WALL RIGOUR TO' },
      { pre: 'EVERY ', serif: 'DECISION', post: ' ON AND' },
      { pre: 'OFF THE TRACK.' },
    ],
  },
  fr: {
    eyebrow: 'ORANGE CX ANALYTICS · VAINQUEUR 24H DAYTONA',
    lines: [
      { pre: 'GAGNER DES MILLIÈMES,' },
      { pre: 'BÂTIR DES PIPELINES FIABLES,' },
      { pre: 'TRANSFORMER LA TÉLÉMÉTRIE EN' },
      { pre: '', serif: 'DÉCISION', post: ' EN PISTE COMME' },
      { pre: 'EN INGÉNIERIE DATA.' },
    ],
  },
};

interface GallerySlide {
  code: string;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  metric: string;
  aspect: string;
  yOffsetClass: string;
  parallaxFactor: number;
  palette: 'olive' | 'jet' | 'lime-dark' | 'slate-warm';
}

const HORIZONTAL_SLIDES: GallerySlide[] = [
  {
    code: '01 // ENDURANCE',
    title: {
      es: '24 Horas de Daytona',
      en: '24 Hours of Daytona',
      fr: '24 Heures de Daytona',
    },
    caption: {
      es: 'Doble stint nocturno sin errores · Estrategia de consumo al milímetro',
      en: 'Incident-free double night stint · Precision lift-and-coast strategy',
      fr: 'Double relais nocturne sans faute · Stratégie carburant au millimètre',
    },
    metric: 'P1 WINNER',
    aspect: 'w-[300px] h-[390px] sm:w-[360px] sm:h-[460px]',
    yOffsetClass: 'translate-y-4',
    parallaxFactor: 28,
    palette: 'olive',
  },
  {
    code: '02 // MONOPLAZA REAL',
    title: {
      es: 'Fórmula 4 · Circuito del Jarama',
      en: 'Formula 4 · Circuito del Jarama',
      fr: 'Formule 4 · Circuit du Jarama',
    },
    caption: {
      es: 'Correlación empírica célula de carga vs bomba hidráulica doble pistón',
      en: 'Empirical load-cell vs dual-piston hydraulic master cylinder validation',
      fr: 'Corrélation capteur load-cell vs maître-cylindre hydraulique F4',
    },
    metric: '-0.08S T1',
    aspect: 'w-[280px] h-[330px] sm:w-[330px] sm:h-[380px]',
    yOffsetClass: '-translate-y-10',
    parallaxFactor: -22,
    palette: 'jet',
  },
  {
    code: '03 // ENTERPRISE BI',
    title: {
      es: 'Orange España · CX Cockpit',
      en: 'Orange Spain · CX Cockpit',
      fr: 'Orange Espagne · Cockpit CX',
    },
    caption: {
      es: 'Millones de interacciones transformadas en KPIs ejecutivos en vivo',
      en: 'Millions of customer events transformed into live executive KPIs',
      fr: 'Des millions d’interactions converties en KPIs exécutifs temps réel',
    },
    metric: 'SQL · DAX',
    aspect: 'w-[320px] h-[410px] sm:w-[390px] sm:h-[480px]',
    yOffsetClass: 'translate-y-8',
    parallaxFactor: 36,
    palette: 'lime-dark',
  },
  {
    code: '04 // HIGH DOWNFORCE',
    title: {
      es: 'GT3 Session · Silverstone GP',
      en: 'GT3 Session · Silverstone GP',
      fr: 'Session GT3 · Silverstone GP',
    },
    caption: {
      es: 'Estabilidad aerodinámica a >220 km/h en Copse, Maggotts y Becketts',
      en: 'Aero balance above 220 km/h through Copse, Maggotts & Becketts',
      fr: 'Stabilité aérodynamique à >220 km/h dans Copse et Maggotts',
    },
    metric: '> 2.2 G',
    aspect: 'w-[290px] h-[360px] sm:w-[340px] sm:h-[420px]',
    yOffsetClass: '-translate-y-6',
    parallaxFactor: -18,
    palette: 'slate-warm',
  },
  {
    code: '05 // ARCTIC LAB',
    title: {
      es: 'McLaren Ice · Ivalo Laponia',
      en: 'McLaren Ice · Ivalo Lapland',
      fr: 'McLaren Ice · Ivalo Laponie',
    },
    caption: {
      es: 'Control de guiñada (yaw rate) sobre hielo puro con neumáticos de clavos',
      en: 'Sub-zero yaw-rate mastery on pure ice with competition studs',
      fr: 'Maîtrise de l’angle de dérive sur glace pure par -22 °C',
    },
    metric: '-22 °C · μ<0.15',
    aspect: 'w-[310px] h-[400px] sm:w-[370px] sm:h-[460px]',
    yOffsetClass: 'translate-y-6',
    parallaxFactor: 30,
    palette: 'olive',
  },
  {
    code: '06 // PIT-WALL OPS',
    title: {
      es: 'GP de Mónaco & 24h Dubái',
      en: 'Monaco F1 GP & Dubai 24h',
      fr: 'GP de Monaco & 24h Dubaï',
    },
    caption: {
      es: 'Arquitectura de decisión en garaje y recálculo bajo Code 60 / Safety Car',
      en: 'Live garage telemetry mesh & Safety Car strategic window recomputation',
      fr: 'Maillage télémétrique live et stratégie sous Safety Car / Code 60',
    },
    metric: 'FIA PADDOCK',
    aspect: 'w-[280px] h-[350px] sm:w-[330px] sm:h-[400px]',
    yOffsetClass: '-translate-y-8',
    parallaxFactor: -24,
    palette: 'jet',
  },
  {
    code: '07 // PYTHON ENGINE',
    title: {
      es: 'FastF1 & MoTeC .ibt Pipeline',
      en: 'FastF1 & MoTeC .ibt Pipeline',
      fr: 'Pipeline FastF1 & MoTeC .ibt',
    },
    caption: {
      es: 'Ingesta binaria a 60 Hz, mapas térmicos y exportación nativa MoTeC i2',
      en: '60 Hz binary ingestion, tire heatmaps & native MoTeC i2 Pro export',
      fr: 'Ingestion binaire 60 Hz, cartes thermiques et export MoTeC i2 Pro',
    },
    metric: '60 HZ SYNC',
    aspect: 'w-[310px] h-[390px] sm:w-[370px] sm:h-[450px]',
    yOffsetClass: 'translate-y-3',
    parallaxFactor: 22,
    palette: 'lime-dark',
  },
];

export function ImpactAndHorizontalGallery() {
  const locale = usePitWallStore((s) => s.locale);
  const scrollVelocityKmh = usePitWallStore((s) => s.scrollVelocityKmh);
  const dict = getDictionary(locale);
  const manifesto = MANIFESTO_LINES[locale];

  const manifestoRef = useRef<HTMLDivElement>(null);
  const horizontalPinRef = useRef<HTMLDivElement>(null);
  const [hProgress, setHProgress] = useState(0);

  // Stage 2: GSAP Block-Highlight Horizontal Bar Wipe (exact `.high-line-reveal` mechanic!)
  useEffect(() => {
    const el = manifestoRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray<HTMLElement>('.lando-wipe-bar');
      bars.forEach((bar, i) => {
        gsap.fromTo(
          bar,
          { scaleX: 1 },
          {
            scaleX: 0,
            ease: 'power3.inOut',
            duration: 0.85,
            delay: i * 0.06,
            scrollTrigger: {
              trigger: bar,
              start: 'top 86%',
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [locale]);

  // Stage 3: Pinned Horizontal 3D Camera Track Scrubbing
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const pin = horizontalPinRef.current;
        if (!pin) return;
        const rect = pin.getBoundingClientRect();
        const max = Math.max(1, pin.offsetHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, -rect.top / max));
        setHProgress(p);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Subtle 3D inertia yaw on cards proportional to scroll velocity
  const dynamicTiltY = Math.max(-7, Math.min(7, (scrollVelocityKmh / 300) * -6.5));

  return (
    <>
      {/* =====================================================================
          STAGE 2: DEEP-OLIVE IMPACT MANIFESTO WITH BLOCK-SWIPE REVEALS
      ===================================================================== */}
      <section
        id="about"
        data-nav-surface="light-cream"
        ref={manifestoRef}
        className="relative overflow-hidden bg-olive px-4 py-28 text-cream sm:px-10 sm:py-40"
      >
        <TopographicLines theme="olive" />

        <div className="relative z-10 mx-auto flex max-w-[1460px] flex-col items-center text-center">
          <div className="text-olive-lime">
            <HelmetLaurelCrest className="h-11 w-auto" />
          </div>
          <div className="mt-3 font-display text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream/80">
            {manifesto.eyebrow}
          </div>

          {/* Giant Tight-Leading Manifesto with Olive-Lime Classical Serif Accent */}
          <h2 className="mt-10 flex flex-col items-center font-display text-4xl font-extrabold uppercase leading-[0.91] tracking-[-0.03em] text-cream sm:text-6xl lg:text-[5.4rem]">
            {manifesto.lines.map((ln, idx) => (
              <span key={idx} className="relative inline-block overflow-hidden px-2 py-0.5">
                <span>
                  {ln.pre}
                  {ln.serif && (
                    <strong className="font-serif font-normal tracking-[-0.04em] text-olive-lime">
                      {ln.serif}
                    </strong>
                  )}
                  {ln.post}
                </span>
                {/* Solid olive-lime wipe bar that sweeps right-to-zero on scroll */}
                <span
                  className="lando-wipe-bar pointer-events-none absolute inset-0 origin-right bg-olive-lime"
                  aria-hidden="true"
                />
              </span>
            ))}
          </h2>

          {/* Concise Editorial Bio Columns Below Manifesto */}
          <div className="mt-16 grid max-w-4xl grid-cols-1 gap-8 text-left text-sm leading-relaxed text-cream/75 md:grid-cols-2 sm:text-base">
            <p>{dict.about.paragraphs[0]}</p>
            <p>{dict.about.paragraphs[2]}</p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 3: PINNED 310VH HORIZONTAL 3D PARALLAX TRACK (CREAM STAGE)
          Vertical scroll translates the staggered gallery horizontally in 3D!
      ===================================================================== */}
      <section
        data-nav-surface="dark-ink"
        ref={horizontalPinRef}
        className="relative h-[310vh] w-full bg-cream"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
          <TopographicLines theme="cream" withBlobs />

          {/* Top Floating Progress Indicator */}
          <div className="relative z-20 mx-auto mb-4 flex w-full max-w-[1560px] items-center justify-between px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60 sm:px-10">
            <span>{dict.about.chapter}</span>
            <span className="tabular-telemetry">
              TRACK // {String(Math.round(hProgress * 100)).padStart(3, '0')}%
            </span>
          </div>

          {/* 3D Perspective Horizontal Track */}
          <div className="perspective-stage relative z-10 flex items-center">
            <div
              className="flex items-center gap-12 pl-[8vw] pr-[24vw] will-change-transform sm:gap-20"
              style={{
                transform: `translate3d(${-hProgress * 66}%, 0, 0)`,
              }}
            >
              {/* Intro Editorial Note Card */}
              <div className="w-[270px] shrink-0 sm:w-[340px]">
                <div className="h-1.5 w-10 bg-lime ring-1 ring-ink/15" />
                <h3 className="mt-5 font-serif text-3xl leading-tight text-ink sm:text-5xl">
                  {dict.about.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {dict.about.calloutBody}
                </p>
                <div className="mt-6 w-28">
                  <GiantBrushSignature progress={1} className="h-12 w-28" />
                </div>
              </div>

              {/* 7 Staggered Multi-Speed 3D Parallax Frames */}
              {HORIZONTAL_SLIDES.map((slide, idx) => {
                const parallaxX = (hProgress - 0.5) * slide.parallaxFactor * 2.4;
                const bgClass =
                  slide.palette === 'olive'
                    ? 'bg-olive text-cream'
                    : slide.palette === 'jet'
                      ? 'bg-jet text-cream'
                      : slide.palette === 'lime-dark'
                        ? 'bg-olive-deep text-cream'
                        : 'bg-olive-tint text-cream';

                return (
                  <article
                    key={slide.code}
                    className={`shrink-0 ${slide.yOffsetClass} transition-transform duration-300`}
                    style={{
                      transform: `translate3d(${parallaxX}px, 0, 0) rotateY(${dynamicTiltY}deg)`,
                    }}
                  >
                    {/* Iconic Lando Small Neon-Lime Dash Bar Above Frame */}
                    <div className="mb-2.5 h-[6px] w-9 bg-lime" />

                    {/* Frame Body (Ready for Hugo's track/office photos in final pass!) */}
                    <div
                      className={`group relative flex ${slide.aspect} flex-col justify-between overflow-hidden p-7 shadow-[0_28px_60px_-20px_rgba(24,25,21,0.28)] ${bgClass}`}
                    >
                      <TopographicLines theme="olive" />

                      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                        <span className="text-lime">{slide.code}</span>
                        <span className="opacity-60">0{idx + 1}/07</span>
                      </div>

                      {/* Center Architectural Telemetry Vector Art */}
                      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-4 text-center">
                        <div className="font-display text-4xl font-black uppercase tracking-tighter text-lime sm:text-5xl tabular-telemetry transition-transform duration-500 group-hover:scale-110">
                          {slide.metric}
                        </div>
                      </div>

                      <div className="relative z-10 border-t border-cream/15 pt-4">
                        <h4 className="font-display text-xl font-extrabold uppercase leading-tight sm:text-2xl">
                          {slide.title[locale]}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-cream/75">
                          {slide.caption[locale]}
                        </p>
                      </div>
                    </div>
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
