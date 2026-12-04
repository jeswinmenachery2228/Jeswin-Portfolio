/*
 * Illustrations for the project cards, drawn in SVG. They are decorative
 * and imply no data.
 */

/* ---------- Climate: dotted globe with warm continents + rising bars ---------- */

// Rough continent blobs as [lat, lon, radius] in degrees
const LAND: [number, number, number][] = [
  [8, 20, 24], // Africa
  [-12, 25, 16],
  [50, 15, 12], // Europe
  [45, 75, 28], // Asia
  [60, 100, 22],
  [22, 78, 10], // India
  [30, 45, 12], // Middle East
  [-25, 135, 15], // Australia
  [-15, -58, 20], // South America
  [45, -100, 26], // North America
];

const isLand = (lat: number, lon: number) =>
  LAND.some(([la, lo, r]) => {
    const dLon = ((lon - lo + 540) % 360) - 180;
    return Math.hypot(lat - la, dLon * Math.cos((lat * Math.PI) / 180)) < r;
  });

function globeDots(cx: number, cy: number, R: number, viewLon: number, tilt: number) {
  const rad = Math.PI / 180;
  const dots: { x: number; y: number; z: number; land: boolean }[] = [];
  for (let lat = -84; lat <= 84; lat += 6) {
    const step = 6 / Math.max(Math.cos(lat * rad), 0.2);
    for (let lon = -180; lon < 180; lon += step) {
      const l = (lon - viewLon) * rad;
      const p = lat * rad;
      // sphere point, then tilt around the x-axis
      const x = Math.cos(p) * Math.sin(l);
      const y0 = Math.sin(p);
      const z0 = Math.cos(p) * Math.cos(l);
      const y = y0 * Math.cos(tilt * rad) - z0 * Math.sin(tilt * rad);
      const z = y0 * Math.sin(tilt * rad) + z0 * Math.cos(tilt * rad);
      if (z <= 0.02) continue;
      // Rounded so server and browser render identical attribute strings
      const r2 = (n: number) => Math.round(n * 100) / 100;
      dots.push({ x: r2(cx + R * x), y: r2(cy - R * y), z: r2(z), land: isLand(lat, lon) });
    }
  }
  return dots;
}

const GLOBE = globeDots(150, 130, 92, 40, 18);

export function ClimateArt() {
  return (
    <svg viewBox="0 0 320 250" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="ca-bg" cx="0.4" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#1b2b5e" />
          <stop offset="1" stopColor="#0b1020" />
        </radialGradient>
        <radialGradient id="ca-sphere" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#1f4fa8" />
          <stop offset="0.55" stopColor="#12285e" />
          <stop offset="1" stopColor="#0a1331" />
        </radialGradient>
        <radialGradient id="ca-heat" cx="0.5" cy="1" r="0.8">
          <stop offset="0" stopColor="#ff7a45" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff7a45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ca-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#4f8cff" />
          <stop offset="1" stopColor="#9b7bff" />
        </linearGradient>
        <filter id="ca-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="320" height="250" fill="url(#ca-bg)" />

      {/* atmosphere */}
      <circle cx="150" cy="130" r="98" fill="#4f8cff" opacity="0.35" filter="url(#ca-glow)" />
      <circle cx="150" cy="130" r="92" fill="url(#ca-sphere)" />
      <circle cx="150" cy="130" r="92" fill="url(#ca-heat)" />
      {GLOBE.map((d, i) => (
        <circle
          key={i}
          cx={d.x.toFixed(1)}
          cy={d.y.toFixed(1)}
          r={((d.land ? 1.9 : 1.1) * (0.55 + d.z * 0.45)).toFixed(2)}
          fill={d.land ? (d.y > 135 ? "#ff9a5c" : "#ffc06e") : "#6fa0ff"}
          opacity={((d.land ? 0.95 : 0.35) * (0.35 + d.z * 0.65)).toFixed(2)}
        />
      ))}
      <circle cx="150" cy="130" r="92" fill="none" stroke="#8fb4ff" strokeOpacity="0.55" strokeWidth="1.2" />

      {/* rising bars */}
      <g>
        {[26, 38, 52, 68, 86].map((h, i) => (
          <rect key={i} x={216 + i * 17} y={226 - h} width="11" height={h} rx="2.5" fill="url(#ca-bar)" opacity={0.7 + i * 0.06} />
        ))}
        <polyline
          points="212,206 229,196 246,186 263,168 280,154 297,132"
          fill="none"
          stroke="#eaf0fa"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <circle cx="297" cy="132" r="3" fill="#eaf0fa" />
      </g>
    </svg>
  );
}

/* ---------- Trityanetra: laptop with an exam on screen + graduation cap ---------- */

export function ExamArt() {
  return (
    <svg viewBox="0 0 320 250" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="ea-bg" cx="0.55" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#2a1d63" />
          <stop offset="1" stopColor="#0b1020" />
        </radialGradient>
        <linearGradient id="ea-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e2f6b" />
          <stop offset="1" stopColor="#2b1c5e" />
        </linearGradient>
        <linearGradient id="ea-edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4f8cff" />
          <stop offset="1" stopColor="#9b7bff" />
        </linearGradient>
        <linearGradient id="ea-cap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b6bff" />
          <stop offset="1" stopColor="#4a35c9" />
        </linearGradient>
        <filter id="ea-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <rect width="320" height="250" fill="url(#ea-bg)" />
      <ellipse cx="150" cy="212" rx="130" ry="22" fill="#6d4fe8" opacity="0.4" filter="url(#ea-glow)" />

      {/* screen (slight perspective) */}
      <polygon points="58,58 232,46 240,176 50,182" fill="#0d1328" stroke="url(#ea-edge)" strokeWidth="2" />
      <polygon points="66,66 226,55 233,169 58,174" fill="url(#ea-screen)" />
      {/* questions with checkboxes */}
      {[0, 1, 2].map((i) => {
        const y = 80 + i * 30;
        return (
          <g key={i}>
            <rect x={78} y={y} width="16" height="16" rx="3.5" fill={i === 2 ? "none" : "#4f8cff"} stroke="#8fb4ff" strokeWidth="1.4" />
            {i < 2 && <polyline points={`${82},${y + 8} ${85.5},${y + 11.5} ${90},${y + 4.5}`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="104" y={y + 2} width={i === 1 ? 92 : 108} height="5" rx="2.5" fill="#c9d6ff" opacity="0.75" />
            <rect x="104" y={y + 11} width={i === 0 ? 64 : 76} height="4" rx="2" fill="#8fa3d6" opacity="0.45" />
          </g>
        );
      })}
      {/* base */}
      <polygon points="30,186 262,180 296,206 4,214" fill="#151e36" stroke="#2a3852" strokeWidth="1" />
      <polygon points="4,214 296,206 296,211 4,219" fill="#0c1224" />
      <rect x="120" y="194" width="58" height="8" rx="3" fill="#0f1730" stroke="#4f8cff" strokeOpacity="0.35" />

      {/* graduation cap */}
      <g className="animate-float">
        <ellipse cx="252" cy="66" rx="38" ry="12" fill="#9b7bff" opacity="0.35" filter="url(#ea-glow)" />
        <path d="M228 58 v18 q24 12 48 0 v-18" fill="#3a2a9e" stroke="#9b7bff" strokeOpacity="0.6" />
        <polygon points="252,30 300,50 252,70 204,50" fill="url(#ea-cap)" stroke="#c4b2ff" strokeOpacity="0.8" strokeWidth="1.2" />
        <line x1="252" y1="50" x2="290" y2="58" stroke="#ffd27a" strokeWidth="1.6" />
        <line x1="290" y1="58" x2="290" y2="80" stroke="#ffd27a" strokeWidth="1.6" />
        <circle cx="290" cy="83" r="3.2" fill="#ffd27a" />
      </g>
    </svg>
  );
}
