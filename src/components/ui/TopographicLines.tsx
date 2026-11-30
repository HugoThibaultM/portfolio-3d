'use client';

interface TopographicLinesProps {
  variant?: 'volt-subtle' | 'dark-on-bone' | 'dark-on-volt';
  className?: string;
}

/**
 * Fluid organic topographic contour artwork inspired by Lando Norris's signature helmet & OFF+BRAND web identity.
 */
export function TopographicLines({
  variant = 'volt-subtle',
  className = '',
}: TopographicLinesProps) {
  const strokeColor =
    variant === 'volt-subtle'
      ? 'rgba(210, 255, 0, 0.11)'
      : variant === 'dark-on-bone'
        ? 'rgba(17, 17, 18, 0.065)'
        : 'rgba(17, 17, 18, 0.12)';

  const secondaryStroke =
    variant === 'volt-subtle'
      ? 'rgba(243, 243, 238, 0.045)'
      : variant === 'dark-on-bone'
        ? 'rgba(17, 17, 18, 0.04)'
        : 'rgba(17, 17, 18, 0.08)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full animate-topo-drift"
      >
        {/* Outer sweeping contour waves */}
        <path
          d="M-120 140 C 180 40, 420 290, 740 190 C 1060 90, 1240 -30, 1560 120"
          stroke={strokeColor}
          strokeWidth="1.4"
        />
        <path
          d="M-140 210 C 190 105, 430 355, 760 250 C 1090 145, 1260 35, 1580 185"
          stroke={secondaryStroke}
          strokeWidth="1.2"
        />
        <path
          d="M-110 290 C 210 185, 455 430, 785 315 C 1115 200, 1280 110, 1570 265"
          stroke={strokeColor}
          strokeWidth="1.4"
        />
        <path
          d="M-90 380 C 240 280, 470 515, 815 395 C 1150 280, 1295 205, 1590 355"
          stroke={secondaryStroke}
          strokeWidth="1.1"
        />
        <path
          d="M-130 510 C 210 420, 490 650, 845 520 C 1185 395, 1310 340, 1580 485"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d="M-100 625 C 240 545, 520 760, 875 635 C 1205 515, 1335 465, 1590 605"
          stroke={secondaryStroke}
          strokeWidth="1.2"
        />
        <path
          d="M-80 745 C 275 675, 555 865, 910 745 C 1225 635, 1365 595, 1600 725"
          stroke={strokeColor}
          strokeWidth="1.3"
        />

        {/* Organic closed topographic elevation islands (Right-upper lobe) */}
        <path
          d="M980 185 C 1095 125, 1265 155, 1305 265 C 1345 375, 1215 465, 1085 435 C 955 405, 865 245, 980 185 Z"
          stroke={strokeColor}
          strokeWidth="1.3"
        />
        <path
          d="M1025 220 C 1110 175, 1230 198, 1258 278 C 1286 358, 1192 422, 1096 400 C 1000 378, 940 265, 1025 220 Z"
          stroke={secondaryStroke}
          strokeWidth="1.1"
        />
        <path
          d="M1070 255 C 1125 226, 1195 240, 1212 290 C 1229 340, 1170 380, 1110 366 C 1050 352, 1015 284, 1070 255 Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />

        {/* Organic closed topographic island (Bottom-left lobe) */}
        <path
          d="M135 560 C 255 495, 435 540, 465 655 C 495 770, 355 855, 215 820 C 75 785, 15 625, 135 560 Z"
          stroke={secondaryStroke}
          strokeWidth="1.2"
        />
        <path
          d="M185 602 C 270 556, 392 588, 412 668 C 432 748, 336 806, 238 782 C 140 758, 100 648, 185 602 Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export function HugoSignature({ className = 'h-10 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 290 84"
      fill="none"
      className={className}
      aria-label="Hugo Thibault signature"
    >
      <path
        d="M18 62 C 26 36, 38 14, 42 12 C 44 12, 34 48, 32 64 C 31 50, 52 36, 66 34 C 72 33, 66 56, 74 58 C 84 60, 96 42, 104 38 C 108 36, 104 54, 114 55 C 126 56, 142 36, 148 42 C 154 48, 140 74, 126 74 C 116 74, 124 54, 158 42 C 186 32, 206 16, 214 12 C 208 26, 198 52, 198 58 C 198 62, 218 44, 232 44 C 244 44, 246 54, 262 48 C 270 45, 278 40, 284 36"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-signature"
      />
      <path
        d="M174 26 L 238 20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        className="animate-signature"
      />
    </svg>
  );
}
