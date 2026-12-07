import React from "react";

interface ChristmasGarlandStripProps {
  className?: string;
}

/**
 * Seamless, unified frosted winter garland with warm gold lights & cyan/purple/gold ornaments.
 * Uses an SVG <pattern> with fixed tile proportions so ornaments stay perfectly round
 * across all viewport widths (mobile to 4K) and complement Akirapa Company Purple (#76248a).
 */
export const ChristmasGarlandStrip: React.FC<ChristmasGarlandStripProps> = ({
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full h-7 overflow-hidden pointer-events-none select-none ${className}`}
    >
      <svg className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="xmasGarlandTile"
            width="140"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            {/* Soft frosted snow & silver-blue winter swag */}
            <path
              d="M0,4 Q35,19 70,5 Q105,19 140,4 L140,0 L0,0 Z"
              fill="#f8fafc"
              fillOpacity="0.92"
            />
            <path
              d="M0,3 Q35,16 70,4 Q105,16 140,3"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2"
            />
            {/* Gold wire */}
            <path
              d="M0,6 Q35,21 70,6 Q105,21 140,6"
              fill="none"
              stroke="#fde047"
              strokeWidth="1.4"
              strokeOpacity="0.95"
            />
            {/* Company Purple & Gold ornaments */}
            <circle cx="35" cy="19" r="5" fill="#76248a" stroke="#fde047" strokeWidth="1.2" />
            <circle cx="33.5" cy="17.5" r="1.4" fill="#ffffff" fillOpacity="0.8" />

            <circle cx="105" cy="19" r="5" fill="#40ddd3" stroke="#ffffff" strokeWidth="1.1" />
            <circle cx="103.5" cy="17.5" r="1.4" fill="#ffffff" fillOpacity="0.9" />

            {/* Warm glowing fairy bulbs */}
            <circle cx="16" cy="12" r="2.6" fill="#fef08a" />
            <circle cx="54" cy="12" r="2.6" fill="#ffffff" />
            <circle cx="70" cy="7" r="2.8" fill="#fef08a" />
            <circle cx="86" cy="12" r="2.6" fill="#ffffff" />
            <circle cx="124" cy="12" r="2.6" fill="#fef08a" />
          </pattern>
        </defs>
        <rect width="100%" height="28" fill="url(#xmasGarlandTile)" />
      </svg>
    </div>
  );
};
