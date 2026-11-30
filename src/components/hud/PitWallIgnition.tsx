'use client';

import { useEffect, useState } from 'react';
import { usePitWallStore } from '@/store/usePitWallStore';
import { HugoSignature, TopographicLines } from '@/components/ui/TopographicLines';

export function PitWallIgnition() {
  const bootComplete = usePitWallStore((s) => s.bootComplete);
  const setBootComplete = usePitWallStore((s) => s.setBootComplete);

  const [progress, setProgress] = useState(0);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (bootComplete) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setBootComplete(true);
      return;
    }

    const durationMs = 1150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLifting(true);
        window.setTimeout(() => setBootComplete(true), 620);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [bootComplete, setBootComplete]);

  if (bootComplete) return null;

  return (
    <div
      className={`fixed inset-0 z-[130] flex flex-col justify-between overflow-hidden bg-volt px-6 py-8 text-obsidian transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-12 ${
        lifting ? '-translate-y-full' : 'translate-y-0'
      }`}
      role="status"
      aria-live="polite"
    >
      <TopographicLines variant="dark-on-volt" />

      <div className="relative z-10 flex items-center justify-between font-mono text-xs font-medium uppercase tracking-[0.2em]">
        <span>HUGO THIBAULT</span>
        <span>MADRID · MOTORSPORT & DATA</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center">
        <HugoSignature className="h-20 w-auto text-obsidian sm:h-28" />
      </div>

      <div className="relative z-10 flex items-end justify-between">
        <span className="font-serif text-2xl italic sm:text-3xl">
          On track &amp; off track
        </span>
        <span className="font-display text-7xl font-bold leading-none tracking-tighter tabular-telemetry sm:text-9xl">
          {String(progress).padStart(2, '0')}%
        </span>
      </div>
    </div>
  );
}
