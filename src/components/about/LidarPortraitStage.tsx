'use client';

import dynamic from 'next/dynamic';

const LidarPortraitScanner = dynamic(
  () =>
    import('./LidarPortraitScanner').then((mod) => mod.LidarPortraitScanner),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] items-center justify-center rounded-[24px] bg-obsidian-950 font-mono text-xs uppercase tracking-widest text-volt">
        Loading 3D Biometric Twin...
      </div>
    ),
  }
);

export function LidarPortraitStage() {
  return <LidarPortraitScanner />;
}
