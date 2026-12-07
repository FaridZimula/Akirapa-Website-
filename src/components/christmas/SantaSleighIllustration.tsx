import React from "react";

interface SantaSleighIllustrationProps {
  className?: string;
}

/**
 * Unified editorial vector illustration of Santa Claus in his sleigh with Rudolph
 * and sparkling stars. Single cohesive SVG so shapes never detach or distort.
 */
export const SantaSleighIllustration: React.FC<SantaSleighIllustrationProps> = ({
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none animate-sleigh-glide ${className}`}
    >
      <svg
        viewBox="0 0 360 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_6px_14px_rgba(0,0,0,0.16)]"
      >
        {/* Golden Stardust Magic Trail */}
        <path
          d="M12 88 C60 95, 110 82, 165 86"
          stroke="url(#magicTrail)"
          strokeWidth="2.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="84" r="2.2" fill="#fde047" />
        <circle cx="48" cy="92" r="1.8" fill="#ffffff" />
        <circle cx="74" cy="80" r="2.5" fill="#fde047" />
        <circle cx="102" cy="89" r="1.6" fill="#fef08a" />
        {/* Twinkling Stars */}
        <path d="M52 24 L54 29 L59 31 L54 33 L52 38 L50 33 L45 31 L50 29 Z" fill="#fde047" />
        <path d="M172 16 L173.8 20 L178 21.8 L173.8 23.6 L172 28 L170.2 23.6 L166 21.8 L170.2 20 Z" fill="#fef08a" />
        <path d="M322 18 L323.5 22 L327.5 23.5 L323.5 25 L322 29 L320.5 25 L316.5 23.5 L320.5 22 Z" fill="#fde047" />

        {/* === SANTA & SLEIGH GROUP === */}
        {/* Gift Sack in Sleigh */}
        <path
          d="M78 52 C74 42, 86 35, 96 42 C104 48, 102 64, 96 70 L76 70 Z"
          fill="#15803d"
        />
        <rect x="82" y="37" width="12" height="9" rx="2" fill="#f59e0b" />
        <path d="M88 37 V46 M82 41.5 H94" stroke="#ffffff" strokeWidth="1.5" />

        {/* Santa Body */}
        <path
          d="M106 46 C106 38, 128 38, 130 50 L132 68 L102 68 Z"
          fill="#dc2626"
        />
        {/* Santa White Trim Coat */}
        <rect x="103" y="62" width="29" height="5" rx="2.5" fill="#ffffff" />
        {/* Santa Belt */}
        <rect x="104" y="55" width="27" height="4" fill="#1f2937" />
        <rect x="115" y="54" width="6" height="6" rx="1" fill="#fbbf24" />
        {/* Santa Waving Arm */}
        <path
          d="M126 48 L142 36"
          stroke="#dc2626"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="143" cy="35" r="3.5" fill="#ffffff" />
        {/* Santa Head & Beard */}
        <circle cx="117" cy="34" r="8" fill="#fed7aa" />
        <path
          d="M109 36 C109 45, 125 45, 125 36 C122 39, 112 39, 109 36 Z"
          fill="#ffffff"
        />
        {/* Santa Hat */}
        <path
          d="M108 30 C110 19, 124 18, 128 28 L108 30 Z"
          fill="#dc2626"
        />
        <path d="M126 22 L133 25" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <rect x="107" y="28" width="20" height="4.5" rx="2.2" fill="#ffffff" />
        <circle cx="134" cy="26" r="3" fill="#ffffff" />

        {/* Sleigh Body */}
        <path
          d="M66 64 C66 64, 72 84, 96 84 H140 C150 84, 156 76, 152 68 C148 62, 138 64, 134 68 H82 L74 58 C70 55, 65 59, 66 64 Z"
          fill="#b91c1c"
          stroke="#fde047"
          strokeWidth="2"
        />
        {/* Sleigh Gold Trim & Runners */}
        <path
          d="M62 94 H152 C160 94, 166 88, 162 82"
          stroke="#fbbf24"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path d="M84 84 L80 94 M134 84 L138 94" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

        {/* Reins connecting Sleigh to Reindeer */}
        <path
          d="M148 70 Q195 76 250 54"
          stroke="#fde047"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* === REINDEER (RUDOLPH) === */}
        {/* Back Legs */}
        <path d="M236 74 L224 90" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M242 74 L236 92" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        {/* Front Legs */}
        <path d="M266 72 L278 86" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M270 70 L288 80" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        {/* Reindeer Torso */}
        <ellipse cx="253" cy="67" rx="21" ry="11" transform="rotate(-8 253 67)" fill="#b45309" />
        {/* White Tail */}
        <circle cx="231" cy="64" r="3.5" fill="#fef3c7" />
        {/* Reindeer Neck & Head */}
        <path
          d="M266 62 L276 44 L290 48 C293 50, 293 55, 288 57 L276 58 L272 68 Z"
          fill="#b45309"
        />
        {/* Festive Red Collar with Gold Bell */}
        <path d="M266 58 L276 64" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <circle cx="274" cy="65" r="2.8" fill="#fbbf24" />
        {/* Antlers */}
        <path
          d="M277 44 L272 30 M274 36 L267 34 M275 39 L282 33"
          stroke="#fef3c7"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M281 45 L283 29 M282 36 L289 33"
          stroke="#fef3c7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Rudolph's Bright Red Nose */}
        <circle cx="292" cy="52" r="3.8" fill="#ef4444" />
        <circle cx="292" cy="52" r="6.5" fill="#ef4444" fillOpacity="0.28" />
        {/* Reindeer Eye */}
        <circle cx="282" cy="49" r="1.4" fill="#1f2937" />

        <defs>
          <linearGradient id="magicTrail" x1="12" y1="88" x2="165" y2="86" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fde047" stopOpacity="0" />
            <stop offset="1" stopColor="#fde047" stopOpacity="0.9" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
