'use client';

import { useEffect, useState } from 'react';
import { getDictionary } from '@/i18n';
import { usePitWallStore } from '@/store/usePitWallStore';

export function PitWallIgnition() {
  const locale = usePitWallStore((s) => s.locale);
  const bootComplete = usePitWallStore((s) => s.bootComplete);
  const setBootComplete = usePitWallStore((s) => s.setBootComplete);

  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  const dict = getDictionary(locale);

  useEffect(() => {
    if (bootComplete) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setBootComplete(true);
      return;
    }

    const durationMs = 1350;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out tachometer sweep
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        window.setTimeout(() => {
          setBootComplete(true);
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [bootComplete, setBootComplete]);

  if (bootComplete) return null;

  const stepIndex = Math.min(
    dict.ignition.steps.length - 1,
    Math.floor((progress / 100) * dict.ignition.steps.length)
  );

  return (
    <div
      className={`fixed inset-0 z-[110] flex flex-col justify-between bg-carbon-950 px-6 py-8 transition-all duration-500 sm:px-12 ${
        closing ? 'pointer-events-none scale-[1.03] opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
    >
      {/* Top calibration header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] tracking-[0.2em] text-titanium-400">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 animate-pulse bg-papaya shadow-[0_0_10px_#FF5500]" />
          <span>{dict.ignition.systemTitle}</span>
        </div>
        <span className="tabular-telemetry text-lidar">ACQ // 60.0 HZ</span>
      </div>

      {/* Center RPM / Sensor Tachometer */}
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-papaya">
            {dict.ignition.enterLabel}
          </span>
          <span className="font-display text-5xl font-bold tracking-tight text-titanium-100 tabular-telemetry sm:text-7xl">
            {String(progress).padStart(3, '0')}
            <span className="text-2xl text-papaya">%</span>
          </span>
        </div>

        {/* Segmented F1 shift-light bar */}
        <div
          className="grid gap-1 border border-white/10 bg-carbon-900/90 p-1.5"
          style={{ gridTemplateColumns: 'repeat(20, minmax(0, 1fr))' }}
        >
          {Array.from({ length: 20 }).map((_, idx) => {
            const threshold = (idx + 1) * 5;
            const active = progress >= threshold;
            const colorClass =
              idx < 10
                ? 'bg-telemetry-green shadow-[0_0_8px_#00FF88]'
                : idx < 16
                  ? 'bg-papaya shadow-[0_0_8px_#FF5500]'
                  : 'bg-lidar shadow-[0_0_10px_#00F0FF]';

            return (
              <div
                key={idx}
                className={`h-2.5 transition-all duration-75 ${
                  active ? colorClass : 'bg-white/[0.05]'
                }`}
              />
            );
          })}
        </div>

        {/* Diagnostic stream */}
        <div className="mt-5 space-y-1.5 font-mono text-[11px] tracking-wider">
          {dict.ignition.steps.map((line, i) => (
            <div
              key={line}
              className={`flex items-center justify-between transition-opacity duration-200 ${
                i <= stepIndex ? 'opacity-100' : 'opacity-20'
              }`}
            >
              <span className={i === stepIndex ? 'text-titanium-100' : 'text-titanium-400'}>
                {i < stepIndex ? '✓ ' : i === stepIndex ? '› ' : '· '}
                {line}
              </span>
              <span className="tabular-telemetry text-[10px] text-lidar">
                {i <= stepIndex ? 'OK' : 'WAIT'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom corner coordinates */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.2em] text-titanium-500">
        <span>HUGO THIBAULT // MADRID [40.4168° N, 3.7038° W]</span>
        <span>WEBGL PIPELINE READY</span>
      </div>
    </div>
  );
}
