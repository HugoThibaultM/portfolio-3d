'use client';

import { useState } from 'react';
import { Volume2, VolumeX, Menu, X, Radio, Activity } from 'lucide-react';
import { getDictionary } from '@/i18n';
import {
  usePitWallStore,
  type Locale,
  type SectorId,
} from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';

const NAV_SECTORS: SectorId[] = [
  'about',
  'sim-to-real',
  'telemetry',
  'experience',
  'stack',
  'achievements',
];

const SECTOR_INDEX: Record<SectorId, string> = {
  hero: 'SEC-00 // AERO',
  about: 'SEC-01 // ORIGIN',
  'sim-to-real': 'SEC-02 // TRACK',
  telemetry: 'SEC-03 // 60HZ LAB',
  experience: 'SEC-04 // COCKPIT',
  stack: 'SEC-05 // SYSTEMS',
  achievements: 'SEC-06 // VAULT',
  contact: 'SEC-07 // COMMS',
};

const LOCALES: Locale[] = ['es', 'en', 'fr'];

export function PitWallHud() {
  const locale = usePitWallStore((s) => s.locale);
  const setLocale = usePitWallStore((s) => s.setLocale);
  const activeSector = usePitWallStore((s) => s.activeSector);
  const scrollProgress = usePitWallStore((s) => s.scrollProgress);
  const scrollVelocityKmh = usePitWallStore((s) => s.scrollVelocityKmh);
  const scrollGForce = usePitWallStore((s) => s.scrollGForce);
  const fps = usePitWallStore((s) => s.fps);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const toggleAudio = usePitWallStore((s) => s.toggleAudio);

  const [mobileOpen, setMobileOpen] = useState(false);
  const dict = getDictionary(locale);

  const handleNavClick = (sector: SectorId) => {
    if (audioEnabled) playTactileClick(880);
    setMobileOpen(false);
    scrollToSector(sector);
  };

  const handleLocaleSwitch = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    if (audioEnabled) playTactileClick(1120);
    setLocale(nextLocale);
  };

  const handleAudioToggle = () => {
    const nextState = !audioEnabled;
    toggleAudio();
    if (nextState) {
      playTactileClick(1240, 0.04);
    }
  };

  const pct = Math.round(scrollProgress * 100);

  return (
    <>
      {/* TOP TACTICAL PIT-WALL BAR */}
      <header className="fixed inset-x-0 top-0 z-[80] border-b border-white/[0.08] bg-carbon-950/80 backdrop-blur-xl">
        {/* Top micro progress laser line */}
        <div className="h-[2px] w-full bg-white/[0.04]">
          <div
            className="h-full bg-gradient-to-r from-papaya via-papaya-400 to-lidar transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand Monogram + Live Status */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="group flex shrink-0 items-center gap-3 text-left"
            data-cursor="interactive"
          >
            <div className="pit-btn-secondary flex h-9 w-9 items-center justify-center bg-papaya font-display text-sm font-bold tracking-tight text-carbon-950 transition-transform duration-200 group-hover:scale-105">
              HT
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] text-titanium-100 sm:text-sm">
                <span>HUGO THIBAULT</span>
                <span className="hidden text-papaya xl:inline">// PIT-WALL OS</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-titanium-400">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-telemetry-green shadow-[0_0_8px_#00FF88]" />
                <span className="truncate max-w-[180px] sm:max-w-none">{dict.meta.roleBadge}</span>
              </div>
            </div>
          </button>

          {/* Desktop Chapter Navigation — single clean row, zero awkward wrapping */}
          <nav
            className="hidden items-center gap-1 lg:flex xl:gap-2"
            aria-label="Primary Pit-Wall Navigation"
          >
            {NAV_SECTORS.map((sector) => {
              const isActive = activeSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => handleNavClick(sector)}
                  className={`relative whitespace-nowrap px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors xl:px-3 ${
                    isActive
                      ? 'text-papaya'
                      : 'text-titanium-300 hover:text-titanium-100'
                  }`}
                  data-cursor="interactive"
                >
                  {dict.nav[sector]}
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] bg-papaya shadow-[0_0_10px_#FF5500]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Instant ES | EN | FR Switcher + Audio + Radio CTA */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Trilingual Switcher */}
            <div
              className="flex items-center border border-white/10 bg-carbon-900/90 p-0.5 font-mono text-[10px] tracking-widest"
              role="group"
              aria-label="Language Selector"
            >
              {LOCALES.map((loc) => {
                const selected = locale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => handleLocaleSwitch(loc)}
                    className={`px-2 py-1 uppercase transition-all ${
                      selected
                        ? 'bg-papaya font-bold text-carbon-950 shadow-[0_0_12px_rgba(255,85,0,0.45)]'
                        : 'text-titanium-400 hover:text-titanium-100'
                    }`}
                    aria-pressed={selected}
                    data-cursor="interactive"
                  >
                    {loc}
                  </button>
                );
              })}
            </div>

            {/* Procedural Audio Toggle */}
            <button
              type="button"
              onClick={handleAudioToggle}
              className={`hidden items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] tracking-widest transition-colors sm:flex ${
                audioEnabled
                  ? 'border-lidar/50 bg-lidar/10 text-lidar'
                  : 'border-white/10 bg-carbon-900/80 text-titanium-400 hover:border-white/25 hover:text-titanium-200'
              }`}
              title={audioEnabled ? dict.hud.audioOn : dict.hud.audioOff}
              data-cursor="interactive"
            >
              {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden xl:inline">
                {audioEnabled ? dict.hud.audioOn : dict.hud.audioOff}
              </span>
            </button>

            {/* Contact / Pit-Wall Radio CTA */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="pit-btn-secondary hidden bg-papaya px-3.5 py-2 font-mono text-[11px] font-bold tracking-[0.14em] text-carbon-950 transition-all hover:bg-papaya-400 hover:shadow-[0_0_20px_rgba(255,85,0,0.45)] md:inline-flex items-center gap-1.5"
              data-cursor="interactive"
            >
              <Radio className="h-3.5 w-3.5" />
              <span>{dict.nav.cta}</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center border border-white/15 bg-carbon-900 text-titanium-100 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Tactical Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-carbon-950/95 px-6 py-5 backdrop-blur-2xl lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {(['hero', ...NAV_SECTORS, 'contact'] as SectorId[]).map((sector) => (
                <button
                  key={sector}
                  type="button"
                  onClick={() => handleNavClick(sector)}
                  className={`border px-3 py-2.5 text-left font-mono text-xs uppercase tracking-widest ${
                    activeSector === sector
                      ? 'border-papaya bg-papaya/15 text-papaya'
                      : 'border-white/10 bg-carbon-900/60 text-titanium-200'
                  }`}
                >
                  {dict.nav[sector]}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-titanium-400">
              <span>{SECTOR_INDEX[activeSector]}</span>
              <button
                type="button"
                onClick={handleAudioToggle}
                className="flex items-center gap-1.5 text-lidar"
              >
                {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span>{audioEnabled ? dict.hud.audioOn : dict.hud.audioOff}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* BOTTOM PERIPHERAL PIT-WALL TELEMETRY HUD (Desktop) */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[75] hidden items-end justify-between px-6 pb-4 lg:flex xl:px-10"
        aria-hidden="true"
      >
        {/* Bottom-Left: Active Sector & WebGL Wind-Tunnel Layer Status */}
        <div className="flex items-center gap-4 border border-white/[0.08] bg-carbon-950/80 px-3.5 py-2 backdrop-blur-md">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-titanium-500">
              {dict.hud.sectorLabel}
            </div>
            <div className="font-mono text-xs font-bold tracking-[0.16em] text-papaya tabular-telemetry">
              {SECTOR_INDEX[activeSector]} · {String(pct).padStart(3, '0')}%
            </div>
          </div>
          <div className="h-6 w-[1px] bg-white/10" />
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-titanium-300">
            <Activity className="h-3.5 w-3.5 text-lidar animate-pulse" />
            <span>{dict.hud.webglStandby}</span>
          </div>
        </div>

        {/* Bottom-Right: Live 60Hz Scroll Velocity, Longitudinal G-Force & Render FPS */}
        <div className="flex items-center gap-5 border border-white/[0.08] bg-carbon-950/80 px-4 py-2 font-mono backdrop-blur-md tabular-telemetry">
          <div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-titanium-500">
              {dict.hud.velocityLabel}
            </div>
            <div className="text-xs font-bold tracking-wider text-titanium-100">
              {String(scrollVelocityKmh).padStart(3, '0')}{' '}
              <span className="text-[10px] text-papaya">KM/H</span>
            </div>
          </div>

          <div className="h-6 w-[1px] bg-white/10" />

          <div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-titanium-500">
              {dict.hud.longitudinalG}
            </div>
            <div
              className={`text-xs font-bold tracking-wider ${
                scrollGForce > 0.1
                  ? 'text-telemetry-green'
                  : scrollGForce < -0.1
                    ? 'text-papaya'
                    : 'text-titanium-200'
              }`}
            >
              {scrollGForce >= 0 ? `+${scrollGForce.toFixed(2)}` : scrollGForce.toFixed(2)}{' '}
              <span className="text-[10px] text-titanium-400">G</span>
            </div>
          </div>

          <div className="h-6 w-[1px] bg-white/10" />

          <div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-titanium-500">
              {dict.hud.renderFps}
            </div>
            <div className="text-xs font-bold tracking-wider text-lidar">
              {fps} <span className="text-[10px] text-titanium-400">FPS</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
