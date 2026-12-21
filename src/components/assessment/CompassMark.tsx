interface CompassMarkProps {
  className?: string;
  theme?: "light" | "dark";
}

/**
 * Original geometric compass motif for the Stralynn AI Readiness Compass.
 * Pure vector SVG using the existing navy, azure, and cyan brand palette.
 */
export function CompassMark({ className = "h-12 w-12", theme = "dark" }: CompassMarkProps) {
  const outerRing = theme === "dark" ? "rgba(255,255,255,0.22)" : "rgba(22,43,82,0.18)";
  const midRing = theme === "dark" ? "rgba(103,200,242,0.35)" : "rgba(42,123,200,0.28)";
  const tickColor = theme === "dark" ? "rgba(255,255,255,0.45)" : "rgba(22,43,82,0.4)";
  const northFill = theme === "dark" ? "#67c8f2" : "#2a7bc8";
  const southFill = theme === "dark" ? "rgba(255,255,255,0.85)" : "#162b52";
  const hubStroke = theme === "dark" ? "#0d1f3c" : "#ffffff";

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <circle cx="60" cy="60" r="54" stroke={outerRing} strokeWidth="1.25" />
      <circle cx="60" cy="60" r="42" stroke={midRing} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="60" cy="60" r="24" stroke={outerRing} strokeWidth="1" />

      {/* 6 dimension radial axes */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = ((angle - 90) * Math.PI) / 180;
        const x1 = 60 + Math.cos(rad) * 44;
        const y1 = 60 + Math.sin(rad) * 44;
        const x2 = 60 + Math.cos(rad) * 53;
        const y2 = 60 + Math.sin(rad) * 53;
        return (
          <line
            key={angle}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={tickColor}
            strokeWidth={angle % 180 === 0 ? "1.8" : "1.2"}
            strokeLinecap="round"
          />
        );
      })}

      {/* Fine cardinal markers */}
      <circle cx="60" cy="18" r="2.2" fill={northFill} />
      <circle cx="102" cy="60" r="1.5" fill={tickColor} />
      <circle cx="60" cy="102" r="1.5" fill={tickColor} />
      <circle cx="18" cy="60" r="1.5" fill={tickColor} />

      {/* Balanced compass needle angled subtly toward north-east */}
      <g transform="rotate(24 60 60)">
        <polygon points="60,21 67,60 60,55 53,60" fill={northFill} />
        <polygon points="60,99 67,60 60,65 53,60" fill={southFill} />
      </g>

      <circle cx="60" cy="60" r="4.5" fill={northFill} stroke={hubStroke} strokeWidth="2" />
    </svg>
  );
}
