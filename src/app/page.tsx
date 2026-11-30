import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { PitWallIgnition } from '@/components/hud/PitWallIgnition';
import { PitWallHud } from '@/components/hud/PitWallHud';
import { PitWallShell } from '@/components/sections/PitWallShell';
import { MagneticCursor } from '@/components/ui/MagneticCursor';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <MagneticCursor />
      <PitWallIgnition />
      <PitWallHud />
      <main>
        <PitWallShell />
      </main>
    </SmoothScrollProvider>
  );
}
