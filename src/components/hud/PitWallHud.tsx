'use client';

import { useState } from 'react';
import { Volume2, VolumeX, ArrowUpRight, X } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { SITE_CONFIG } from '@/config/site';
import {
  usePitWallStore,
  type Locale,
  type SectorId,
  type TrackMode,
} from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { TopographicLines, HugoSignature } from '@/components/ui/TopographicLines';

const MENU_SECTORS: SectorId[] = [
  'about',
  'sim-to-real',
  'telemetry',
  'experience',
  'achievements',
  'contact',
];

const LOCALES: Locale[] = ['es', 'en', 'fr'];

const MODE_LABELS: Record<Locale, { onTrack: string; offTrack: string; menu: string; close: string }> = {
  es: { onTrack: 'EN PISTA', offTrack: 'DATA & CÓDIGO', menu: 'MENÚ', close: 'CERRAR' },
  en: { onTrack: 'ON TRACK', offTrack: 'OFF TRACK', menu: 'MENU', close: 'CLOSE' },
  fr: { onTrack: 'EN PISTE', offTrack: 'HORS PISTE', menu: 'MENU', close: 'FERMER' },
};

export function PitWallHud() {
  const locale = usePitWallStore((s) => s.locale);
  const setLocale = usePitWallStore((s) => s.setLocale);
  const trackMode = usePitWallStore((s) => s.trackMode);
  const setTrackMode = usePitWallStore((s) => s.setTrackMode);
  const activeSector = usePitWallStore((s) => s.activeSector);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const toggleAudio = usePitWallStore((s) => s.toggleAudio);

  const [menuOpen, setMenuOpen] = useState(false);
  const dict = getDictionary(locale);
  const labels = MODE_LABELS[locale];

  // Adapt floating pill contrast cleanly when overlapping Bone (#about) or Volt (#contact) sections
  const onLightSurface = activeSector === 'about' || activeSector === 'contact';

  const handleNavigate = (sector: SectorId) => {
    if (audioEnabled) playTactileClick(940);
    setMenuOpen(false);
    scrollToSector(sector);
  };

  const handleLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    if (audioEnabled) playTactileClick(1120);
    setLocale(nextLocale);
  };

  const handleModeSwitch = (mode: TrackMode) => {
    if (mode === trackMode) return;
    if (audioEnabled) playTactileClick(1020);
    setTrackMode(mode);
  };

  const handleAudioToggle = () => {
    const next = !audioEnabled;
    toggleAudio();
    if (next) playTactileClick(1220, 0.035);
  };

  return (
    <>
      {/* FLOATING MINIMALIST TOP BAR (OFF+BRAND / LANDO NORRIS STYLE) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[90] px-4 py-4 sm:px-8 sm:py-6">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3">
          {/* Left: Clean Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNavigate('hero')}
            className={`pointer-events-auto group flex items-center gap-3 rounded-full px-3.5 py-2 backdrop-blur-md transition-all ${
              onLightSurface
                ? 'bg-obsidian/90 text-bone'
                : 'bg-obsidian-800/80 text-bone border border-white/10'
            }`}
            data-cursor="interactive"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-volt font-display text-xs font-bold tracking-tight text-obsidian transition-transform duration-300 group-hover:rotate-12">
              HT
            </span>
            <span className="hidden font-display text-sm font-semibold uppercase tracking-[0.08em] sm:inline">
              Hugo Thibault
            </span>
          </button>

          {/* Center: Signature ON TRACK / OFF TRACK Pill Switcher */}
          <div
            className={`pointer-events-auto hidden items-center rounded-full p-1 backdrop-blur-md md:flex ${
              onLightSurface
                ? 'bg-obsidian/90 text-bone'
                : 'border border-white/10 bg-obsidian-800/85 text-bone'
            }`}
            role="group"
            aria-label="On Track / Off Track Mode"
          >
            <button
              type="button"
              onClick={() => handleModeSwitch('on-track')}
              className={`rounded-full px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
                trackMode === 'on-track'
                  ? 'bg-volt text-obsidian shadow-[0_0_20px_rgba(210,255,0,0.35)]'
                  : 'text-smoke-300 hover:text-bone'
              }`}
              data-cursor="interactive"
            >
              {labels.onTrack}
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('off-track')}
              className={`rounded-full px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
                trackMode === 'off-track'
                  ? 'bg-bone text-obsidian'
                  : 'text-smoke-300 hover:text-bone'
              }`}
              data-cursor="interactive"
            >
              {labels.offTrack}
            </button>
          </div>

          {/* Right: Trilingual Pill + Sound + Iconic Volt MENU Pill */}
          <div className="pointer-events-auto flex items-center gap-2">
            <div
              className={`flex items-center rounded-full p-1 backdrop-blur-md ${
                onLightSurface
                  ? 'bg-obsidian/90 text-bone'
                  : 'border border-white/10 bg-obsidian-800/85 text-bone'
              }`}
            >
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => handleLocale(loc)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-all ${
                    locale === loc
                      ? 'bg-volt text-obsidian'
                      : 'text-smoke-400 hover:text-bone'
                  }`}
                  data-cursor="interactive"
                >
                  {loc}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAudioToggle}
              className={`hidden h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-colors sm:flex ${
                onLightSurface
                  ? 'bg-obsidian/90 text-bone'
                  : 'border border-white/10 bg-obsidian-800/85 text-bone hover:border-volt hover:text-volt'
              }`}
              aria-label="Toggle Sound"
              data-cursor="interactive"
            >
              {audioEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-volt" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (audioEnabled) playTactileClick(980);
                setMenuOpen(true);
              }}
              className="rounded-full bg-volt px-5 py-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition-transform duration-200 hover:scale-105 active:scale-95"
              data-cursor="interactive"
            >
              {labels.menu}
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN #D2FF00 ACID VOLT CURTAIN MENU OVERLAY */}
      <div
        className={`fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-volt px-6 py-6 text-obsidian transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-12 sm:py-8 ${
          menuOpen ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <TopographicLines variant="dark-on-volt" />

        {/* Overlay Header */}
        <div className="relative z-10 flex items-center justify-between">
          <HugoSignature className="h-9 w-auto text-obsidian" />

          <button
            type="button"
            onClick={() => {
              if (audioEnabled) playTactileClick(880);
              setMenuOpen(false);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-volt transition-transform hover:scale-105"
            data-cursor="interactive"
          >
            <span>{labels.close}</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Giant Editorial Navigation Links (Condensed Bold -> Serif Italic on Hover!) */}
        <nav className="relative z-10 my-auto flex flex-col items-start gap-1 sm:gap-2">
          {MENU_SECTORS.map((sector, idx) => (
            <button
              key={sector}
              type="button"
              onClick={() => handleNavigate(sector)}
              className="group flex items-baseline gap-4 text-left transition-transform duration-300 hover:translate-x-4"
              data-cursor="interactive"
            >
              <span className="font-mono text-xs font-semibold opacity-55">
                0{idx + 1}
              </span>
              <span className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-obsidian transition-all duration-200 group-hover:font-serif group-hover:italic group-hover:tracking-normal sm:text-7xl lg:text-8xl">
                {dict.nav[sector]}
              </span>
            </button>
          ))}
        </nav>

        {/* Overlay Footer */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-obsidian/20 pt-5 font-mono text-xs uppercase tracking-wider">
          <span>{SITE_CONFIG.location[locale]} · ORANGE CX ANALYTICS</span>
          <div className="flex items-center gap-5 font-semibold">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
