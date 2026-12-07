/** Curve-only waves — transparent above; section below uses .merge-wave-top */
const LIGHT = "#f5f3ff";
const DARK = "#1a0b2e";

export function WaveToLight({ to = LIGHT, className = "" }) {
  return (
    <div
      className={`wave-cap pointer-events-none relative z-0 block w-full ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path
          fill={to}
          d="M0,22 C240,46 480,2 720,22 C960,42 1200,6 1440,26 L1440,48 L0,48 Z"
        />
      </svg>
    </div>
  );
}

export function WaveToDark({ className = "" }) {
  return (
    <div
      className={`wave-cap pointer-events-none relative z-0 block w-full ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path
          fill={DARK}
          d="M0,26 C360,4 720,38 1080,20 C1260,10 1380,16 1440,22 L1440,48 L0,48 Z"
        />
      </svg>
    </div>
  );
}

export function WaveEyebrow({ dark = false }) {
  const stroke = dark ? "#22d3ee" : "#9333ea";
  return (
    <svg width="36" height="8" viewBox="0 0 36 8" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M0 4 Q4 1 8 4 T16 4 T24 4 T32 4 T36 4"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}