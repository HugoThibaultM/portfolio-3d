'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePitWallStore, type SectorId } from '@/store/usePitWallStore';

gsap.registerPlugin(ScrollTrigger);

let globalLenis: Lenis | null = null;

export function scrollToSector(sectorId: SectorId) {
  const target = document.getElementById(sectorId);
  if (!target) return;

  if (globalLenis) {
    globalLenis.scrollTo(target, {
      offset: -84,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

const SECTOR_ORDER: SectorId[] = [
  'hero',
  'about',
  'sim-to-real',
  'telemetry',
  'experience',
  'stack',
  'achievements',
  'contact',
];

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const setTelemetryMetrics = usePitWallStore((s) => s.setTelemetryMetrics);
  const setActiveSector = usePitWallStore((s) => s.setActiveSector);
  const setLocale = usePitWallStore((s) => s.setLocale);
  const prevVelocityRef = useRef(0);

  useEffect(() => {
    // Hydrate saved locale preference without SSR mismatch
    try {
      const saved = window.localStorage.getItem('ht-pitwall-locale');
      if (saved === 'es' || saved === 'en' || saved === 'fr') {
        setLocale(saved);
      }
    } catch {
      // Ignore storage access errors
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

    let frameCount = 0;
    let lastFpsStamp = performance.now();
    let lastHudCommit = performance.now();
    let currentFps = 60;

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);

      const now = performance.now();
      frameCount += 1;

      if (now - lastFpsStamp >= 500) {
        currentFps = Math.min(144, Math.max(24, Math.round((frameCount * 1000) / (now - lastFpsStamp))));
        frameCount = 0;
        lastFpsStamp = now;
      }

      // Commit telemetry HUD metrics at ~20Hz to keep React ultra light while Lenis runs at native refresh rate
      if (now - lastHudCommit >= 50) {
        const dt = (now - lastHudCommit) / 1000;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

        // Convert scroll velocity (px/frame) into realistic motorsport telemetry scale (0 - 342 km/h)
        const rawVel = Math.abs(lenis.velocity);
        const kmh = Math.min(342, Math.round(rawVel * 14.5));

        const accel = dt > 0 ? (kmh - prevVelocityRef.current) / (dt * 110) : 0;
        const gForce = Math.max(-2.6, Math.min(2.6, Number(accel.toFixed(2))));
        prevVelocityRef.current = kmh;

        setTelemetryMetrics({
          scrollProgress: progress,
          scrollVelocityKmh: kmh,
          scrollGForce: Math.abs(gForce) < 0.04 ? 0 : gForce,
          fps: currentFps,
        });

        lastHudCommit = now;
      }
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Observe active chapter sections for HUD tracking
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectorId;
          if (SECTOR_ORDER.includes(id)) {
            setActiveSector(id);
          }
        }
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTOR_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      globalLenis = null;
    };
  }, [setActiveSector, setTelemetryMetrics]);

  return <>{children}</>;
}
