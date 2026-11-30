'use client';

interface TopographicLinesProps {
  theme?: 'cream' | 'olive' | 'lime';
  withBlobs?: boolean;
  className?: string;
}

/**
 * Exact replica of landonorris.com organic contour lines + floating soft olive-stone blobs.
 */
export function TopographicLines({
  theme = 'cream',
  withBlobs = false,
  className = '',
}: TopographicLinesProps) {
  const stroke =
    theme === 'cream'
      ? 'rgba(39, 41, 34, 0.11)'
      : theme === 'olive'
        ? 'rgba(246, 247, 241, 0.075)'
        : 'rgba(24, 25, 21, 0.14)';

  const blobFill =
    theme === 'cream'
      ? 'rgba(218, 222, 210, 0.52)'
      : 'rgba(59, 61, 53, 0.35)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 960"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {withBlobs && (
          <g className="animate-blob-float">
            <path
              d="M1110 215 C 1225 165, 1395 190, 1435 315 C 1475 440, 1345 555, 1210 535 C 1075 515, 1025 395, 1065 305 C 1085 258, 1065 235, 1110 215 Z"
              fill={blobFill}
            />
            <path
              d="M-30 660 C 65 595, 210 620, 235 725 C 260 830, 155 920, 35 900 C -85 880, -125 725, -30 660 Z"
              fill={blobFill}
            />
          </g>
        )}

        {/* Sweeping architectural topographic contours */}
        <path
          d="M 380 -40 C 310 120, 260 190, 345 310 C 430 430, 340 580, 245 710 C 150 840, 190 940, 230 1010"
          stroke={stroke}
          strokeWidth="1.25"
        />
        <path
          d="M 965 -30 C 895 110, 1065 215, 1165 350 C 1265 485, 1135 665, 1240 815 C 1310 915, 1395 935, 1465 965"
          stroke={stroke}
          strokeWidth="1.25"
        />
        <path
          d="M -60 265 C 85 215, 215 365, 195 515 C 175 665, 45 755, -75 815"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M 1115 65 C 1215 15, 1355 55, 1380 155 C 1405 255, 1285 325, 1185 295 C 1085 265, 1015 115, 1115 65 Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M 920 685 C 1015 615, 1175 645, 1210 755 C 1245 865, 1115 945, 995 915 C 875 885, 825 755, 920 685 Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

/**
 * Giant Diagonal Neon-Lime Brush Signature (exact visual counterpart to Lando's Hero-Marquee Rive signature).
 * Progress [0..1] scrubs stroke-dashoffset in real time!
 */
export function GiantBrushSignature({
  progress = 1,
  className = 'w-[620px] max-w-[88vw] h-auto',
}: {
  progress?: number;
  className?: string;
}) {
  const totalLen = 2200;
  const clamped = Math.max(0, Math.min(1, progress));
  const dashOffset = totalLen * (1 - clamped);

  return (
    <svg
      viewBox="0 0 760 520"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 495 36 L 245 478 M 115 388 C 265 268, 495 108, 595 118 C 668 126, 565 248, 365 342 C 215 412, 92 438, 104 412 C 118 382, 412 315, 648 242 M 208 468 L 578 272"
        stroke="#D2FF00"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: totalLen,
          strokeDashoffset: dashOffset,
        }}
      />
    </svg>
  );
}

/**
 * Slanted geometric HT Motorsport Monogram (counterpart to Lando's center LN4 mark).
 */
export function HTMonogram({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M 9 34 L 15 10 H 20 L 17.2 21 H 25.5 L 28.2 10 H 33.2 L 27.2 34 H 22.2 L 24.6 24.8 H 16.3 L 14 34 H 9 Z"
        fill="currentColor"
      />
      <path d="M 22 7 L 38 7 L 36.8 11.2 L 20.8 11.2 Z" fill="#D2FF00" />
    </svg>
  );
}

/**
 * Helmet & Laurel Crest Emblem (seen in Next Race card, Impact Manifesto, Menu & Footer notch).
 */
export function HelmetLaurelCrest({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 48" fill="none" className={className} aria-hidden="true">
      {/* Left Laurel */}
      <path
        d="M 24 41 C 13 36, 9 25, 13 13 C 15 8, 19 5, 23 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 12 28 L 17 25 M 11 21 L 16 19 M 14 14 L 19 13 M 17 35 L 21 31"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Right Laurel */}
      <path
        d="M 68 41 C 79 36, 83 25, 79 13 C 77 8, 73 5, 69 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 80 28 L 75 25 M 81 21 L 76 19 M 78 14 L 73 13 M 75 35 L 71 31"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Center F1 Helmet Silhouette */}
      <path
        d="M 33 27 C 33 16, 40 10, 48 11 C 55 12, 59 17, 60 24 L 59 33 C 54 36, 39 36, 34 33 Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M 38 21 H 59 L 58 27 H 39 Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

/**
 * Wavy Neon-Lime Menu Strike/Underline (exact match to HOME wavy line in Lando's menu).
 */
export function WavyLimeLine({ className = 'w-full h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 22"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 2 11 H 68 C 78 11, 82 3, 94 3 C 106 3, 110 19, 124 19 C 138 19, 144 5, 158 5 C 170 5, 174 11, 186 11 H 278"
        stroke="#D2FF00"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
