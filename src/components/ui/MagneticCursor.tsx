'use client';

import { useEffect, useRef, useState } from 'react';

export function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-ready');

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      if (coordsRef.current) {
        const nx = ((mouseX / window.innerWidth) * 2 - 1).toFixed(2);
        const ny = (-(mouseY / window.innerHeight) * 2 + 1).toFixed(2);
        coordsRef.current.textContent = `${nx}:${ny}`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, select, [data-cursor="interactive"]')
      );
      setHovered(isInteractive);
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-ready');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] hidden md:block" aria-hidden="true">
      {/* Precision center laser dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-papaya shadow-[0_0_12px_#FF5500] will-change-transform"
      />

      {/* LiDAR outer reticle */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
      >
        <div
          className={`-ml-5 -mt-5 flex h-10 w-10 items-center justify-center border transition-all duration-200 ${
            hovered
              ? 'scale-125 border-papaya/80 bg-papaya/10 rotate-45'
              : pressed
                ? 'scale-90 border-lidar/80 bg-lidar/10'
                : 'scale-100 border-white/25 bg-transparent'
          }`}
        >
          <span className="h-1 w-1 bg-lidar/70 opacity-60" />
        </div>
        <span
          ref={coordsRef}
          className={`ml-6 -mt-2 block font-mono text-[9px] tracking-widest text-titanium-400/75 tabular-telemetry transition-opacity duration-200 ${
            hovered ? 'opacity-100 text-papaya' : 'opacity-65'
          }`}
        >
          0.00:0.00
        </span>
      </div>
    </div>
  );
}
