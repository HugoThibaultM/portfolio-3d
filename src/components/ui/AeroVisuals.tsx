'use client';

interface LaminarStreamlinesProps {
  theme?: 'glacier' | 'midnight' | 'signal';
  className?: string;
}

/**
 * Original Hugo Thibault background visual language:
 * Laminar CFD aerodynamic wind-tunnel streamlines & telemetry iso-pressures
 * (distinct from Lando Norris's topographic map blobs).
 */
export function LaminarStreamlines({
  theme = 'glacier',
  className = '',
}: LaminarStreamlinesProps) {
  const mainStroke =
    theme === 'glacier'
      ? 'rgba(18, 21, 28, 0.08)'
      : theme === 'midnight'
        ? 'rgba(56, 189, 248, 0.12)'
        : 'rgba(13, 16, 23, 0.14)';

  const accentStroke =
    theme === 'glacier'
      ? 'rgba(255, 77, 0, 0.18)'
      : theme === 'midnight'
        ? 'rgba(255, 77, 0, 0.22)'
        : 'rgba(244, 245, 247, 0.28)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full animate-wave-drift"
      >
        {/* Laminar high-speed aero stream curves */}
        <path
          d="M -80 180 C 260 175, 480 95, 740 120 C 1020 145, 1180 265, 1520 245"
          stroke={mainStroke}
          strokeWidth="1.2"
        />
        <path
          d="M -80 235 C 280 230, 490 155, 755 180 C 1040 205, 1190 320, 1520 298"
          stroke={accentStroke}
          strokeWidth="1.4"
        />
        <path
          d="M -80 295 C 295 290, 505 225, 775 248 C 1060 272, 1210 385, 1520 365"
          stroke={mainStroke}
          strokeWidth="1.1"
        />
        <path
          d="M -80 565 C 260 555, 470 465, 735 490 C 1020 518, 1195 625, 1520 595"
          stroke={mainStroke}
          strokeWidth="1.2"
        />
        <path
          d="M -80 625 C 285 615, 495 530, 760 558 C 1035 585, 1205 685, 1520 658"
          stroke={accentStroke}
          strokeWidth="1.3"
          strokeDasharray="8 8"
        />
        <path
          d="M -80 688 C 305 678, 520 605, 785 628 C 1055 652, 1220 745, 1520 722"
          stroke={mainStroke}
          strokeWidth="1.1"
        />

        {/* Subtle telemetry calibration crosshairs */}
        <g stroke={mainStroke} strokeWidth="1">
          <path d="M 180 140 V 164 M 168 152 H 192" />
          <path d="M 1240 210 V 234 M 1228 222 H 1252" />
          <path d="M 1180 710 V 734 M 1168 722 H 1192" />
          <path d="M 240 730 V 754 M 228 742 H 252" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Original Swiss-Racing Brand Emblem for Hugo Thibault: HT°24
 * (Initials + 24 Hours of Daytona Winner signature badge).
 */
export function HT24Mark({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 font-display font-extrabold tracking-tight ${className}`}>
      <span className="inline-flex h-8 items-center rounded-md bg-signal px-2 text-xs text-glacier">
        HT
      </span>
      <span className="font-mono text-[11px] font-bold tracking-[0.14em]">
        °24
      </span>
    </div>
  );
}

/**
 * Animated Telemetry Apex Pulse Signature (replaces Lando's handwritten brush doodle with
 * a high-precision motorsport telemetry trace that scrubs dynamically with scroll!).
 */
export function TelemetryApexTrace({
  progress = 1,
  className = 'w-[640px] max-w-[90vw] h-auto',
}: {
  progress?: number;
  className?: string;
}) {
  const totalLen = 1900;
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <svg viewBox="0 0 840 260" fill="none" className={className} aria-hidden="true">
      {/* Arctic Ice Reference Baseline */}
      <path
        d="M 10 190 L 140 190 C 210 190, 240 60, 320 60 C 390 60, 420 210, 500 210 C 570 210, 620 40, 710 40 L 830 40"
        stroke="#38BDF8"
        strokeWidth="2.5"
        strokeOpacity="0.45"
        strokeDasharray="6 6"
      />
      {/* Signal Orange Live Optimized Trace */}
      <path
        d="M 10 178 L 155 178 C 225 178, 255 34, 335 34 C 405 34, 435 192, 515 192 C 585 192, 635 22, 725 22 L 830 22"
        stroke="#FF4D00"
        strokeWidth="5"
        strokeLinecap="round"
        style={{
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen * (1 - clamped),
        }}
      />
    </svg>
  );
}
