import type { SectorId, TrackSessionId } from '@/store/usePitWallStore';

export interface HighlightMetric {
  value: string;
  title: string;
  subtitle: string;
  accent: 'papaya' | 'lidar' | 'green';
}

export interface TrackSessionData {
  id: TrackSessionId;
  code: string;
  category: string;
  circuit: string;
  countryCode: string;
  headline: string;
  summary: string;
  specs: { label: string; value: string }[];
  deepDive: {
    badge: string;
    title: string;
    objectiveLabel: string;
    objective: string;
    findingLabel: string;
    finding: string;
    deltaHighlight: string;
  };
}

export interface TelemetryPresetInfo {
  id: 'jarama' | 'silverstone';
  tabLabel: string;
  baselineLabel: string;
  optimizedLabel: string;
  deltaBadge: string;
  apexSpeed: string;
  insights: { label: string; detail: string }[];
}

export interface AchievementItem {
  year: string;
  title: string;
  series: string;
  badge: string;
  atmosphere: 'daytona-night' | 'spa-rain' | 'f4-aero' | 'esports-lidar';
  description: string;
  extraPodia?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: { name: string; level: string; pct: number }[];
}

export interface Dictionary {
  meta: {
    roleBadge: string;
    availability: string;
  };
  nav: Record<SectorId, string> & {
    cta: string;
  };
  ignition: {
    systemTitle: string;
    steps: string[];
    enterLabel: string;
  };
  hud: {
    sectorLabel: string;
    velocityLabel: string;
    longitudinalG: string;
    renderFps: string;
    audioOn: string;
    audioOff: string;
    webglStandby: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: HighlightMetric[];
  };
  about: {
    chapter: string;
    title: string;
    paragraphs: string[];
    paragraphTags: string[];
    calloutTitle: string;
    calloutBody: string;
    consoleTitle: string;
    consoleStatus: string;
    runDiagnosticLabel: string;
    runningLabel: string;
    diagnosticOutput: {
      orange: string[];
      motorsport: string[];
      academic: string[];
    };
    lidarModule: {
      header: string;
      subHeader: string;
      modes: {
        lidar: string;
        thermal: string;
        contour: string;
      };
      slotHint: string;
      dragHint: string;
    };
  };
  simToReal: {
    chapter: string;
    title: string;
    subtitle: string;
    filterLabel: string;
    sessions: TrackSessionData[];
  };
  telemetryLab: {
    chapter: string;
    title: string;
    subtitle: string;
    stageNotice: string;
    presets: TelemetryPresetInfo[];
  };
  experience: {
    chapter: string;
    title: string;
    corporateLabel: string;
    orangeRole: {
      company: string;
      role: string;
      department: string;
      period: string;
      summary: string;
      bullets: string[];
    };
    projectsLabel: string;
    featuredProject: {
      title: string;
      subtitle: string;
      description: string;
      tags: string[];
      repoCta: string;
    };
  };
  stack: {
    chapter: string;
    title: string;
    groups: SkillGroup[];
  };
  achievements: {
    chapter: string;
    title: string;
    items: AchievementItem[];
  };
  contact: {
    chapter: string;
    title: string;
    subtitle: string;
    copyEmailLabel: string;
    copiedLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      successMessage: string;
    };
    footerNote: string;
  };
}
