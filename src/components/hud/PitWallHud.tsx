'use client';

import { useState } from 'react';
import { Gauge, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import {
  usePitWallStore,
  type Locale,
  type SectorId,
} from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import {
  TopographicLines,
  HTMonogram,
  HelmetLaurelCrest,
  WavyLimeLine,
} from '@/components/ui/TopographicLines';

const LOCALES: Locale[] = ['es', 'en', 'fr'];

interface MenuEntry {
  id: SectorId;
  label: Record<Locale, string>;
  cardIndex: number;
}

const MENU_ENTRIES: MenuEntry[] = [
  { id: 'hero', label: { es: 'INICIO', en: 'HOME', fr: 'ACCUEIL' }, cardIndex: 0 },
  { id: 'sim-to-real', label: { es: 'EN PISTA', en: 'ON TRACK', fr: 'EN PISTE' }, cardIndex: 1 },
  { id: 'experience', label: { es: 'DATA & ORANGE', en: 'OFF TRACK', fr: 'HORS PISTE' }, cardIndex: 2 },
  { id: 'telemetry', label: { es: 'TELEMETRÍA', en: 'TELEMETRY', fr: 'TÉLÉMÉTRIE' }, cardIndex: 3 },
];

const CTA_LABEL: Record<Locale, string> = {
  es: 'TELEMETRÍA',
  en: 'TELEMETRY',
  fr: 'TÉLÉMÉTRIE',
};

const ENQUIRIES_LABEL: Record<Locale, string> = {
  es: 'CONTACTO DIRECTO & PROPUESTAS',
  en: 'BUSINESS & ENGINEERING ENQUIRIES',
  fr: 'CONTACT & OPPORTUNITÉS',
};

export function PitWallHud() {
  const locale = usePitWallStore((s) => s.locale);
  const setLocale = usePitWallStore((s) => s.setLocale);
  const navTheme = usePitWallStore((s) => s.navTheme);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);

  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number>(0);

  const isLightText = menuOpen || navTheme === 'light-cream';

  const handleNav = (sector: SectorId) => {
    if (audioEnabled) playTactileClick(940);
    setMenuOpen(false);
    scrollToSector(sector);
  };

  return (
    <>
      {/* =====================================================================
          TOP FIXED BAR — EXACT LANDONORRIS.COM ARCHITECTURE
          Left: Stacked Serif/Sans Wordmark | Center: Slanted HT | Right: Lime CTA + Square [=]
      ===================================================================== */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[120] px-5 py-4 sm:px-9 sm:py-5">
        <div className="mx-auto flex max-w-[1720px] items-center justify-between">
          {/* Left Stacked Wordmark: HUGO (Classical Serif) / THIBAULT (Heavy Sans) */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className={`pointer-events-auto flex flex-col items-start text-left leading-none transition-colors duration-300 ${
              isLightText ? 'text-cream' : 'text-ink'
            }`}
            data-cursor="interactive"
          >
            <span className="font-serif text-[21px] font-medium tracking-[-0.03em] sm:text-[25px]">
              HUGO
            </span>
            <span className="-mt-1.5 font-display text-[22px] font-black uppercase tracking-[-0.04em] sm:text-[26px]">
              THIBAULT
            </span>
          </button>

          {/* Center Slanted HT Monogram */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className={`pointer-events-auto hidden transition-colors duration-300 md:block ${
              isLightText ? 'text-cream' : 'text-ink'
            }`}
            aria-label="Hugo Thibault Top"
            data-cursor="interactive"
          >
            <HTMonogram className="h-8 w-8" />
          </button>

          {/* Right Controls: Subtle ES/EN/FR + Neon-Lime CTA Pill + Square Bordered Hamburger */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            {/* Compact ES | EN | FR Switcher */}
            <div
              className={`hidden items-center rounded-[10px] border px-1 py-1 font-mono text-[10px] font-semibold transition-colors sm:flex ${
                isLightText
                  ? 'border-cream/20 bg-olive/60 text-cream backdrop-blur-md'
                  : 'border-ink/15 bg-cream/75 text-ink backdrop-blur-md'
              }`}
            >
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    if (audioEnabled) playTactileClick(1100);
                    setLocale(loc);
                  }}
                  className={`rounded-[6px] px-2 py-1 uppercase transition-colors ${
                    locale === loc
                      ? 'bg-lime text-ink font-bold'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                  data-cursor="interactive"
                >
                  {loc}
                </button>
              ))}
            </div>

            {/* Neon-Lime Rounded-Rect Button (Exact match to Lando's STORE button) */}
            <button
              type="button"
              onClick={() => handleNav('telemetry')}
              className="lando-btn inline-flex h-[44px] items-center gap-2 rounded-[10px] bg-lime px-4 font-display text-xs font-extrabold uppercase tracking-[0.04em] text-ink hover:bg-lime-hover"
              data-cursor="interactive"
            >
              <Gauge className="h-3.5 w-3.5 shrink-0" />
              <span className="h-[1.2em] overflow-hidden leading-[1.2]">
                <span className="lando-btn-label">{CTA_LABEL[locale]}</span>
              </span>
            </button>

            {/* Square Rounded-Corner Hamburger Button (Turns Solid #D2FF00 Lime with X when open!) */}
            <button
              type="button"
              onClick={() => {
                if (audioEnabled) playTactileClick(980);
                setMenuOpen((v) => !v);
              }}
              aria-expanded={menuOpen}
              aria-label="Toggle Navigation Menu"
              className={`flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border transition-all duration-300 ${
                menuOpen
                  ? 'border-lime bg-lime text-ink'
                  : isLightText
                    ? 'border-cream/25 bg-cream text-ink hover:border-lime'
                    : 'border-ink/35 bg-cream/85 text-ink hover:border-ink'
              }`}
              data-cursor="interactive"
            >
              {menuOpen ? (
                <X className="h-4 w-4 stroke-[2.4]" />
              ) : (
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
                  <path
                    d="M 5 8 H 16 M 4 12.5 H 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          FULL-SCREEN ELLIPTICAL #272922 DEEP-OLIVE MENU OVERLAY
          Left: 2x2 Olive-Duotone Visual Grid (lights up on link hover)
          Right: Giant Stacked Links with #D2FF00 Wavy Strike Line + Laurel Crest
      ===================================================================== */}
      <div
        className={`fixed inset-0 z-[110] overflow-y-auto bg-olive px-6 pb-8 pt-24 text-cream transition-[clip-path] duration-700 ease-lando sm:px-12 ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          clipPath: menuOpen
            ? 'ellipse(150% 130% at 50% 12%)'
            : 'ellipse(0% 0% at 94% 4%)',
        }}
        aria-hidden={!menuOpen}
      >
        <TopographicLines theme="olive" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-[1560px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left 2x2 Visual Showcase Grid (Desaturated Olive -> Full Vibrant Lime/Color on Hover!) */}
          <div className="hidden grid-cols-2 gap-4 lg:col-span-6 lg:grid">
            {[
              {
                tag: 'HELMET TWIN // 3D',
                title: 'TOPOGRAPHIC LIVERY',
                metric: '60 HZ WEBGL',
                accent: '#D2FF00',
              },
              {
                tag: '24H DAYTONA // P1',
                title: 'ENDURANCE WINNER',
                metric: 'DOUBLE NIGHT STINT',
                accent: '#D2FF00',
              },
              {
                tag: 'ORANGE ESPAÑA // CX',
                title: 'EXECUTIVE COCKPIT',
                metric: 'SQL · PYTHON · DAX',
                accent: '#A6BD37',
              },
              {
                tag: 'JARAMA & SILVERSTONE',
                title: 'SIM-TO-REAL F4/GT3',
                metric: '-0.08S BRAKE DELTA',
                accent: '#D2FF00',
              },
            ].map((card, idx) => {
              const active = hoveredCard === idx;
              return (
                <div
                  key={card.title}
                  className={`relative flex aspect-square flex-col justify-between overflow-hidden p-6 transition-all duration-500 ${
                    active
                      ? 'bg-olive-deep ring-2 ring-lime scale-[1.02]'
                      : 'bg-olive-tint/45 opacity-55 grayscale'
                  }`}
                >
                  <TopographicLines theme="olive" />
                  <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-widest">
                    <span className={active ? 'text-lime' : 'text-cream/60'}>
                      {card.tag}
                    </span>
                    <span>0{idx + 1}</span>
                  </div>

                  {/* Stylized Graphic Emblem per Square */}
                  <div className="relative z-10 my-auto flex items-center justify-center">
                    <div
                      className={`flex h-24 w-24 items-center justify-center rounded-full border-2 transition-transform duration-500 ${
                        active
                          ? 'border-lime bg-lime/15 scale-110'
                          : 'border-cream/20 bg-transparent'
                      }`}
                    >
                      <span
                        className="font-display text-2xl font-black tracking-tighter"
                        style={{ color: active ? card.accent : '#F6F7F1' }}
                      >
                        HT0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="font-display text-lg font-extrabold uppercase text-cream">
                      {card.title}
                    </div>
                    <div className="font-mono text-[10px] tracking-wider text-lime">
                      {card.metric}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Giant Centered Uppercase Menu Stack + Wavy Lime Strike */}
          <div className="flex flex-col items-center justify-between text-center lg:col-span-6">
            {/* Mobile Locale Selector inside Menu */}
            <div className="mb-6 flex gap-2 sm:hidden">
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  className={`rounded-md px-3 py-1 font-mono text-xs uppercase ${
                    locale === loc ? 'bg-lime text-ink font-bold' : 'bg-olive-tint text-cream'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <nav className="flex flex-col items-center gap-1">
              {MENU_ENTRIES.map((item) => {
                const isHovered = hoveredCard === item.cardIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredCard(item.cardIndex)}
                    onClick={() => handleNav(item.id)}
                    className="group relative px-4 py-1 font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-cream transition-colors hover:text-lime sm:text-7xl"
                    data-cursor="interactive"
                  >
                    <span>{item.label[locale]}</span>
                    {isHovered && (
                      <span className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
                        <WavyLimeLine className="h-5 w-full" />
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Helmet & Laurel Badge */}
            <div className="mt-10 flex flex-col items-center text-cream/75">
              <HelmetLaurelCrest className="h-10 w-auto" />
              <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                ORANGE CX · 24H DAYTONA WINNER
              </span>
            </div>

            {/* Bottom Enquiries & Social Links */}
            <div className="mt-10 flex flex-col items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.14em]">
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="text-cream underline decoration-lime decoration-2 underline-offset-4 hover:text-lime"
              >
                {ENQUIRIES_LABEL[locale]}
              </button>
              <div className="flex items-center gap-6 text-[11px] text-cream/70">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lime"
                >
                  GITHUB
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lime"
                >
                  LINKEDIN
                </a>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-lime">
                  EMAIL
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
