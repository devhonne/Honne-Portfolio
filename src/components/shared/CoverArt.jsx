// Original illustrated cover: a fairytale castle at dusk (light) / midnight (dark),
// lantern-lit path, twinkling stars and slowly drifting sparkles.
const stars = [
  [60, 34, 1.4], [120, 70, 1], [190, 26, 1.6], [260, 58, 1.1], [330, 20, 1.3], [400, 48, 1],
  [470, 18, 1.5], [540, 54, 1], [600, 28, 1.2], [690, 64, 1], [760, 22, 1.4], [92, 112, 0.9],
  [230, 98, 1], [372, 92, 0.9], [452, 108, 1.1], [520, 88, 0.8],
];

const sparkles = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 47 + 23) % 820,
  delay: (i * 0.9) % 9,
  dur: 9 + (i % 5) * 1.6,
  size: 1.6 + (i % 3) * 0.9,
}));

function Lantern({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-1.6" y="0" width="3.2" height="92" fill="var(--cv-iron)" />
      <path d="M-14 6 Q0 -6 14 6" fill="none" stroke="var(--cv-iron)" strokeWidth="2.5" />
      <circle cx="0" cy="-8" r="16" fill="var(--cv-lamp-glow)" className="cover-glow" />
      <path d="M-7 -14 h14 l-2 12 h-10 z" fill="var(--cv-lamp)" />
      <path d="M-9 -15 h18 l-4 -6 h-10 z" fill="var(--cv-iron)" />
      <rect x="-8" y="-2" width="16" height="3" rx="1" fill="var(--cv-iron)" />
    </g>
  );
}

export default function CoverArt() {
  return (
    <svg viewBox="0 0 820 274" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Illustration of a fairytale castle under a starry sky with lanterns along a path">
      <defs>
        <linearGradient id="cv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cv-sky-top)" />
          <stop offset="0.6" stopColor="var(--cv-sky-mid)" />
          <stop offset="1" stopColor="var(--cv-sky-low)" />
        </linearGradient>
        <radialGradient id="cv-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="var(--cv-moon)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--cv-moon)" stopOpacity="0" />
        </radialGradient>
        <mask id="cv-crescent">
          <rect width="820" height="274" fill="#fff" />
          <circle cx="478" cy="50" r="20" fill="#000" style={{ opacity: "var(--cv-crescent)" }} />
        </mask>
        <linearGradient id="cv-castle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cv-castle-top)" />
          <stop offset="1" stopColor="var(--cv-castle-low)" />
        </linearGradient>
      </defs>

      <rect width="820" height="274" fill="url(#cv-sky)" />

      {/* stars */}
      <g fill="var(--cv-star)">
        {stars.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} className="cover-twinkle" style={{ animationDelay: `${(i % 7) * 0.45}s` }} />
        ))}
      </g>

      {/* moon */}
      <circle cx="468" cy="56" r="58" fill="url(#cv-moon)" />
      <circle cx="468" cy="56" r="22" fill="var(--cv-moon)" mask="url(#cv-crescent)" />

      {/* distant hills */}
      <path d="M0 210 C120 180 230 196 360 204 C500 213 610 182 720 186 C770 188 800 196 820 192 L820 274 L0 274 Z" fill="var(--cv-hill-far)" />

      {/* castle */}
      <g fill="url(#cv-castle)">
        <rect x="560" y="146" width="150" height="80" />
        <rect x="546" y="118" width="26" height="108" />
        <polygon points="541,120 559,74 577,120" />
        <rect x="698" y="118" width="26" height="108" />
        <polygon points="693,120 711,74 729,120" />
        <rect x="613" y="96" width="44" height="130" />
        <polygon points="607,98 635,30 663,98" />
        <rect x="582" y="132" width="20" height="30" />
        <polygon points="578,134 592,106 606,134" />
        <rect x="668" y="132" width="20" height="30" />
        <polygon points="664,134 678,106 692,134" />
        <rect x="634" y="14" width="2" height="18" />
        <polygon points="636,14 650,19 636,24" fill="var(--cv-flag)" />
      </g>
      <g fill="var(--cv-window)">
        <rect x="628" y="116" width="6" height="11" rx="3" className="cover-glow" />
        <rect x="637" y="116" width="6" height="11" rx="3" className="cover-glow" style={{ animationDelay: "1.2s" }} />
        <rect x="555" y="142" width="6" height="10" rx="3" />
        <rect x="707" y="142" width="6" height="10" rx="3" className="cover-glow" style={{ animationDelay: "2s" }} />
        <path d="M625 226 L625 194 A10 10 0 0 1 645 194 L645 226 Z" opacity="0.9" />
      </g>

      {/* near ground & path */}
      <path d="M0 236 C160 222 300 232 470 238 C620 243 720 228 820 232 L820 274 L0 274 Z" fill="var(--cv-hill-near)" />
      <path d="M150 274 C210 250 300 240 420 238 C380 244 300 256 260 274 Z" fill="var(--cv-path)" opacity="0.7" />

      {/* lanterns */}
      <Lantern x={118} y={150} scale={1} />
      <Lantern x={236} y={176} scale={0.72} />
      <Lantern x={318} y={194} scale={0.5} />

      {/* drifting sparkles */}
      <g fill="var(--cv-sparkle)">
        {sparkles.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={-10}
            r={s.size}
            className="cover-drift"
            style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
