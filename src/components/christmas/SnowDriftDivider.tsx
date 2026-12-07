import React from "react";

interface SnowDriftDividerProps {
  fillColor?: string;
  className?: string;
}

/**
 * Clean, bright layered snowdrift wave for seamless transitions from festive
 * red hero/CTA banners into crisp white page sections.
 */
export const SnowDriftDivider: React.FC<SnowDriftDividerProps> = ({
  fillColor = "#ffffff",
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none -mb-px ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 md:h-16 block"
      >
        {/* Back soft icy-blue drift */}
        <path
          d="M0,36 C240,68 480,10 720,38 C960,66 1200,14 1440,38 L1440,72 L0,72 Z"
          fill="#e0f2fe"
          fillOpacity="0.7"
        />
        {/* Front pure snow white drift */}
        <path
          d="M0,48 C280,18 520,68 820,42 C1080,20 1280,58 1440,44 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
};
