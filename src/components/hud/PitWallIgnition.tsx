'use client';

import { useEffect, useState } from 'react';
import { usePitWallStore } from '@/store/usePitWallStore';
import { HT24Mark } from '@/components/ui/AeroVisuals';

/**
 * Original Hugo Thibault Dual-Shutter Wind-Tunnel Preloader:
 * Two midnight-carbon blast doors with a live Signal Orange telemetry seam
 * that split vertically open upon 100% calibration.
 */
export function PitWallIgnition() {
  const bootComplete = usePitWallStore((s) => s.bootComplete);
  const setBootComplete = usePitWallStore((s) => s.setBootComplete);

  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);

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
        setOpening(true);
        window.setTimeout(() => setBootComplete(true), 680);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [bootComplete, setBootComplete]);

  if (bootComplete) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[140] overflow-hidden"
      role="status"
      aria-live="polite"
    >
      {/* Top Blast Door */}
      <div
        className={`absolute inset-x-0 top-0 flex h-1/2 flex-col justify-between bg-midnight px-6 pt-8 pb-6 text-glacier transition-transform duration-700 ease-expo sm:px-12 ${
          opening ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-glacier/60">
          <HT24Mark className="text-glacier" />
          <span>MADRID // 40.4168° N</span>
        </div>

        <div className="flex items-end justify-between">
          <span className="font-serif text-2xl italic text-arctic sm:text-3xl">
            Telemetry &amp; Data Systems
          </span>
          <span className="font-display text-6xl font-extrabold leading-none tracking-tight tabular-telemetry sm:text-8xl">
            {String(progress).padStart(3, '0')}
            <span className="text-signal">%</span>
          </span>
        </div>
      </div>

      {/* Center Signal Orange Horizon Telemetry Seam */}
      <div
        className={`absolute inset-x-0 top-1/2 z-10 h-[2px] -translate-y-1/2 bg-white/10 transition-opacity duration-300 ${
          opening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className="h-full bg-gradient-to-r from-arctic via-signal to-signal-glow shadow-[0_0_24px_#FF4D00]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Bottom Blast Door */}
      <div
        className={`absolute inset-x-0 bottom-0 flex h-1/2 flex-col justify-between bg-midnight px-6 pb-8 pt-6 text-glacier transition-transform duration-700 ease-expo sm:px-12 ${
          opening ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-glacier/50">
          <span>60 HZ SYNC · ORANGE CX · 24H DAYTONA</span>
          <span className="text-signal">WIND-TUNNEL ARMED</span>
        </div>

        <div className="flex items-center justify-between font-display text-xs font-bold uppercase tracking-[0.22em] text-glacier/80">
          <span>HUGO THIBAULT</span>
          <span>ES · EN · FR</span>
        </div>
      </div>
    </div>
  );
}
