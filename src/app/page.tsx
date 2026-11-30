import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { PitWallIgnition } from '@/components/hud/PitWallIgnition';
import { PitWallHud } from '@/components/hud/PitWallHud';
import { MagneticCursor } from '@/components/ui/MagneticCursor';
import { HeroStickyStage } from '@/components/lando/HeroStickyStage';
import { ImpactAndHorizontalGallery } from '@/components/lando/ImpactAndHorizontalGallery';
import { TrackPortalAndHall } from '@/components/lando/TrackPortalAndHall';
import { EcosystemFanAndFooter } from '@/components/lando/EcosystemFanAndFooter';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <MagneticCursor />
      <PitWallIgnition />
      <PitWallHud />
      <main>
        <HeroStickyStage />
        <ImpactAndHorizontalGallery />
        <TrackPortalAndHall />
        <EcosystemFanAndFooter />
      </main>
    </SmoothScrollProvider>
  );
}
