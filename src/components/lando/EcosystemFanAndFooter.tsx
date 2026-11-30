'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { getDictionary } from '@/i18n';
import { SITE_CONFIG } from '@/config/site';
import { usePitWallStore, type Locale } from '@/store/usePitWallStore';
import { scrollToSector } from '@/components/providers/SmoothScrollProvider';
import { playTactileClick } from '@/lib/pitWallAudio';
import { TopographicLines, HelmetLaurelCrest } from '@/components/ui/TopographicLines';

const STACK_LOGOS = [
  'ORANGE ESPAÑA',
  'PYTHON 3.12',
  'MOTEC i2 PRO',
  'POWER BI & DAX',
  'FASTF1 API',
  'SQL & ETL',
  'BOSCH MOTORSPORT',
  'iRACING .IBT SDK',
  'PANDAS & NUMPY',
  'C / C++ SYSTEMS',
];

interface FanCard {
  year: string;
  tag: string;
  title: Record<Locale, string>;
  stat: string;
  bg: string;
}

// 7 cards symmetrically fanned out from center stack into a curved 3D arc on scroll!
const FANNED_DECK: FanCard[] = [
  {
    year: '2021',
    tag: 'OPEN-WHEEL',
    title: { es: 'WSO F1 Series Debut', en: 'WSO F1 Series Debut', fr: 'Débuts WSO F1' },
    stat: 'TELEMETRY',
    bg: 'bg-olive-tint text-cream',
  },
  {
    year: '2022',
    tag: 'KR GAMING',
    title: { es: 'Top 10 F1 Esports España', en: 'Top 10 F1 Esports Spain', fr: 'Top 10 F1 Esports' },
    stat: 'TOP 10 ES',
    bg: 'bg-ink text-cream',
  },
  {
    year: '2023',
    tag: 'SPA 24H',
    title: { es: 'Podio 24h de Spa GT3', en: '24h of Spa GT3 Podium', fr: 'Podium 24h de Spa' },
    stat: 'P3 PODIUM',
    bg: 'bg-olive text-cream',
  },
  {
    year: '2023',
    tag: 'SPECIAL EVENT',
    title: { es: 'Ganador 24h de Daytona', en: '24h of Daytona Winner', fr: 'Vainqueur 24h Daytona' },
    stat: '24H WINNER',
    bg: 'bg-jet text-lime ring-2 ring-lime',
  },
  {
    year: '2024',
    tag: 'FIA F4 TOUR',
    title: { es: 'Campeón FIA F4 Regional', en: 'FIA F4 Regional Champion', fr: 'Champion FIA F4' },
    stat: 'P1 CHAMP',
    bg: 'bg-olive text-cream',
  },
  {
    year: '2024',
    tag: 'SIM-TO-REAL',
    title: { es: 'F4 Jarama & GT3 Silverstone', en: 'F4 Jarama & GT3 Tests', fr: 'Essais F4 & GT3' },
    stat: '-0.08S T1',
    bg: 'bg-ink text-cream',
  },
  {
    year: '2026',
    tag: 'ORANGE CX',
    title: { es: 'CX Cockpit Analytics', en: 'CX Cockpit Analytics', fr: 'CX Cockpit Analytics' },
    stat: 'LIVE BI',
    bg: 'bg-olive-tint text-cream',
  },
];

// Exact symmetrical Lando Norris 7-card arc offsets: [-3, -2, -1, 0, +1, +2, +3]
const ARC_TRANSFORMS = [
  { xRem: -27, yRem: 6.4, rotDeg: -21, scale: 0.78, z: 1 },
  { xRem: -18.5, yRem: 3.5, rotDeg: -14, scale: 0.85, z: 2 },
  { xRem: -9.5, yRem: 1.2, rotDeg: -7, scale: 0.93, z: 3 },
  { xRem: 0, yRem: 0, rotDeg: 0, scale: 1.02, z: 10 },
  { xRem: 9.5, yRem: 1.2, rotDeg: 7, scale: 0.93, z: 3 },
  { xRem: 18.5, yRem: 3.5, rotDeg: 14, scale: 0.85, z: 2 },
  { xRem: 27, yRem: 6.4, rotDeg: 21, scale: 0.78, z: 1 },
];

export function EcosystemFanAndFooter() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const dict = getDictionary(locale);

  const fanSectionRef = useRef<HTMLDivElement>(null);
  const [fanAmount, setFanAmount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = fanSectionRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const raw = (window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.65);
        setFanAmount(Math.max(0, Math.min(1, raw)));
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
    const msg = String(fd.get('message') || '');
    window.open(
      `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`[Enquiry] ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${msg}`)}`,
      '_blank'
    );
    setSent(true);
  };

  return (
    <div data-nav-surface="dark-ink" className="relative overflow-hidden bg-cream">
      {/* =====================================================================
          STAGE 7: STACK & ECOSYSTEM WITH SWEEPING NEON-LIME BRUSH SCRIPT
          Exact visual counterpart to Lando's "PARTNERS & CAMPAIGNS" + giant "Collabs" script!
      ===================================================================== */}
      <section
        id="stack"
        className="relative overflow-hidden px-4 py-24 sm:px-10 sm:py-32"
      >
        {/* Giant Diagonal #D2FF00 Brush Script Sweeping Behind Header */}
        <svg
          viewBox="0 0 920 380"
          fill="none"
          className="pointer-events-none absolute -left-8 top-4 h-[290px] w-[680px] max-w-[92vw] opacity-95 sm:h-[360px]"
          aria-hidden="true"
        >
          <path
            d="M 42 318 C 118 110, 265 48, 285 128 C 305 208, 165 298, 225 308 C 285 318, 395 102, 425 84 C 405 168, 378 268, 412 272 C 446 276, 518 88, 548 68 C 522 162, 498 258, 536 262 C 574 266, 654 118, 712 42"
            stroke="#D2FF00"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 330 335 L 545 255"
            stroke="#D2FF00"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-[1520px] grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.03em] text-ink sm:text-6xl">
              ENGINEERING
            </div>
            <div className="font-serif text-4xl uppercase leading-[0.9] tracking-[-0.03em] text-ink sm:text-6xl">
              &amp; TELEMETRY STACK
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink/80 md:col-span-6 md:pt-3">
            {locale === 'es'
              ? 'Herramientas de producción que conectan la adquisición de datos en circuito a 60 Hz con arquitecturas corporativas SQL, Python y Power BI.'
              : locale === 'fr'
                ? 'Technologies reliant l’acquisition télémétrique 60 Hz sur circuit aux architectures décisionnelles SQL, Python et Power BI.'
                : 'Production platforms bridging 60 Hz motorsport sensor acquisition with enterprise SQL, Python, and Power BI architectures.'}
          </p>
        </div>

        {/* Clean Infinite Horizontal Ecosystem Strip */}
        <div className="relative z-10 mt-20 overflow-hidden border-y border-ink/10 py-7">
          <div className="flex w-max animate-marquee-left items-center gap-16 whitespace-nowrap">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center gap-16">
                {STACK_LOGOS.map((logo) => (
                  <span
                    key={logo + loop}
                    className="font-display text-xl font-black uppercase tracking-[0.06em] text-ink/85 sm:text-2xl"
                  >
                    {logo}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          STAGE 8: SCROLL-SCRUBBED 7-CARD 3D FANNED ARC DECK
          Exact replica of step_151_shot_4_socials_fanned.png!
      ===================================================================== */}
      <section
        id="achievements"
        ref={fanSectionRef}
        className="relative overflow-hidden px-4 pb-28 pt-16 sm:px-8 sm:pb-36"
      >
        <div className="mx-auto max-w-[1520px] text-center">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">
            {dict.achievements.chapter}
          </div>
          <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.88] tracking-[-0.03em] text-ink sm:text-7xl">
            {dict.achievements.title}
          </h2>
        </div>

        {/* Desktop 7-Card Symmetrical 3D Fanned Arc */}
        <div className="relative mx-auto mt-16 hidden h-[430px] max-w-[1440px] items-center justify-center md:flex">
          {FANNED_DECK.map((card, i) => {
            const target = ARC_TRANSFORMS[i];
            const tx = target.xRem * fanAmount;
            const ty = target.yRem * fanAmount;
            const rot = target.rotDeg * fanAmount;
            const sc = 1 - (1 - target.scale) * fanAmount;

            return (
              <div
                key={card.year + card.tag}
                style={{
                  zIndex: target.z,
                  transform: `translate3d(${tx}rem, ${ty}rem, 0) rotate(${rot}deg) scale(${sc})`,
                }}
                className={`absolute flex h-[340px] w-[235px] flex-col justify-between rounded-[22px] p-6 shadow-2xl transition-shadow duration-300 hover:z-30 ${card.bg}`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest opacity-75">
                  <span>{card.tag}</span>
                  <span>{card.year}</span>
                </div>

                <div className="my-auto text-center">
                  <div className="font-display text-3xl font-black uppercase tracking-tight text-lime tabular-telemetry">
                    {card.stat}
                  </div>
                </div>

                <div className="font-display text-lg font-extrabold uppercase leading-tight">
                  {card.title[locale]}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Clean Horizontal Scroll Fallback for the 7 Cards */}
        <div className="mt-10 flex gap-4 overflow-x-auto pb-4 md:hidden">
          {FANNED_DECK.map((card) => (
            <div
              key={card.year + card.tag}
              className={`flex h-[280px] w-[210px] shrink-0 flex-col justify-between rounded-[20px] p-5 shadow-lg ${card.bg}`}
            >
              <div className="flex justify-between font-mono text-[10px] opacity-75">
                <span>{card.tag}</span>
                <span>{card.year}</span>
              </div>
              <div className="font-display text-2xl font-black text-lime">{card.stat}</div>
              <div className="font-display text-base font-extrabold uppercase">
                {card.title[locale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          STAGE 9: NOTCHED TOP-CREST DEEP-OLIVE FOOTER CARD + LIME RADIAL GLOW
          Exact replica of Lando Norris `.footer-layout-clip`!
      ===================================================================== */}
      <section id="contact" className="relative px-3 pb-4 pt-12 sm:px-6 sm:pb-6">
        {/* Ambient Neon-Lime Radial Glow Rising Behind Footer Card */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 100%, rgba(210, 255, 0, 0.55) 0%, rgba(210, 255, 0, 0) 75%)',
          }}
          aria-hidden="true"
        />

        {/* Notched Top-Crest Olive Card */}
        <footer
          data-nav-surface="light-cream"
          className="relative z-10 mx-auto max-w-[1640px] overflow-hidden rounded-[28px] bg-olive px-6 pb-10 pt-16 text-cream ring-1 ring-lime/40 sm:rounded-[38px] sm:px-14 sm:pt-20"
        >
          <TopographicLines theme="olive" />

          {/* Raised Top-Center Helmet-Laurel Crest Tab */}
          <div className="relative z-10 mx-auto -mt-8 mb-10 flex w-fit flex-col items-center rounded-full border border-lime/35 bg-olive-deep px-6 py-2.5 text-lime shadow-lg">
            <HelmetLaurelCrest className="h-8 w-auto" />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Monumental Closing Headline */}
            <div className="lg:col-span-6">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-lime">
                {dict.contact.chapter}
              </div>
              <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.88] tracking-[-0.03em] text-cream sm:text-7xl">
                ALWAYS CHASING
                <br />
                <span className="font-serif font-normal text-olive-lime">
                  PERFORMANCE.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75">
                {dict.contact.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="lando-btn inline-flex h-12 items-center gap-2.5 rounded-[10px] bg-lime px-5 font-display text-xs font-extrabold uppercase tracking-wider text-ink"
                  data-cursor="interactive"
                >
                  <span className="h-[1.2em] overflow-hidden leading-[1.2]">
                    <span className="lando-btn-label">
                      {copied ? dict.contact.copiedLabel : SITE_CONFIG.email}
                    </span>
                  </span>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => setFormOpen((v) => !v)}
                  className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-cream/25 px-5 font-display text-xs font-extrabold uppercase tracking-wider text-cream transition-colors hover:border-lime hover:text-lime"
                  data-cursor="interactive"
                >
                  <span>{dict.contact.form.submitLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              {/* Expandable Direct Enquiry Drawer */}
              {formOpen && (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4 rounded-2xl bg-olive-deep p-6 ring-1 ring-white/10"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={dict.contact.form.namePlaceholder}
                      className="rounded-lg border border-white/15 bg-olive px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-lime focus:outline-none"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={dict.contact.form.emailPlaceholder}
                      className="rounded-lg border border-white/15 bg-olive px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-lime focus:outline-none"
                    />
                  </div>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    placeholder={dict.contact.form.messagePlaceholder}
                    className="w-full rounded-lg border border-white/15 bg-olive px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-lime focus:outline-none"
                  />
                  <div className="flex items-center justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-lime px-5 py-2.5 font-display text-xs font-extrabold uppercase text-ink"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{dict.contact.form.submitLabel}</span>
                    </button>
                    {sent && (
                      <span className="font-mono text-xs text-lime">
                        {dict.contact.form.successMessage}
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* Right Navigation & Social Columns (Exact Lando Footer Structure) */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:justify-items-end">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                  PAGES
                </div>
                <ul className="mt-4 space-y-2.5 font-display text-sm font-bold uppercase">
                  <li>
                    <button type="button" onClick={() => scrollToSector('hero')} className="hover:text-lime">
                      {dict.nav.hero}
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollToSector('about')} className="hover:text-lime">
                      {dict.nav.about}
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollToSector('sim-to-real')} className="hover:text-lime">
                      {dict.nav['sim-to-real']}
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollToSector('telemetry')} className="hover:text-lime">
                      {dict.nav.telemetry}
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                  CONNECT
                </div>
                <ul className="mt-4 space-y-2.5 font-display text-sm font-bold uppercase">
                  <li>
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-lime"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-lime"
                    >
                      LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-lime">
                      Email
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                  BASE
                </div>
                <p className="mt-4 font-display text-sm font-bold uppercase text-cream">
                  {SITE_CONFIG.location[locale]}
                </p>
                <p className="mt-1 font-mono text-[11px] text-cream/60">
                  ORANGE CX ANALYTICS
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Signature Strip */}
          <div className="relative z-10 mt-16 flex flex-col items-center justify-between gap-3 border-t border-cream/12 pt-6 font-mono text-[11px] uppercase tracking-wider text-cream/55 sm:flex-row">
            <span>© {new Date().getFullYear()} HUGO THIBAULT · ALL RIGHTS RESERVED</span>
            <span>MADRID · MOTORSPORT TELEMETRY &amp; DATA ENGINEERING</span>
          </div>
        </footer>
      </section>
    </div>
  );
}
