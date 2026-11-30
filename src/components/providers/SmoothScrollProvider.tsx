'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  usePitWallStore,
  type NavTheme,
  type SectorId,
} from '@/store/usePitWallStore';

gsap.registerPlugin(ScrollTrigger);

let globalLenis: Lenis | null = null;

export function scrollToSector(sectorId: SectorId) {
  const target = document.getElementById(sectorId);
  if (!target) return;

  if (globalLenis) {
    globalLenis.scrollTo(target, {
      offset: sectorId === 'hero' ? 0 : -48,
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const setTelemetryMetrics = usePitWallStore((s) => s.setTelemetryMetrics);
  const setNavTheme = usePitWallStore((s) => s.setNavTheme);
  const setLocale = usePitWallStore((s) => s.setLocale);
  const prevVelocityRef = useRef(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('ht-pitwall-locale');
      if (saved === 'es' || saved === 'en' || saved === 'fr') {
        setLocale(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, [setLocale]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    globalLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let lastCommit = performance.now();

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);

      const now = performance.now();
      if (now - lastCommit >= 48) {
        const dt = (now - lastCommit) / 1000;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

        const kmh = Math.min(342, Math.round(Math.abs(lenis.velocity) * 14.5));
        const accel = dt > 0 ? (kmh - prevVelocityRef.current) / (dt * 110) : 0;
        const gForce = Math.max(-2.6, Math.min(2.6, Number(accel.toFixed(2))));
        prevVelocityRef.current = kmh;

        setTelemetryMetrics({
          scrollProgress: progress,
          scrollVelocityKmh: kmh,
          scrollGForce: Math.abs(gForce) < 0.04 ? 0 : gForce,
        });

        // Beyond Hero sticky stage, automatically match header contrast to whichever [data-nav-surface] sits at y=42px
        const heroEl = document.getElementById('hero');
        const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;
        if (heroBottom < 80) {
          const surfaces = document.querySelectorAll<HTMLElement>('[data-nav-surface]');
          for (let i = surfaces.length - 1; i >= 0; i--) {
            const r = surfaces[i].getBoundingClientRect();
            if (r.top <= 48 && r.bottom >= 48) {
              const theme = surfaces[i].dataset.navSurface as NavTheme | undefined;
              if (theme && theme !== usePitWallStore.getState().navTheme) {
                setNavTheme(theme);
              }
              break;
            }
          }
        }

        lastCommit = now;
      }
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      globalLenis = null;
    };
  }, [setNavTheme, setTelemetryMetrics]);

  return <>{children}</>;
}
