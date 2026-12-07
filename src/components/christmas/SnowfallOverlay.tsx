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
  color: string;
}

// Crisp, bright icy-blue & snow-white flakes so they are clearly visible on bright white & red sections
const SNOWFLAKES: SnowFlakeConfig[] = [
  { id: 1, left: "3%", size: 16, duration: "15s", delay: "-2s", sway: "22px", opacity: 0.75, isCrystal: true, color: "#7dd3fc" },
  { id: 2, left: "8%", size: 7, duration: "12s", delay: "-6s", sway: "-16px", opacity: 0.65, isCrystal: false, color: "#bae6fd" },
  { id: 3, left: "13%", size: 14, duration: "18s", delay: "-9s", sway: "18px", opacity: 0.7, isCrystal: true, color: "#ffffff" },
  { id: 4, left: "18%", size: 18, duration: "20s", delay: "-4s", sway: "-24px", opacity: 0.8, isCrystal: true, color: "#38bdf8" },
  { id: 5, left: "24%", size: 6, duration: "13s", delay: "-11s", sway: "14px", opacity: 0.65, isCrystal: false, color: "#7dd3fc" },
  { id: 6, left: "29%", size: 15, duration: "16s", delay: "-1s", sway: "-18px", opacity: 0.75, isCrystal: true, color: "#bae6fd" },
  { id: 7, left: "35%", size: 7, duration: "14s", delay: "-7s", sway: "20px", opacity: 0.7, isCrystal: false, color: "#ffffff" },
  { id: 8, left: "41%", size: 16, duration: "21s", delay: "-13s", sway: "-22px", opacity: 0.7, isCrystal: true, color: "#7dd3fc" },
  { id: 9, left: "47%", size: 6, duration: "12s", delay: "-5s", sway: "15px", opacity: 0.6, isCrystal: false, color: "#bae6fd" },
  { id: 10, left: "53%", size: 15, duration: "17s", delay: "-10s", sway: "-19px", opacity: 0.75, isCrystal: true, color: "#ffffff" },
  { id: 11, left: "58%", size: 7, duration: "14s", delay: "-3s", sway: "17px", opacity: 0.65, isCrystal: false, color: "#38bdf8" },
  { id: 12, left: "64%", size: 18, duration: "19s", delay: "-15s", sway: "-25px", opacity: 0.8, isCrystal: true, color: "#7dd3fc" },
  { id: 13, left: "69%", size: 6, duration: "13s", delay: "-8s", sway: "16px", opacity: 0.65, isCrystal: false, color: "#ffffff" },
  { id: 14, left: "75%", size: 15, duration: "18s", delay: "-12s", sway: "-14px", opacity: 0.72, isCrystal: true, color: "#bae6fd" },
  { id: 15, left: "80%", size: 7, duration: "15s", delay: "-2s", sway: "21px", opacity: 0.7, isCrystal: false, color: "#7dd3fc" },
  { id: 16, left: "86%", size: 17, duration: "20s", delay: "-14s", sway: "-20px", opacity: 0.78, isCrystal: true, color: "#38bdf8" },
  { id: 17, left: "91%", size: 6, duration: "14s", delay: "-6s", sway: "14px", opacity: 0.65, isCrystal: false, color: "#ffffff" },
  { id: 18, left: "96%", size: 14, duration: "16s", delay: "-9s", sway: "-18px", opacity: 0.75, isCrystal: true, color: "#7dd3fc" },
];

export const SnowfallOverlay: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="christmas-snowfall fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="absolute top-0 animate-snow-bright"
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
              style={{ filter: "drop-shadow(0 1px 3px rgba(14, 116, 144, 0.25))" }}
            >
              <path
                d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
                stroke={flake.color}
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M9.5 4.5L12 7L14.5 4.5M9.5 19.5L12 17L14.5 19.5M4.5 9.5L7 12L4.5 14.5M19.5 9.5L17 12L19.5 14.5"
                stroke={flake.color}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="2.2" fill="#ffffff" stroke={flake.color} strokeWidth="1" />
            </svg>
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                backgroundColor: flake.color,
                boxShadow: "0 0 6px rgba(56, 189, 248, 0.45)",
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
};
