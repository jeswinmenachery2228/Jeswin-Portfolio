/**
 * Glowing isometric laptop for the hero. Pure SVG: sharp at any size,
 * a few KB, and no image request.
 *
 * Geometry: the keyboard deck is a parallelogram A-B-C-D and the screen
 * rises from the hinge D-C to E-F. Content is drawn in flat boxes and
 * mapped onto those planes with matrix() transforms.
 */
export function HeroLaptop() {
  // Screen plane: origin E(214,40), x-axis E→F (236,70), y-axis E→D (12,196)
  const screen = "matrix(1 0.2966 0.0612 1 214 40)"; // content box 236 x 196
  // Deck plane: origin D(226,236), x-axis D→C (236,70), y-axis D→A (-168,78)
  const deck = "matrix(1 0.2966 -1.05 0.4875 226 236)"; // content box 236 x 160

  return (
    <svg viewBox="0 0 560 470" className="h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="hl-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a2a5c" />
          <stop offset="0.55" stopColor="#141d3f" />
          <stop offset="1" stopColor="#24164d" />
        </linearGradient>
        <linearGradient id="hl-edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4f8cff" />
          <stop offset="1" stopColor="#9b7bff" />
        </linearGradient>
        <linearGradient id="hl-deck" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c2742" />
          <stop offset="1" stopColor="#121a2e" />
        </linearGradient>
        <radialGradient id="hl-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#4f8cff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#6d4fe8" stopOpacity="0.2" />
          <stop offset="1" stopColor="#6d4fe8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hl-screenglow" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#4f8cff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#4f8cff" stopOpacity="0" />
        </radialGradient>
        <filter id="hl-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="hl-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Floor glow and orbit rings */}
      <ellipse cx="290" cy="372" rx="250" ry="78" fill="url(#hl-floor)" />
      <ellipse
        cx="290"
        cy="360"
        rx="240"
        ry="70"
        fill="none"
        stroke="url(#hl-edge)"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        strokeDasharray="2 10"
        className="animate-orbit"
      />
      <ellipse cx="290" cy="360" rx="205" ry="56" fill="none" stroke="#4f8cff" strokeOpacity="0.25" strokeWidth="1" />

      {/* Glow behind the screen */}
      <polygon points="214,40 450,110 462,306 226,236" fill="url(#hl-screenglow)" filter="url(#hl-blur)" opacity="0.9" />

      {/* Deck: thickness faces */}
      <polygon points="58,314 294,384 294,396 58,326" fill="#0e1528" />
      <polygon points="294,384 462,306 462,318 294,396" fill="#0b1122" />
      <polyline points="58,314 294,384 462,306" fill="none" stroke="url(#hl-edge)" strokeWidth="1.6" filter="url(#hl-glow)" />

      {/* Deck surface + keyboard */}
      <g transform={deck}>
        <rect x="0" y="0" width="236" height="160" rx="6" fill="url(#hl-deck)" stroke="#2a3852" strokeWidth="1" />
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 12 }).map((_, c) => (
            <rect
              key={`${r}-${c}`}
              x={14 + c * 17.6}
              y={14 + r * 13}
              width="14"
              height="9.5"
              rx="1.6"
              fill="#0f1730"
              stroke="#4f8cff"
              strokeOpacity={0.12 + ((r * 7 + c * 3) % 5) * 0.05}
              strokeWidth="0.8"
            />
          )),
        )}
        <rect x="80" y="96" width="76" height="46" rx="5" fill="#0f1730" stroke="#4f8cff" strokeOpacity="0.35" strokeWidth="0.9" />
      </g>

      {/* Screen lid */}
      <polygon points="208,32 456,105 468,312 220,240" fill="#0d1328" stroke="url(#hl-edge)" strokeWidth="2" filter="url(#hl-glow)" />
      <g transform={screen}>
        <rect x="6" y="6" width="224" height="184" rx="5" fill="url(#hl-screen)" />
        {/* top bar */}
        <circle cx="18" cy="17" r="2.6" fill="#4f8cff" opacity="0.6" />
        <circle cx="27" cy="17" r="2.6" fill="#9b7bff" opacity="0.6" />
        <circle cx="36" cy="17" r="2.6" fill="#2a3852" />
        {/* code lines */}
        {[
          [18, 34, 60, "#9b7bff"],
          [26, 44, 90, "#4f8cff"],
          [26, 54, 70, "#2a3852"],
          [18, 156, 80, "#4f8cff"],
          [26, 166, 110, "#2a3852"],
          [18, 176, 50, "#9b7bff"],
        ].map(([x, y, w, c], i) => (
          <rect key={i} x={x} y={y} width={w} height="4" rx="2" fill={String(c)} opacity="0.75" />
        ))}
        {/* </> mark */}
        <g filter="url(#hl-glow)" stroke="#8fb4ff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <polyline points="92,82 70,104 92,126" />
          <polyline points="144,82 166,104 144,126" />
          <line x1="128" y1="74" x2="108" y2="134" stroke="#b9a6ff" />
        </g>
      </g>

      {/* Floating code card */}
      <g className="animate-float [animation-delay:-2s]">
        <g transform="matrix(1 0.18 0 1 432 150)">
          <rect x="0" y="0" width="92" height="66" rx="10" fill="#6d4fe8" fillOpacity="0.85" stroke="#b9a6ff" strokeOpacity="0.7" />
          <rect x="12" y="14" width="44" height="5" rx="2.5" fill="#efeaff" opacity="0.9" />
          <rect x="12" y="27" width="66" height="5" rx="2.5" fill="#efeaff" opacity="0.55" />
          <rect x="12" y="40" width="52" height="5" rx="2.5" fill="#efeaff" opacity="0.55" />
        </g>
      </g>

      {/* Small floating particles */}
      {[
        [120, 120, 2.2, "#4f8cff"],
        [500, 90, 1.8, "#9b7bff"],
        [150, 230, 1.6, "#9b7bff"],
        [520, 300, 2, "#4f8cff"],
        [330, 18, 1.6, "#8fb4ff"],
      ].map(([x, y, r, c], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={String(c)} className="animate-float" style={{ animationDelay: `${-i * 1.3}s` }} />
      ))}
    </svg>
  );
}
