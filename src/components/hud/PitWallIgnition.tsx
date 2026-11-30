'use client';

import { useEffect, useState } from 'react';
import { usePitWallStore } from '@/store/usePitWallStore';
import { HTMonogram } from '@/components/ui/TopographicLines';

/**
 * Exact replica of landonorris.com full-screen #D2FF00 Lime Preloader:
 * Centered pulsing slanted emblem + bottom-center condensed "LOAD THIBAULT" + elliptical curtain wipe.
 */
export function PitWallIgnition() {
  const bootComplete = usePitWallStore((s) => s.bootComplete);
  const setBootComplete = usePitWallStore((s) => s.setBootComplete);

  const [progress, setProgress] = useState(0);
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    if (bootComplete) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setBootComplete(true);
      return;
    }

    const durationMs = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setWiping(true);
        window.setTimeout(() => setBootComplete(true), 680);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [bootComplete, setBootComplete]);

  if (bootComplete) return null;

  return (
    <div
      className="fixed inset-0 z-[140] flex flex-col items-center justify-between bg-lime px-6 py-8 text-ink transition-all duration-700 ease-lando"
      style={{
        clipPath: wiping
          ? 'ellipse(120% 0% at 50% 0%)'
          : 'ellipse(140% 140% at 50% 50%)',
      }}
      role="status"
      aria-live="polite"
    >
      <div className="h-6" />

      {/* Center Pulsing Slanted HT Mark */}
      <div className="animate-pulse">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-ink text-lime">
          <HTMonogram className="h-8 w-8" />
        </div>
      </div>

      {/* Bottom-Center Condensed "LOAD THIBAULT" */}
      <div className="flex flex-col items-center gap-1 font-display text-xs font-extrabold uppercase tracking-[0.18em] text-ink">
        <span>LOAD THIBAULT</span>
        <span className="font-mono text-[10px] opacity-65 tabular-telemetry">
          {String(progress).padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
}
