'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDown } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { usePitWallStore } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import {
  LaminarStreamlines,
  TelemetryApexTrace,
} from '@/components/ui/AeroVisuals';

const HeroAeroSculptureWebGL = dynamic(
  () => import('./HeroAeroSculptureWebGL').then((m) => m.HeroAeroSculptureWebGL),
  { ssr: false }
);

/**
 * STAGE 1 (ORIGINAL HUGO THIBAULT):
 * 235vh Sticky Stage with:
 * - Glacier Alabaster (#F4F5F7) Hero framing the 3D FLIR Thermal Aero Sculpture
 * - Radial Expanding Aperture Iris morphing seamlessly into Daytona Midnight (#0D1017)
 * - Scroll-scrubbed Signal Orange & Arctic Ice Telemetry Apex Waveform + dual speed streams!
 */
export function HeroStickyStage() {
  const locale = usePitWallStore((s) => s.locale);
  const setNavTheme = usePitWallStore((s) => s.setNavTheme);
  const dict = getDictionary(locale);

  const stageRef = useRef<HTMLDivElement>(null);
  const [morph, setMorph] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = stageRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const max = Math.max(1, el.offsetHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, -rect.top / max));
        setMorph(p);

        if (rect.top <= 80 && rect.bottom >= 80) {
          setNavTheme(p > 0.36 ? 'light-cream' : 'dark-ink');
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [setNavTheme]);

  // Radial aperture expands from 0% -> 145% radius to transform Glacier into Daytona Midnight!
  const irisRadius = Math.max(0, Math.min(150, ((morph - 0.14) / 0.48) * 150));
  const heroFade = Math.max(0, 1 - morph * 2.6);
  const midnightReveal = Math.max(0, Math.min(1, (morph - 0.42) / 0.32));
  const traceProgress = Math.max(0, Math.min(1, (morph - 0.45) / 0.48));

  const lensHint =
    locale === 'es'
      ? 'MUEVE EL CURSOR — LENTE TÉRMICA FLIR 3D'
      : locale === 'fr'
        ? 'DÉPLACEZ LE CURSEUR — LENTILLE THERMIQUE 3D'
        : 'MOVE CURSOR — LIVE 3D FLIR THERMAL LENS';

  return (
    <section id="hero" ref={stageRef} className="relative h-[235vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-glacier">
        {/* Layer 0A: Glacier Alabaster Laminar Wind-Tunnel Base */}
        <LaminarStreamlines theme="glacier" />

        {/* Layer 0B: Expanding Circular Radial Aperture -> Daytona Midnight (#0D1017) */}
        <div
          className="pointer-events-none absolute inset-0 z-[4] bg-midnight"
          style={{
            clipPath: `circle(${irisRadius}% at 50% 50%)`,
          }}
          aria-hidden="true"
        >
          <LaminarStreamlines theme="midnight" />
        </div>

        {/* Layer 1: Monumental Swiss Background Typography (Glacier Phase) */}
        <div
          className="pointer-events-none absolute inset-0 z-[6] flex flex-col items-center justify-center select-none px-4 text-center"
          style={{
            opacity: heroFade,
            transform: `scale(${1 + morph * 0.12})`,
          }}
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-signal">
            {dict.hero.eyebrow}
          </span>
          <h1 className="mt-3 font-display text-[13vw] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-graphite sm:text-[10.8vw]">
            HUGO THIBAULT
          </h1>
          <div className="mt-2 font-serif text-3xl italic text-graphite-muted sm:text-5xl">
            {locale === 'es'
              ? 'Donde la telemetría impulsa la ingeniería de datos.'
              : locale === 'fr'
                ? 'Où la télémétrie propulse l’ingénierie data.'
                : 'Where motorsport telemetry powers data engineering.'}
          </div>
        </div>

        {/* Layer 2: Midnight Phase Kinetic Dual Streams (Behind 3D Sculpture!) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 z-[7] -translate-y-1/2 select-none"
          style={{ opacity: midnightReveal }}
          aria-hidden="true"
        >
          <div className="flex w-max animate-stream-left items-center gap-12 whitespace-nowrap">
            {[0, 1].map((k) => (
              <span
                key={k}
                className="font-serif text-6xl italic text-arctic/80 sm:text-8xl"
              >
                24h Daytona Winner — Formula 4 Jarama — Silverstone GT3 —{' '}
              </span>
            ))}
          </div>
          <div className="-mt-1 flex w-max animate-stream-right items-center gap-12 whitespace-nowrap">
            {[0, 1].map((k) => (
              <span
                key={k}
                className="font-display text-6xl font-extrabold uppercase tracking-tight text-glacier/90 sm:text-8xl"
              >
                ORANGE CX ANALYTICS · PYTHON FASTF1 · 60 HZ TELEMETRY ·{' '}
              </span>
            ))}
          </div>
        </div>

        {/* Layer 3: Persistent Central 3D WebGL Thermal Aero Sculpture */}
        <div className="absolute inset-0 z-[15] flex items-center justify-center">
          <div className="h-full w-full">
            <HeroAeroSculptureWebGL morph={morph} />
          </div>
        </div>

        {/* Layer 4: Scroll-Scrubbed Telemetry Apex Waveform Over Midnight Stage */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[16%] z-[22] flex flex-col items-center px-6"
          style={{ opacity: midnightReveal }}
        >
          <TelemetryApexTrace progress={traceProgress} />
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-signal">
            60.0 HZ REAL-TIME CORRELATION // SIM ↔ TRACK ↔ ENTERPRISE
          </div>
        </div>

        {/* Bottom Architectural Telemetry Strip (Glacier Phase Only) */}
        <div
          className="absolute inset-x-0 bottom-6 z-[25] px-5 sm:bottom-9 sm:px-10"
          style={{
            opacity: heroFade,
            pointerEvents: heroFade < 0.2 ? 'none' : 'auto',
          }}
        >
          <div className="mx-auto flex max-w-[1640px] flex-wrap items-end justify-between gap-4 border-t border-graphite/12 pt-4">
            <div className="flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-graphite/75">
              <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_10px_#FF4D00]" />
              <span>{lensHint}</span>
            </div>

            <div className="hidden items-center gap-8 font-mono text-[11px] font-semibold text-graphite md:flex tabular-telemetry">
              <span>24H DAYTONA <strong className="text-signal">P1</strong></span>
              <span>F1 ESPORTS <strong className="text-signal">TOP 10</strong></span>
              <span>ORANGE <strong className="text-arctic-deep">CX ANALYTICS</strong></span>
            </div>

            <button
              type="button"
              onClick={() => scrollToSector('about')}
              className="group inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-glacier transition-colors hover:bg-signal"
              data-cursor="interactive"
            >
              <span>SCROLL</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
