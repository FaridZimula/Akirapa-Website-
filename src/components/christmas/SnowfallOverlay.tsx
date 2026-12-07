import React from "react";

interface SnowFlakeConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  isCrystal: boolean;
  tint: "white" | "gold" | "frost";
}

// Deterministic snowflake distribution so layout never flickers on re-render
const SNOWFLAKES: SnowFlakeConfig[] = [
  { id: 1, left: "3%", size: 10, duration: "16s", delay: "-2s", sway: "22px", opacity: 0.45, isCrystal: true, tint: "white" },
  { id: 2, left: "8%", size: 5, duration: "13s", delay: "-6s", sway: "-16px", opacity: 0.35, isCrystal: false, tint: "gold" },
  { id: 3, left: "13%", size: 8, duration: "19s", delay: "-9s", sway: "18px", opacity: 0.32, isCrystal: false, tint: "frost" },
  { id: 4, left: "18%", size: 12, duration: "21s", delay: "-4s", sway: "-24px", opacity: 0.4, isCrystal: true, tint: "white" },
  { id: 5, left: "24%", size: 4, duration: "14s", delay: "-11s", sway: "14px", opacity: 0.38, isCrystal: false, tint: "white" },
  { id: 6, left: "29%", size: 9, duration: "17s", delay: "-1s", sway: "-18px", opacity: 0.35, isCrystal: true, tint: "frost" },
  { id: 7, left: "35%", size: 5, duration: "15s", delay: "-7s", sway: "20px", opacity: 0.42, isCrystal: false, tint: "gold" },
  { id: 8, left: "41%", size: 11, duration: "22s", delay: "-13s", sway: "-22px", opacity: 0.36, isCrystal: true, tint: "white" },
  { id: 9, left: "47%", size: 4, duration: "12s", delay: "-5s", sway: "15px", opacity: 0.3, isCrystal: false, tint: "white" },
  { id: 10, left: "53%", size: 10, duration: "18s", delay: "-10s", sway: "-19px", opacity: 0.42, isCrystal: true, tint: "gold" },
  { id: 11, left: "58%", size: 5, duration: "14s", delay: "-3s", sway: "17px", opacity: 0.34, isCrystal: false, tint: "frost" },
  { id: 12, left: "64%", size: 12, duration: "20s", delay: "-15s", sway: "-25px", opacity: 0.44, isCrystal: true, tint: "white" },
  { id: 13, left: "69%", size: 4, duration: "13s", delay: "-8s", sway: "16px", opacity: 0.36, isCrystal: false, tint: "white" },
  { id: 14, left: "75%", size: 9, duration: "19s", delay: "-12s", sway: "-14px", opacity: 0.38, isCrystal: true, tint: "frost" },
  { id: 15, left: "80%", size: 5, duration: "15s", delay: "-2s", sway: "21px", opacity: 0.4, isCrystal: false, tint: "gold" },
  { id: 16, left: "86%", size: 11, duration: "21s", delay: "-14s", sway: "-20px", opacity: 0.45, isCrystal: true, tint: "white" },
  { id: 17, left: "91%", size: 4, duration: "14s", delay: "-6s", sway: "14px", opacity: 0.32, isCrystal: false, tint: "white" },
  { id: 18, left: "96%", size: 8, duration: "17s", delay: "-9s", sway: "-18px", opacity: 0.38, isCrystal: true, tint: "gold" },
  { id: 19, left: "21%", size: 6, duration: "16s", delay: "-16s", sway: "12px", opacity: 0.28, isCrystal: false, tint: "frost" },
  { id: 20, left: "61%", size: 6, duration: "18s", delay: "-4s", sway: "-12px", opacity: 0.3, isCrystal: false, tint: "gold" },
];

const TINT_COLOR: Record<SnowFlakeConfig["tint"], string> = {
  white: "#ffffff",
  gold: "#f3d98b",
  frost: "#99f6ef",
};

export const SnowfallOverlay: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="christmas-snowfall fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => {
        const color = TINT_COLOR[flake.tint];
        return (
          <span
            key={flake.id}
            className="absolute top-0 animate-snow-drift"
            style={
              {
                left: flake.left,
                "--snow-duration": flake.duration,
                "--snow-delay": flake.delay,
                "--snow-sway": flake.sway,
                "--snow-opacity": flake.opacity,
              } as React.CSSProperties
            }
          >
            {flake.isCrystal ? (
              <svg
                width={flake.size}
                height={flake.size}
                viewBox="0 0 24 24"
                fill="none"
                style={{ filter: "drop-shadow(0 0 4px rgba(118, 36, 138, 0.22))" }}
              >
                <path
                  d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
                  stroke={color}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="2" fill={color} />
              </svg>
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  backgroundColor: color,
                  boxShadow: `0 0 ${flake.size + 3}px rgba(243, 217, 139, 0.45)`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};
