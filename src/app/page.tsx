import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { PitWallIgnition } from '@/components/hud/PitWallIgnition';
import { PitWallHud } from '@/components/hud/PitWallHud';
import { MagneticCursor } from '@/components/ui/MagneticCursor';
import { HeroStickyStage } from '@/components/hugo/HeroStickyStage';
import { ManifestoAndCurvedTrack } from '@/components/hugo/ManifestoAndCurvedTrack';
import { SplitApertureAndCircuits } from '@/components/hugo/SplitApertureAndCircuits';
import { HonoursAndFooter } from '@/components/hugo/HonoursAndFooter';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <MagneticCursor />
      <PitWallIgnition />
      <PitWallHud />
      <main>
        <HeroStickyStage />
        <ManifestoAndCurvedTrack />
        <SplitApertureAndCircuits />
        <HonoursAndFooter />
      </main>
    </SmoothScrollProvider>
  );
}
