'use client';

import { useState } from 'react';
import { ArrowUpRight, X, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import {
  usePitWallStore,
  type Locale,
  type SectorId,
} from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { HT24Mark, LaminarStreamlines } from '@/components/ui/AeroVisuals';

const LOCALES: Locale[] = ['es', 'en', 'fr'];

const NAV_CHAPTERS: { id: SectorId; code: string; label: Record<Locale, string>; sub: Record<Locale, string> }[] = [
  {
    id: 'hero',
    code: '01',
    label: { es: 'Inicio', en: 'Overview', fr: 'Accueil' },
    sub: { es: 'Escultura 3D & Lente Térmica', en: '3D Sculpture & Thermal Lens', fr: 'Sculpture 3D & Lentille Thermique' },
  },
  {
    id: 'about',
    code: '02',
    label: { es: 'Trayectoria', en: 'Story', fr: 'Parcours' },
    sub: { es: 'Del Simulador al Dato Real', en: 'From Simulator to Live Data', fr: 'Du Simulateur à la Donnée' },
  },
  {
    id: 'sim-to-real',
    code: '03',
    label: { es: 'Circuitos 3D', en: '3D Circuits', fr: 'Circuits 3D' },
    sub: { es: 'Jarama · Silverstone · Ivalo · Mónaco', en: 'Jarama · Silverstone · Ivalo · Monaco', fr: 'Jarama · Silverstone · Ivalo · Monaco' },
  },
  {
    id: 'telemetry',
    code: '04',
    label: { es: 'Telemetría & CX', en: 'Telemetry & CX', fr: 'Télémétrie & CX' },
    sub: { es: '60 Hz MoTeC · Orange España', en: '60 Hz MoTeC · Orange Spain', fr: '60 Hz MoTeC · Orange Espagne' },
  },
  {
    id: 'achievements',
    code: '05',
    label: { es: 'Palmarés', en: 'Honours', fr: 'Palmarès' },
    sub: { es: '24h Daytona · Spa · F4 · F1 Esports', en: '24h Daytona · Spa · F4 · F1 Esports', fr: '24h Daytona · Spa · F4 · F1 Esports' },
  },
  {
    id: 'contact',
    code: '06',
    label: { es: 'Contacto', en: 'Contact', fr: 'Contact' },
    sub: { es: 'Madrid & Internacional', en: 'Madrid & International', fr: 'Madrid & International' },
  },
];

export function PitWallHud() {
  const locale = usePitWallStore((s) => s.locale);
  const setLocale = usePitWallStore((s) => s.setLocale);
  const navTheme = usePitWallStore((s) => s.navTheme);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const toggleAudio = usePitWallStore((s) => s.toggleAudio);

  const [menuOpen, setMenuOpen] = useState(false);

  const isLightText = menuOpen || navTheme === 'light-cream';

  const handleNav = (sector: SectorId) => {
    if (audioEnabled) playTactileClick(940);
    setMenuOpen(false);
    scrollToSector(sector);
  };

  return (
    <>
      {/* FLOATING ARCHITECTURAL SWISS HEADER */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[120] px-4 py-4 sm:px-8 sm:py-5">
        <div className="mx-auto flex max-w-[1640px] items-center justify-between gap-3">
          {/* Left: HT°24 + Horizontal Swiss Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className={`pointer-events-auto flex items-center gap-3 rounded-full px-3.5 py-2 backdrop-blur-md transition-colors duration-300 ${
              isLightText
                ? 'bg-midnight/75 text-glacier ring-1 ring-white/10'
                : 'bg-glacier/80 text-graphite ring-1 ring-graphite/10'
            }`}
            data-cursor="interactive"
          >
            <HT24Mark />
            <span className="hidden font-display text-xs font-bold uppercase tracking-[0.14em] sm:inline">
              Hugo Thibault
            </span>
          </button>

          {/* Right: Compact ES | EN | FR + Audio + Signal Orange MENU Pill */}
          <div className="pointer-events-auto flex items-center gap-2">
            <div
              className={`hidden items-center rounded-full p-1 font-mono text-[10px] font-semibold backdrop-blur-md transition-colors sm:flex ${
                isLightText
                  ? 'bg-midnight/80 text-glacier ring-1 ring-white/10'
                  : 'bg-glacier/85 text-graphite ring-1 ring-graphite/12'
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
                  className={`rounded-full px-2.5 py-1 uppercase transition-all ${
                    locale === loc
                      ? 'bg-signal text-glacier font-bold'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                  data-cursor="interactive"
                >
                  {loc}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !audioEnabled;
                toggleAudio();
                if (next) playTactileClick(1220, 0.035);
              }}
              className={`hidden h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-colors sm:flex ${
                isLightText
                  ? 'bg-midnight/80 text-glacier ring-1 ring-white/10 hover:text-arctic'
                  : 'bg-glacier/85 text-graphite ring-1 ring-graphite/12 hover:text-signal'
              }`}
              aria-label="Toggle Sound"
              data-cursor="interactive"
            >
              {audioEnabled ? (
                <Volume2 className="h-4 w-4 text-signal" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (audioEnabled) playTactileClick(980);
                setMenuOpen((v) => !v);
              }}
              aria-expanded={menuOpen}
              className={`ht-btn inline-flex h-10 items-center gap-2 rounded-full px-5 font-display text-xs font-extrabold uppercase tracking-[0.14em] transition-all ${
                menuOpen
                  ? 'bg-glacier text-midnight'
                  : 'bg-signal text-glacier shadow-[0_10px_28px_-8px_rgba(255,77,0,0.6)] hover:bg-signal-light'
              }`}
              data-cursor="interactive"
            >
              {menuOpen ? (
                <>
                  <span>{locale === 'es' ? 'CERRAR' : locale === 'fr' ? 'FERMER' : 'CLOSE'}</span>
                  <X className="h-4 w-4" />
                </>
              ) : (
                <span className="h-[1.2em] overflow-hidden leading-[1.2]">
                  <span className="ht-btn-label">
                    {locale === 'es' ? 'MENÚ' : 'MENU'}
                  </span>
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ORIGINAL DUAL-PANEL ARCHITECTURAL SPLIT DRAWER (Signal Orange + Daytona Midnight) */}
      <div
        className={`fixed inset-0 z-[110] grid grid-cols-1 transition-all duration-700 ease-expo lg:grid-cols-12 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Left Panel (42%): Signal Orange Brand Identity Column */}
        <div
          className={`relative hidden flex-col justify-between overflow-hidden bg-signal p-12 pt-28 text-midnight transition-transform duration-700 ease-expo lg:col-span-5 lg:flex ${
            menuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <LaminarStreamlines theme="signal" />

          <div className="relative z-10">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.22em]">
              HUGO THIBAULT // HT°24
            </div>
            <div className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight">
              MOTORSPORT
              <br />
              <span className="font-serif font-normal italic">precision</span>
              <br />
              DATA SCALE.
            </div>
          </div>

          <div className="relative z-10 space-y-5 border-t border-midnight/20 pt-6">
            <div className="grid grid-cols-2 gap-4 font-mono text-xs font-semibold">
              <div>
                <div className="opacity-65">ROLE</div>
                <div className="mt-0.5">ORANGE CX ANALYTICS</div>
              </div>
              <div>
                <div className="opacity-65">BASE</div>
                <div className="mt-0.5">{SITE_CONFIG.location[locale]}</div>
              </div>
            </div>

            <div className="flex items-center gap-5 font-display text-sm font-extrabold uppercase">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Right Panel (58%): Daytona Midnight Chapter Navigation */}
        <div
          className={`relative flex flex-col justify-center overflow-y-auto bg-midnight px-6 pb-10 pt-24 text-glacier transition-transform duration-700 ease-expo sm:px-14 lg:col-span-7 ${
            menuOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <LaminarStreamlines theme="midnight" />

          {/* Mobile Locale Row */}
          <div className="relative z-10 mb-8 flex gap-2 sm:hidden">
            {LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs uppercase ${
                  locale === loc ? 'bg-signal text-glacier font-bold' : 'bg-midnight-elevated text-glacier/70'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <nav className="relative z-10 divide-y divide-white/10">
            {NAV_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNav(ch.id)}
                className="group flex w-full items-center justify-between py-4 text-left transition-all duration-300 hover:pl-4 sm:py-5"
                data-cursor="interactive"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs font-bold text-signal">
                    {ch.code}
                  </span>
                  <div>
                    <div className="font-display text-3xl font-extrabold uppercase tracking-tight text-glacier transition-colors group-hover:text-signal sm:text-5xl">
                      {ch.label[locale]}
                    </div>
                    <div className="font-mono text-[11px] text-glacier/50 group-hover:text-arctic">
                      {ch.sub[locale]}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-6 w-6 text-glacier/30 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-signal" />
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
