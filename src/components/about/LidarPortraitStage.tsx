'use client';

import dynamic from 'next/dynamic';

const LidarPortraitScanner = dynamic(
  () =>
    import('./LidarPortraitScanner').then((mod) => mod.LidarPortraitScanner),
  {
    ssr: false,
    loading: () => (
      <div className="pit-panel flex h-[370px] items-center justify-center font-mono text-xs tracking-widest text-lidar">
        INITIALIZING VOLUMETRIC LIDAR...
      </div>
    ),
  }
);

export function LidarPortraitStage() {
  return <LidarPortraitScanner />;
}
