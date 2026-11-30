import { getGPUTier } from 'detect-gpu';

export type QualityTier = 'high' | 'medium' | 'low';

export interface QualityProfile {
  tier: QualityTier;
  dpr: [number, number];
  particleCount: number;
  ribbonCount: number;
  enableBloom: boolean;
}

export const QUALITY_PROFILES: Record<QualityTier, QualityProfile> = {
  high: {
    tier: 'high',
    dpr: [1, 2],
    particleCount: 16000,
    ribbonCount: 56,
    enableBloom: true,
  },
  medium: {
    tier: 'medium',
    dpr: [1, 1.5],
    particleCount: 8500,
    ribbonCount: 36,
    enableBloom: true,
  },
  low: {
    tier: 'low',
    dpr: [1, 1.2],
    particleCount: 3200,
    ribbonCount: 20,
    enableBloom: false,
  },
};

export async function detectOptimalQuality(): Promise<QualityProfile> {
  if (typeof window === 'undefined') return QUALITY_PROFILES.medium;

  const isMobileViewport = window.innerWidth < 768;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    return QUALITY_PROFILES.low;
  }

  try {
    const gpu = await getGPUTier();
    if (gpu.isMobile || isMobileViewport) {
      return gpu.tier >= 3 ? QUALITY_PROFILES.medium : QUALITY_PROFILES.low;
    }
    if (gpu.tier >= 3) return QUALITY_PROFILES.high;
    if (gpu.tier === 2) return QUALITY_PROFILES.medium;
    return QUALITY_PROFILES.low;
  } catch {
    return isMobileViewport ? QUALITY_PROFILES.low : QUALITY_PROFILES.medium;
  }
}
