import React from "react";

interface FestiveCornerFlourishProps {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  variant?: "gold" | "frost" | "evergreen";
  className?: string;
}

const VARIANT_COLORS = {
  gold: {
    primary: "#f3d98b",
    secondary: "#d4af37",
    accent: "#40ddd3",
  },
  frost: {
    primary: "#e6faf8",
    secondary: "#40ddd3",
    accent: "#f3d98b",
  },
  evergreen: {
    primary: "#14533c",
    secondary: "#d4af37",
    accent: "#991b32",
  },
};

const POSITION_CLASSES = {
  "top-right": "top-0 right-0",
  "top-left": "top-0 left-0 -scale-x-100",
  "bottom-right": "bottom-0 right-0 -scale-y-100",
  "bottom-left": "bottom-0 left-0 -scale-x-100 -scale-y-100",
};

export const FestiveCornerFlourish: React.FC<FestiveCornerFlourishProps> = ({
  position = "top-right",
  variant = "gold",
  className = "",
}) => {
  const colors = VARIANT_COLORS[variant];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-24 h-24 sm:w-32 sm:h-32 opacity-30 ${POSITION_CLASSES[position]} ${className}`}
    >
      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
        {/* Delicate pine/botanical branch arc */}
        <path
          d="M118 4 C86 10, 62 28, 36 62"
          stroke={colors.secondary}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M116 24 C92 28, 72 44, 54 72"
          stroke={colors.primary}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />
        {/* Pine needles */}
        <path
          d="M96 12 L88 26 M82 20 L74 34 M68 30 L60 44 M54 42 L48 56 M106 8 L96 18 M92 14 L104 22 M76 24 L90 30 M62 36 L76 40"
          stroke={colors.primary}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* 8-point North Star */}
        <path
          d="M28 24 L30 30 L36 32 L30 34 L28 40 L26 34 L20 32 L26 30 Z"
          fill={colors.primary}
        />
        {/* Subtle ornament berries / sparkle dots */}
        <circle cx="94" cy="14" r="2.2" fill={colors.accent} />
        <circle cx="72" cy="30" r="1.8" fill={colors.primary} />
        <circle cx="52" cy="48" r="2" fill={colors.accent} />
        <circle cx="106" cy="28" r="1.5" fill={colors.primary} />
        <circle cx="16" cy="18" r="1.2" fill={colors.secondary} />
      </svg>
    </div>
  );
};
