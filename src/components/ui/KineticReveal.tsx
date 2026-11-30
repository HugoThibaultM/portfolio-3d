'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface KineticHeadlineProps {
  eyebrow: string;
  title: string;
  accent?: 'papaya' | 'lidar';
}

export function KineticHeadline({
  eyebrow,
  title,
  accent = 'papaya',
}: KineticHeadlineProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kinetic-eyebrow',
        { opacity: 0, x: -16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
          },
        }
      );

      gsap.fromTo(
        '.kinetic-title-inner',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
          },
        }
      );

      gsap.fromTo(
        '.kinetic-laser-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="mb-12">
      <div
        className={`kinetic-eyebrow font-mono text-xs uppercase tracking-[0.24em] ${
          accent === 'papaya' ? 'text-papaya' : 'text-lidar'
        }`}
      >
        {eyebrow}
      </div>

      <div className="mt-2 overflow-hidden py-1">
        <h2 className="kinetic-title-inner max-w-3xl font-display text-3xl font-bold tracking-tight text-titanium-100 sm:text-5xl">
          {title}
        </h2>
      </div>

      <div
        className={`kinetic-laser-rule mt-4 h-[1px] w-28 origin-left ${
          accent === 'papaya'
            ? 'bg-gradient-to-r from-papaya to-transparent'
            : 'bg-gradient-to-r from-lidar to-transparent'
        }`}
      />
    </div>
  );
}

interface TelemetryStoryBlockProps {
  paragraphs: string[];
  tags: string[];
}

export function TelemetryStoryBlock({ paragraphs, tags }: TelemetryStoryBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.story-node');
      items.forEach((node) => {
        const bar = node.querySelector('.story-bar-fill');
        gsap.fromTo(
          node,
          { opacity: 0.28, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 84%',
              end: 'top 48%',
              scrub: 0.4,
            },
          }
        );

        if (bar) {
          gsap.fromTo(
            bar,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: node,
                start: 'top 82%',
                end: 'bottom 58%',
                scrub: 0.4,
              },
            }
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-7">
      {paragraphs.map((text, idx) => (
        <div key={idx} className="story-node relative pl-6">
          {/* Vertical scroll-illuminated laser rail */}
          <div className="absolute bottom-0 left-0 top-1 w-[2px] bg-white/[0.08]">
            <div className="story-bar-fill h-full w-full origin-top bg-gradient-to-b from-papaya to-lidar" />
          </div>

          <div className="mb-1.5 font-mono text-[10px] tracking-[0.22em] text-papaya/90">
            {tags[idx] ?? `0${idx + 1} // TELEMETRY LOG`}
          </div>

          <p className="text-base leading-relaxed text-titanium-200 sm:text-[17px]">
            {text}
          </p>
        </div>
      ))}
    </div>
  );
}
