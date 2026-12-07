import React from "react";

interface FairyLightsStrandProps {
  className?: string;
}

// Delicate champagne-gold, warm pearl, and winter-frost micro-lights
const LIGHT_BULBS = [
  { x: 3, y: 7, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "0s" },
  { x: 9, y: 11, color: "#ffffff", glow: "rgba(255,255,255,0.75)", delay: "0.4s" },
  { x: 15, y: 8, color: "#40ddd3", glow: "rgba(64,221,211,0.75)", delay: "0.8s" },
  { x: 21, y: 12, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "1.2s" },
  { x: 27, y: 8, color: "#f8b4c4", glow: "rgba(248,180,196,0.65)", delay: "1.6s" },
  { x: 33, y: 11, color: "#ffffff", glow: "rgba(255,255,255,0.75)", delay: "0.3s" },
  { x: 39, y: 7, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "0.9s" },
  { x: 45, y: 12, color: "#40ddd3", glow: "rgba(64,221,211,0.75)", delay: "1.4s" },
  { x: 51, y: 8, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "0.2s" },
  { x: 57, y: 11, color: "#ffffff", glow: "rgba(255,255,255,0.75)", delay: "1.1s" },
  { x: 63, y: 7, color: "#f8b4c4", glow: "rgba(248,180,196,0.65)", delay: "0.6s" },
  { x: 69, y: 12, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "1.5s" },
  { x: 75, y: 8, color: "#40ddd3", glow: "rgba(64,221,211,0.75)", delay: "0.1s" },
  { x: 81, y: 11, color: "#ffffff", glow: "rgba(255,255,255,0.75)", delay: "1.3s" },
  { x: 87, y: 7, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "0.7s" },
  { x: 93, y: 11, color: "#f8b4c4", glow: "rgba(248,180,196,0.65)", delay: "1.7s" },
  { x: 97, y: 8, color: "#f3d98b", glow: "rgba(243,217,139,0.75)", delay: "0.5s" },
];

export const FairyLightsStrand: React.FC<FairyLightsStrandProps> = ({ className = "" }) => {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-4 overflow-hidden pointer-events-none select-none ${className}`}
    >
      {/* Hairline gold filament wave */}
      <svg
        viewBox="0 0 1200 16"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,4 Q75,14 150,5 T300,6 T450,5 T600,6 T750,5 T900,6 T1050,5 T1200,4"
          fill="none"
          stroke="rgba(243, 217, 139, 0.38)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Glowing micro-bulbs */}
      {LIGHT_BULBS.map((bulb, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-fairy-twinkle"
          style={{
            left: `${bulb.x}%`,
            top: `${bulb.y}px`,
            width: "5px",
            height: "5px",
            backgroundColor: bulb.color,
            boxShadow: `0 0 8px 2px ${bulb.glow}`,
            animationDelay: bulb.delay,
          }}
        />
      ))}
    </div>
  );
};
