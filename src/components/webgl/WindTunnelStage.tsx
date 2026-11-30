'use client';

import dynamic from 'next/dynamic';

const WindTunnelCanvas = dynamic(
  () => import('./WindTunnelCanvas').then((mod) => mod.WindTunnelCanvas),
  { ssr: false }
);

export function WindTunnelStage() {
  return <WindTunnelCanvas />;
}
