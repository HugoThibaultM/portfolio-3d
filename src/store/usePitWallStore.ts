import { create } from 'zustand';

export type Locale = 'es' | 'en' | 'fr';

export type NavTheme = 'dark-ink' | 'light-cream';

export type TrackMode = 'on-track' | 'off-track';

export type SectorId =
  | 'hero'
  | 'about'
  | 'sim-to-real'
  | 'telemetry'
  | 'experience'
  | 'stack'
  | 'achievements'
  | 'contact';

export type TrackSessionId = 'jarama' | 'silverstone' | 'ivalo' | 'monaco';

interface PitWallState {
  locale: Locale;
  navTheme: NavTheme;
  trackMode: TrackMode;
  bootComplete: boolean;
  audioEnabled: boolean;
  activeSector: SectorId;
  activeTrackId: TrackSessionId;
  scrollProgress: number;
  scrollVelocityKmh: number;
  scrollGForce: number;
  fps: number;

  setLocale: (locale: Locale) => void;
  setNavTheme: (theme: NavTheme) => void;
  setTrackMode: (mode: TrackMode) => void;
  setBootComplete: (ready: boolean) => void;
  toggleAudio: () => void;
  setActiveSector: (sector: SectorId) => void;
  setActiveTrackId: (trackId: TrackSessionId) => void;
  setTelemetryMetrics: (metrics: {
    scrollProgress?: number;
    scrollVelocityKmh?: number;
    scrollGForce?: number;
    fps?: number;
  }) => void;
}

export const usePitWallStore = create<PitWallState>((set) => ({
  locale: 'es',
  navTheme: 'dark-ink',
  trackMode: 'on-track',
  bootComplete: false,
  audioEnabled: false,
  activeSector: 'hero',
  activeTrackId: 'jarama',
  scrollProgress: 0,
  scrollVelocityKmh: 0,
  scrollGForce: 0,
  fps: 60,

  setLocale: (locale) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('ht-pitwall-locale', locale);
        document.documentElement.lang = locale;
      } catch {
        // Ignore storage errors
      }
    }
    set({ locale });
  },

  setNavTheme: (navTheme) => set({ navTheme }),

  setTrackMode: (trackMode) => set({ trackMode }),

  setBootComplete: (bootComplete) => set({ bootComplete }),

  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),

  setActiveSector: (activeSector) => set({ activeSector }),

  setActiveTrackId: (activeTrackId) => set({ activeTrackId }),

  setTelemetryMetrics: (metrics) => set((state) => ({ ...state, ...metrics })),
}));
