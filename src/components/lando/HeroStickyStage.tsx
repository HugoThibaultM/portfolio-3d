'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { getDictionary } from '@/i18n';
import { usePitWallStore } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import {
  TopographicLines,
  GiantBrushSignature,
  HTMonogram,
  HelmetLaurelCrest,
} from '@/components/ui/TopographicLines';

const HeroHelmetSliceWebGL = dynamic(
  () => import('./HeroHelmetSliceWebGL').then((m) => m.HeroHelmetSliceWebGL),
  { ssr: false }
);

/**
 * STAGE 1: Exact landonorris.com `.sticky-track.home-hero` (230vh Sticky Morph):
 * - At progress = 0.0: Cream #F6F7F1 theme, bottom-left chamfered notched track card,
 *   central full-bleed 3D Wireframe-to-Glossy Helmet Fluid Cursor Slice!
 * - Scrolling 0.0 -> 1.0: Cross-fades background to #272922 Deep Olive, docks the 3D WebGL
 *   stage into a crisp central 3D frame, launches dual counter-scrolling Playfair/Archivo
 *   marquees behind it, and scrubs a giant diagonal #D2FF00 brush signature in front!
 */
export function HeroStickyStage() {
  const locale = usePitWallStore((s) => s.locale);
  const setNavTheme = usePitWallStore((s) => s.setNavTheme);
  const dict = getDictionary(locale);

  const trackRef = useRef<HTMLDivElement>(null);
  const [morph, setMorph] = useState(0); // 0 = Hero Cream, 1 = Docked Olive Marquee

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = -rect.top / scrollable;
        const clamped = Math.max(0, Math.min(1, raw));
        setMorph(clamped);

        if (rect.top <= 80 && rect.bottom >= 80) {
          setNavTheme(clamped > 0.34 ? 'light-cream' : 'dark-ink');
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

  // Smoothly interpolate stage values
  const oliveOpacity = Math.max(0, Math.min(1, (morph - 0.18) / 0.42));
  const dockProgress = Math.max(0, Math.min(1, (morph - 0.12) / 0.55));
  const marqueeOpacity = Math.max(0, Math.min(1, (morph - 0.36) / 0.32));
  const signatureDraw = Math.max(0, Math.min(1, (morph - 0.42) / 0.46));

  // Scale & clip the 3D WebGL stage from full-bleed Hero (scale 1) down into the centered Marquee card!
  const cardScaleX = 1 - dockProgress * 0.58;
  const cardScaleY = 1 - dockProgress * 0.54;
  const cardRadius = dockProgress * 8;

  const messageLabel =
    locale === 'es'
      ? 'MENSAJE DE HUGO'
      : locale === 'fr'
        ? 'MESSAGE DE HUGO'
        : 'MESSAGE FROM HUGO';

  const nextTrackLabel =
    locale === 'es'
      ? 'SESIÓN DESTACADA'
      : locale === 'fr'
        ? 'SESSION CLÉ'
        : 'FEATURED TEST';

  return (
    <section
      id="hero"
      ref={trackRef}
      className="relative h-[235vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-cream">
        {/* Layer 0A: Cream Topographic Base + Drifting Organic Blobs */}
        <TopographicLines theme="cream" withBlobs />

        {/* Layer 0B: Cross-Fading Deep Olive-Charcoal Stage (#272922) */}
        <div
          className="pointer-events-none absolute inset-0 bg-olive transition-opacity duration-75"
          style={{ opacity: oliveOpacity }}
          aria-hidden="true"
        >
          <TopographicLines theme="olive" />
        </div>

        {/* Layer 1: Dual Counter-Scrolling Marquees Behind the Docked 3D Stage */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 z-[8] -translate-y-1/2 select-none"
          style={{
            opacity: marqueeOpacity,
            transform: `translate3d(0, calc(-50% + ${(1 - marqueeOpacity) * 32}px), 0)`,
          }}
          aria-hidden="true"
        >
          {/* Top Row: Olive-Lime Classical Serif */}
          <div className="flex w-max animate-marquee-left items-center gap-12 whitespace-nowrap">
            {[0, 1].map((k) => (
              <span
                key={k}
                className="font-serif text-6xl font-normal uppercase tracking-[-0.03em] text-olive-lime sm:text-8xl lg:text-[6.8rem]"
              >
                WHERE TELEMETRY MEETS CODE · 24H DAYTONA WINNER ·{' '}
              </span>
            ))}
          </div>

          {/* Bottom Row: Cream Heavy Display Sans */}
          <div className="-mt-2 flex w-max animate-marquee-right items-center gap-12 whitespace-nowrap">
            {[0, 1].map((k) => (
              <span
                key={k}
                className="font-display text-6xl font-extrabold uppercase tracking-[-0.03em] text-cream sm:text-8xl lg:text-[6.8rem]"
              >
                FOREVER CHASING THOUSANDTHS · ORANGE CX ANALYTICS ·{' '}
              </span>
            ))}
          </div>
        </div>

        {/* Top Message Header (Reveals above docked card in Marquee phase) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] z-[25] flex flex-col items-center gap-2 text-center"
          style={{
            opacity: marqueeOpacity,
            transform: `translate3d(0, ${(1 - marqueeOpacity) * 18}px, 0)`,
          }}
        >
          <div className="text-lime">
            <HTMonogram className="h-7 w-7" />
          </div>
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-cream">
            {messageLabel}
          </span>
        </div>

        {/* Layer 2: Central 3D WebGL Helmet Fluid-Slice Stage (Docks smoothly into center frame!) */}
        <div className=" absolute inset-0 z-[15] flex items-center justify-center">
          <div
            className="relative h-full w-full overflow-hidden transition-shadow duration-300 will-change-transform"
            style={{
              transform: `scale3d(${cardScaleX}, ${cardScaleY}, 1)`,
              borderRadius: `${cardRadius}px`,
              backgroundColor:
                dockProgress > 0.2
                  ? `rgba(52, 55, 46, ${Math.min(0.85, dockProgress)})`
                  : 'transparent',
            }}
          >
            <HeroHelmetSliceWebGL dockProgress={dockProgress} />
          </div>
        </div>

        {/* Layer 3: Giant Diagonal #D2FF00 Brush Signature Scrubbed Across the Docked Card! */}
        <div
          className="pointer-events-none absolute inset-0 z-[28] flex items-center justify-center"
          style={{ opacity: signatureDraw > 0.01 ? 1 : 0 }}
        >
          <GiantBrushSignature progress={signatureDraw} />
        </div>

        {/* Bottom-Left Chamfered Notched Telemetry Card (Exact match to Lando's NEXT RACE Yas Marina card!) */}
        <div
          className="absolute bottom-6 left-5 z-[30] w-[142px] sm:bottom-9 sm:left-9"
          style={{
            opacity: 1 - dockProgress * 1.4,
            transform: `translate3d(0, ${dockProgress * 24}px, 0)`,
            pointerEvents: dockProgress > 0.5 ? 'none' : 'auto',
          }}
        >
          <div className="mb-1.5 font-display text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink">
            {nextTrackLabel}
          </div>

          {/* Notched 1px SVG Frame with angled top-right shoulder */}
          <div className="relative px-3 py-4">
            <svg
              viewBox="0 0 142 224"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <path
                d="M 1 18 H 48 L 62 4 H 135 Q 141 4 141 10 V 217 Q 141 223 135 223 H 7 Q 1 223 1 217 Z"
                stroke={oliveOpacity > 0.5 ? 'rgba(246,247,241,0.3)' : 'rgba(24,25,21,0.38)'}
                strokeWidth="1.1"
              />
            </svg>

            <button
              type="button"
              onClick={() => scrollToSector('sim-to-real')}
              className="group flex w-full flex-col items-center border-b border-ink/15 pb-3.5 text-center"
              data-cursor="interactive"
            >
              {/* Mini Jarama F4 Circuit Vector */}
              <svg viewBox="0 0 100 54" className="h-10 w-20 text-ink transition-transform group-hover:scale-110" fill="none">
                <path
                  d="M 18 42 C 10 40, 8 28, 18 22 L 52 8 C 66 2, 82 10, 76 22 C 70 30, 56 28, 58 36 C 60 44, 82 38, 88 46 C 82 52, 54 48, 18 42 Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
              <span className="mt-2 font-display text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink">
                JARAMA F4 // -0.08S
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSector('experience')}
              className="mt-3.5 flex w-full flex-col items-center text-center text-ink"
              data-cursor="interactive"
            >
              <HelmetLaurelCrest className="h-8 w-auto" />
              <span className="mt-1.5 font-display text-[8.5px] font-extrabold uppercase leading-tight tracking-[0.08em]">
                {dict.meta.roleBadge}
              </span>
            </button>
          </div>
        </div>

        {/* Subtle Bottom-Right Interactive Cursor Slice Hint (Hero phase only) */}
        <div
          className="pointer-events-none absolute bottom-7 right-6 z-[26] hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65 sm:flex sm:right-9"
          style={{ opacity: Math.max(0, 1 - dockProgress * 2) }}
        >
          <span className="h-2 w-2 rounded-full bg-lime ring-2 ring-ink/30" />
          <span>
            {locale === 'es'
              ? 'DESLIZA EL CURSOR SOBRE EL CASCO 3D'
              : locale === 'fr'
                ? 'SURVOLEZ LE CASQUE 3D'
                : 'SLICE CURSOR ACROSS 3D HELMET'}
          </span>
        </div>
      </div>
    </section>
  );
}
