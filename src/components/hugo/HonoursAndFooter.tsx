'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { SITE_CONFIG } from '@/config/site';
import { usePitWallStore, type Locale } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { HT24Mark, LaminarStreamlines } from '@/components/ui/AeroVisuals';

const TECH_RIBBON = [
  'ORANGE ESPAÑA',
  'PYTHON 3.12',
  'MOTEC i2 PRO',
  'POWER BI DAX',
  'FASTF1 API',
  'SQL & ETL',
  'BOSCH MOTORSPORT',
  'iRACING .IBT SDK',
  'PANDAS & NUMPY',
  'C / C++ SYSTEMS',
];

interface TrophyCard {
  year: string;
  tag: string;
  title: Record<Locale, string>;
  stat: string;
  detail: Record<Locale, string>;
  accent: 'signal' | 'arctic';
}

const TROPHY_DECK: TrophyCard[] = [
  {
    year: '2021',
    tag: 'OPEN-WHEEL',
    title: { es: 'WSO F1 Series Debut', en: 'WSO F1 Series Debut', fr: 'Débuts WSO F1' },
    stat: 'DEBUT',
    detail: {
      es: 'Especialización inicial en telemetría de frenada, diferencial electrónico y ritmo de carrera.',
      en: 'Foundational mastery in brake-trace telemetry, electronic diff maps & race pace.',
      fr: 'Maîtrise initiale de la télémétrie de freinage et gestion du rythme en course.',
    },
    accent: 'arctic',
  },
  {
    year: '2022',
    tag: 'KR GAMING',
    title: { es: 'Top 10 F1 Esports España', en: 'Top 10 F1 Esports Spain', fr: 'Top 10 F1 Esports' },
    stat: 'TOP 10',
    detail: {
      es: 'Piloto oficial KR Gaming en SF1/SCNEF1 y clasificado a las F1 Esports Challenger Series.',
      en: 'Official KR Gaming driver in premier leagues & F1 Esports Challenger Series qualifier.',
      fr: 'Pilote officiel KR Gaming qualifié aux F1 Esports Challenger Series.',
    },
    accent: 'signal',
  },
  {
    year: '2023',
    tag: 'SPA 24H GT3',
    title: { es: 'Podio 24h de Spa', en: '24h of Spa Podium', fr: 'Podium 24h de Spa' },
    stat: 'P3 WET',
    detail: {
      es: 'Top 3 multi-clase GT3 en Spa-Francorchamps bajo climatología dinámica extrema.',
      en: 'Multi-class GT3 Top 3 finish at Spa-Francorchamps under dynamic wet weather.',
      fr: 'Top 3 multi-classes GT3 à Spa-Francorchamps sous météo dynamique.',
    },
    accent: 'arctic',
  },
  {
    year: '2023',
    tag: 'SPECIAL EVENT',
    title: { es: 'Ganador 24h de Daytona', en: '24h of Daytona Winner', fr: 'Vainqueur 24h Daytona' },
    stat: '24H P1',
    detail: {
      es: 'Victoria absoluta tras 24 horas ininterrumpidas, doble stint nocturno limpio y lift & coast exacto.',
      en: 'Overall victory after 24 continuous hours, zero-error double night stint & live fuel strategy.',
      fr: 'Victoire majeure après 24h continues, double relais de nuit sans faute et stratégie live.',
    },
    accent: 'signal',
  },
  {
    year: '2024',
    tag: 'FIA F4 TOUR',
    title: { es: 'Campeón FIA F4 Regional', en: 'FIA F4 Regional Champion', fr: 'Champion FIA F4' },
    stat: 'P1 CHAMP',
    detail: {
      es: 'Título absoluto de temporada regular con setups a medida de alta carga aerodinámica.',
      en: 'Regular-season overall single-seater title built on bespoke high-downforce setups.',
      fr: 'Titre général monoplace bâti sur l’optimisation des réglages à fort appui.',
    },
    accent: 'signal',
  },
  {
    year: '2024',
    tag: 'SIM-TO-REAL',
    title: { es: 'F4 Jarama & GT3 Silverstone', en: 'F4 Jarama & GT3 Tests', fr: 'Essais F4 & GT3' },
    stat: '-0.08S',
    detail: {
      es: 'Correlación real en pista con MoTeC i2, Bosch Racing y programa McLaren Arctic a -22 °C.',
      en: 'Real-world track validation with MoTeC i2, Bosch Racing & McLaren Arctic at -22 °C.',
      fr: 'Corrélation piste réelle MoTeC i2, Bosch Racing et McLaren Arctic par -22 °C.',
    },
    accent: 'arctic',
  },
  {
    year: '2026',
    tag: 'ORANGE CX',
    title: { es: 'CX Cockpit Analytics', en: 'CX Cockpit Analytics', fr: 'CX Cockpit Analytics' },
    stat: 'LIVE BI',
    detail: {
      es: 'Analítica de experiencia de cliente en tiempo real con SQL, Python y Power BI en Orange España.',
      en: 'Real-time customer experience intelligence with SQL, Python & Power BI at Orange Spain.',
      fr: 'Pilotage analytique temps réel de l’expérience client chez Orange Espagne.',
    },
    accent: 'signal',
  },
];

const ARC_SLOTS = [
  { xRem: -26, yRem: 5.8, rotDeg: -19, scale: 0.78, z: 1 },
  { xRem: -17.5, yRem: 3.1, rotDeg: -12.5, scale: 0.85, z: 2 },
  { xRem: -9, yRem: 1.0, rotDeg: -6, scale: 0.93, z: 3 },
  { xRem: 0, yRem: 0, rotDeg: 0, scale: 1.04, z: 10 },
  { xRem: 9, yRem: 1.0, rotDeg: 6, scale: 0.93, z: 3 },
  { xRem: 17.5, yRem: 3.1, rotDeg: 12.5, scale: 0.85, z: 2 },
  { xRem: 26, yRem: 5.8, rotDeg: 19, scale: 0.78, z: 1 },
];

export function HonoursAndFooter() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const dict = getDictionary(locale);

  const deckRef = useRef<HTMLDivElement>(null);
  const [fan, setFan] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number>(3); // Defaults to 24h Daytona Winner center
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = deckRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const raw = (window.innerHeight * 0.86 - r.top) / (window.innerHeight * 0.62);
        setFan(Math.max(0, Math.min(1, raw)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCopy = async () => {
    if (audioEnabled) playTactileClick(1180);
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (audioEnabled) playTactileClick(1240);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '');
    const email = String(fd.get('email') || '');
    const message = String(fd.get('message') || '');
    window.open(
      `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`[Hugo Thibault] ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`,
      '_blank'
    );
    setSent(true);
  };

  const activeTrophy = TROPHY_DECK[selectedIdx];

  return (
    <div data-nav-surface="dark-ink" className="relative overflow-hidden bg-glacier text-graphite">
      {/* =====================================================================
          STAGE 7: ARCHITECTURAL TECH RIBBON & 3-PILLAR STACK MATRIX
      ===================================================================== */}
      <section id="stack" className="relative px-4 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-[1520px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-signal">
                {dict.stack.chapter}
              </div>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
                {dict.stack.title}
              </h2>
            </div>
            <span className="font-serif text-2xl italic text-graphite-muted">
              Code · Telemetry · Decision Systems
            </span>
          </div>

          {/* 3-Pillar Clean Architectural Capabilities */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {dict.stack.groups.map((grp, gIdx) => (
              <div
                key={grp.id}
                className="rounded-[26px] border border-graphite/10 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className={gIdx === 1 ? 'text-arctic-deep' : 'text-signal'}>
                    {grp.code}
                  </span>
                  <span className="text-graphite-muted">0{gIdx + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-graphite">
                  {grp.title}
                </h3>
                <p className="mt-1 text-xs text-graphite-muted">{grp.subtitle}</p>

                <div className="mt-6 space-y-4">
                  {grp.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{item.name}</span>
                        <span className="font-mono text-[10px] text-graphite-muted">
                          {item.level}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-glacier-soft">
                        <div
                          className={`h-full rounded-full ${
                            gIdx === 1
                              ? 'bg-gradient-to-r from-arctic-deep to-arctic'
                              : 'bg-gradient-to-r from-signal to-signal-glow'
                          }`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sleek Infinite Ecosystem Strip */}
        <div className="mt-20 overflow-hidden border-y border-graphite/10 py-6">
          <div className="flex w-max animate-stream-left items-center gap-14 whitespace-nowrap">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center gap-14">
                {TECH_RIBBON.map((item) => (
                  <span
                    key={item + loop}
                    className="font-display text-lg font-extrabold uppercase tracking-[0.12em] text-graphite/75 sm:text-xl"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 8: INTERACTIVE CLICKABLE 3D FANNED PALMARÉS DECK
      ===================================================================== */}
      <section
        id="achievements"
        ref={deckRef}
        className="relative px-4 pb-24 pt-12 sm:px-8 sm:pb-32"
      >
        <div className="mx-auto max-w-[1520px] text-center">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-signal">
            {dict.achievements.chapter}
          </div>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
            {dict.achievements.title}
          </h2>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-graphite-muted">
            {locale === 'es'
              ? 'HAZ CLIC EN CUALQUIER TARJETA PARA INSPECCIONAR'
              : locale === 'fr'
                ? 'CLIQUEZ SUR UNE CARTE POUR INSPECTER'
                : 'CLICK ANY CARD TO INSPECT MILESTONE'}
          </p>
        </div>

        {/* Desktop Interactive 3D Fanned Arc */}
        <div className="relative mx-auto mt-14 hidden h-[390px] max-w-[1440px] items-center justify-center md:flex">
          {TROPHY_DECK.map((card, i) => {
            const slot = ARC_SLOTS[i];
            const isSelected = selectedIdx === i;
            const tx = slot.xRem * fan;
            const ty = (isSelected ? slot.yRem - 1.4 : slot.yRem) * fan;
            const rot = (isSelected ? 0 : slot.rotDeg) * fan;
            const sc = isSelected ? 1.08 : 1 - (1 - slot.scale) * fan;

            return (
              <button
                key={card.year + card.tag}
                type="button"
                onClick={() => {
                  if (audioEnabled) playTactileClick(1040);
                  setSelectedIdx(i);
                }}
                style={{
                  zIndex: isSelected ? 35 : slot.z,
                  transform: `translate3d(${tx}rem, ${ty}rem, 0) rotate(${rot}deg) scale(${sc})`,
                }}
                className={`absolute flex h-[325px] w-[228px] flex-col justify-between rounded-[24px] p-6 text-left transition-all duration-500 ease-expo ${
                  isSelected
                    ? 'bg-midnight text-glacier ring-2 ring-signal shadow-[0_32px_70px_-18px_rgba(255,77,0,0.45)]'
                    : 'bg-midnight-card text-glacier/85 ring-1 ring-white/10 shadow-xl hover:ring-arctic/60'
                }`}
                data-cursor="interactive"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest">
                  <span className={card.accent === 'signal' ? 'text-signal' : 'text-arctic'}>
                    {card.tag}
                  </span>
                  <span className="opacity-55">{card.year}</span>
                </div>

                <div className="my-auto text-center">
                  <div
                    className={`font-display text-3xl font-extrabold uppercase tracking-tight tabular-telemetry ${
                      card.accent === 'signal' ? 'text-signal' : 'text-arctic'
                    }`}
                  >
                    {card.stat}
                  </div>
                </div>

                <div className="font-display text-base font-bold leading-snug text-glacier">
                  {card.title[locale]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Horizontal Deck */}
        <div className="mt-8 flex gap-4 overflow-x-auto pb-4 md:hidden">
          {TROPHY_DECK.map((card, i) => (
            <button
              key={card.year + card.tag}
              type="button"
              onClick={() => setSelectedIdx(i)}
              className={`flex h-[240px] w-[200px] shrink-0 flex-col justify-between rounded-[20px] p-5 text-left ${
                selectedIdx === i
                  ? 'bg-midnight text-glacier ring-2 ring-signal'
                  : 'bg-midnight-card text-glacier/80'
              }`}
            >
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-signal">{card.tag}</span>
                <span>{card.year}</span>
              </div>
              <div className="font-display text-2xl font-extrabold text-arctic">{card.stat}</div>
              <div className="font-display text-sm font-bold">{card.title[locale]}</div>
            </button>
          ))}
        </div>

        {/* Active Milestone Readout Bar */}
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-graphite/12 bg-white px-6 py-5 text-center shadow-sm">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-signal">
            {activeTrophy.year} · {activeTrophy.tag} · {activeTrophy.stat}
          </div>
          <div className="mt-1 font-display text-xl font-extrabold text-graphite">
            {activeTrophy.title[locale]}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-graphite-muted sm:text-sm">
            {activeTrophy.detail[locale]}
          </p>
        </div>
      </section>

      {/* =====================================================================
          STAGE 9 (ORIGINAL): ARCHITECTURAL DAYTONA MIDNIGHT FINALE FOOTER
          Dual Signal-Orange & Arctic-Ice horizon glow + clean direct enquiry form
      ===================================================================== */}
      <section id="contact" className="relative px-3 pb-5 pt-8 sm:px-6 sm:pb-8">
        {/* Dual Signal Orange + Arctic Ice Horizon Glow */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px]"
          style={{
            background:
              'radial-gradient(ellipse 45% 55% at 28% 100%, rgba(255, 77, 0, 0.32) 0%, transparent 72%), radial-gradient(ellipse 45% 55% at 72% 100%, rgba(56, 189, 248, 0.25) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <footer
          data-nav-surface="light-cream"
          className="relative z-10 mx-auto max-w-[1620px] overflow-hidden rounded-[32px] bg-midnight px-6 pb-10 pt-16 text-glacier ring-1 ring-white/10 sm:rounded-[44px] sm:px-14 sm:pt-20"
        >
          <LaminarStreamlines theme="midnight" />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Original Closing Statement + Copy Email */}
            <div className="lg:col-span-6">
              <HT24Mark className="text-glacier" />

              <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight sm:text-7xl">
                BUILT FOR
                <br />
                <span className="font-serif font-normal italic text-signal">
                  speed &amp; scale.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-glacier/70 sm:text-base">
                {dict.contact.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="ht-btn inline-flex h-12 items-center gap-2.5 rounded-full bg-signal px-6 font-mono text-xs font-bold uppercase tracking-wider text-glacier shadow-[0_12px_32px_-8px_rgba(255,77,0,0.55)]"
                  data-cursor="interactive"
                >
                  <span className="h-[1.2em] overflow-hidden leading-[1.2]">
                    <span className="ht-btn-label">
                      {copied ? dict.contact.copiedLabel : SITE_CONFIG.email}
                    </span>
                  </span>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-1.5 rounded-full border border-white/15 px-5 font-mono text-xs font-semibold uppercase tracking-wider text-glacier transition-colors hover:border-arctic hover:text-arctic"
                  data-cursor="interactive"
                >
                  GitHub <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-1.5 rounded-full border border-white/15 px-5 font-mono text-xs font-semibold uppercase tracking-wider text-glacier transition-colors hover:border-signal hover:text-signal"
                  data-cursor="interactive"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Sleek Architectural Direct Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-glacier/55">
                    {dict.contact.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={dict.contact.form.namePlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-midnight-card px-4 py-3 text-sm text-glacier placeholder:text-glacier/35 focus:border-signal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-glacier/55">
                    {dict.contact.form.emailLabel}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder={dict.contact.form.emailPlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-midnight-card px-4 py-3 text-sm text-glacier placeholder:text-glacier/35 focus:border-signal focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-glacier/55">
                  {dict.contact.form.messageLabel}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder={dict.contact.form.messagePlaceholder}
                  className="mt-2 w-full rounded-xl border border-white/12 bg-midnight-card px-4 py-3 text-sm text-glacier placeholder:text-glacier/35 focus:border-signal focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-glacier px-7 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-midnight transition-all hover:bg-signal hover:text-glacier"
                  data-cursor="interactive"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{dict.contact.form.submitLabel}</span>
                </button>
                {sent && (
                  <span className="font-mono text-xs text-arctic">
                    {dict.contact.form.successMessage}
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Bottom Navigation & Copyright Strip */}
          <div className="relative z-10 mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-wider text-glacier/50 sm:flex-row">
            <span>© {new Date().getFullYear()} HUGO THIBAULT · {SITE_CONFIG.location[locale]}</span>
            <div className="flex flex-wrap gap-5">
              <button type="button" onClick={() => scrollToSector('hero')} className="hover:text-signal">
                {dict.nav.hero}
              </button>
              <button type="button" onClick={() => scrollToSector('sim-to-real')} className="hover:text-signal">
                {dict.nav['sim-to-real']}
              </button>
              <button type="button" onClick={() => scrollToSector('telemetry')} className="hover:text-signal">
                {dict.nav.telemetry}
              </button>
              <button type="button" onClick={() => scrollToSector('achievements')} className="hover:text-signal">
                {dict.nav.achievements}
              </button>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
