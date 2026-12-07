import React from "react";

interface SantaHatProps {
  className?: string;
}

/**
 * Crisp vector Santa Hat designed to sit cleanly on top-left of circular avatars/logos.
 */
export const SantaHatOrnament: React.FC<SantaHatProps> = ({ className = "" }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Red Hat Crown */}
      <path
        d="M12 36 C12 16, 26 6, 42 10 C50 12, 54 18, 56 26 C48 22, 42 26, 40 34 Z"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.2"
      />
      {/* Highlight fold */}
      <path
        d="M19 30 C21 19, 30 13, 39 14"
        stroke="#fca5a5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      {/* Fluffy White Pom-Pom */}
      <circle cx="55" cy="28" r="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
      {/* Fluffy White Trim Band */}
      <rect
        x="7"
        y="32"
        width="38"
        height="11"
        rx="5.5"
        fill="#ffffff"
        stroke="#e2e8f0"
        strokeWidth="1.2"
      />
    </svg>
  );
};

interface HollySprigProps {
  className?: string;
}

/**
 * Crisp Christmas Holly Leaf & Berry sprig (pure green leaves + red berries, zero purple).
 */
export const HollySprigIcon: React.FC<HollySprigProps> = ({ className = "" }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Left Holly Leaf */}
      <path
        d="M23 19 C16 10, 8 10, 4 16 C8 19, 9 22, 7 26 C13 24, 18 24, 23 19 Z"
        fill="#15803d"
        stroke="#166534"
        strokeWidth="1.2"
      />
      {/* Right Holly Leaf */}
      <path
        d="M25 19 C32 10, 40 10, 44 16 C40 19, 39 22, 41 26 C35 24, 30 24, 25 19 Z"
        fill="#16a34a"
        stroke="#166534"
        strokeWidth="1.2"
      />
      {/* Leaf Veins */}
      <path d="M21 19 L9 17 M27 19 L39 17" stroke="#86efac" strokeWidth="1" strokeLinecap="round" />
      {/* Three Glossy Red Berries */}
      <circle cx="24" cy="21" r="3.6" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
      <circle cx="20.5" cy="16.5" r="3.2" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
      <circle cx="27.5" cy="16.5" r="3.2" fill="#b91c1c" stroke="#991b1b" strokeWidth="0.8" />
      <circle cx="23" cy="20" r="1" fill="#ffffff" fillOpacity="0.8" />
      <circle cx="19.8" cy="15.5" r="0.9" fill="#ffffff" fillOpacity="0.8" />
    </svg>
  );
};
