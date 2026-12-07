import React from "react";

interface ChristmasTreeGiftProps {
  className?: string;
}

/**
 * Cohesive vector Christmas tree with glowing gold star, ornaments, garlands,
 * and wrapped holiday gifts at the base.
 */
export const ChristmasTreeGiftIllustration: React.FC<ChristmasTreeGiftProps> = ({
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 180 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_8px_16px_rgba(0,0,0,0.16)]"
      >
        {/* Snow patch beneath tree */}
        <ellipse cx="90" cy="186" rx="74" ry="10" fill="#ffffff" fillOpacity="0.9" />

        {/* Trunk */}
        <rect x="81" y="156" width="18" height="26" rx="3" fill="#78350f" />

        {/* Tree Tiers (Crisp Layered Pine Green) */}
        <path d="M90 66 L32 160 H148 Z" fill="#14532d" />
        <path d="M90 42 L42 124 H138 Z" fill="#15803d" />
        <path d="M90 22 L54 88 H126 Z" fill="#16a34a" />

        {/* Snow Tips on Branches */}
        <path
          d="M90 22 L77 46 Q83 50 90 45 Q97 50 103 46 Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />

        {/* Gold Garland Ribbons */}
        <path
          d="M66 72 Q90 86 114 72"
          stroke="#fde047"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M52 108 Q90 126 128 108"
          stroke="#fde047"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M42 144 Q90 162 138 144"
          stroke="#fde047"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Ornaments */}
        <circle cx="80" cy="64" r="4.5" fill="#dc2626" stroke="#fde047" strokeWidth="1" />
        <circle cx="102" cy="70" r="4.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
        <circle cx="68" cy="100" r="5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
        <circle cx="94" cy="104" r="5.5" fill="#dc2626" stroke="#fde047" strokeWidth="1" />
        <circle cx="114" cy="96" r="4.5" fill="#ffffff" stroke="#fde047" strokeWidth="1" />
        <circle cx="58" cy="136" r="5.5" fill="#dc2626" stroke="#fde047" strokeWidth="1" />
        <circle cx="88" cy="142" r="5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
        <circle cx="118" cy="138" r="5.5" fill="#dc2626" stroke="#fde047" strokeWidth="1" />

        {/* Topper Golden Star */}
        <path
          d="M90 4 L94.2 14.5 L105.5 15.2 L96.8 22.5 L99.6 33.5 L90 27.4 L80.4 33.5 L83.2 22.5 L74.5 15.2 L85.8 14.5 Z"
          fill="#fde047"
          stroke="#f59e0b"
          strokeWidth="1.2"
        />

        {/* Gift Box Left (Red + Gold Ribbon) */}
        <rect x="40" y="160" width="28" height="22" rx="3" fill="#dc2626" />
        <rect x="38" y="157" width="32" height="6" rx="2" fill="#b91c1c" />
        <rect x="51.5" y="157" width="5" height="25" fill="#fde047" />
        <rect x="40" y="169" width="28" height="4" fill="#fde047" />

        {/* Gift Box Right (Gold + Red Ribbon) */}
        <rect x="112" y="164" width="26" height="18" rx="3" fill="#f59e0b" />
        <rect x="110" y="161" width="30" height="5" rx="2" fill="#d97706" />
        <rect x="122.5" y="161" width="5" height="21" fill="#dc2626" />
        <rect x="112" y="171" width="26" height="3.5" fill="#dc2626" />
      </svg>
    </div>
  );
};
