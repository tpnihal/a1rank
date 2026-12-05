import type { AiArt as ArtKey } from "@/lib/ai-digital";

/** Small animated line drawings for the AI capability panels. Pure SVG + CSS (classes in globals.css), no JS. */
export function AiArt({ art, accent }: { art: ArtKey; accent: string }) {
  const common = { viewBox: "0 0 200 150", fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, className: "ai-art h-full w-full" };
  switch (art) {
    case "video":
      return (
        <svg {...common}>
          <rect x="30" y="22" width="140" height="92" rx="16" />
          <path d="M88 50 L118 68 L88 86 Z" fill={accent} stroke={accent} className="ai-pulse" />
          <path d="M30 128 H170" strokeDasharray="8 10" className="ai-dash" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={46 + i * 16} y="96" width="6" height="10" rx="3" fill="currentColor" stroke="none" className="ai-bar" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </svg>
      );
    case "agent":
      return (
        <svg {...common}>
          <path d="M24 28 h96 a14 14 0 0 1 14 14 v26 a14 14 0 0 1 -14 14 h-62 l-18 16 v-16 h-16 a14 14 0 0 1 -14 -14 v-26 a14 14 0 0 1 14 -14 z" />
          <path d="M84 70 h78 a14 14 0 0 1 14 14 v24 a14 14 0 0 1 -14 14 h-10 v14 l-16 -14 h-52 a14 14 0 0 1 -14 -14 v-24 a14 14 0 0 1 14 -14 z" fill={accent} stroke={accent} opacity="0.95" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={106 + i * 18} cy="96" r="5" fill="#fff" stroke="none" className="ai-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
          <path d="M44 50 h44 M44 62 h28" />
        </svg>
      );
    case "flow":
      return (
        <svg {...common}>
          <path d="M44 40 C100 40 100 110 156 110 M44 110 C100 110 100 40 156 40 M44 40 V110" strokeDasharray="6 8" className="ai-dash" />
          {[
            [44, 40],
            [156, 110],
            [44, 110],
            [156, 40],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="15" fill={i % 2 ? accent : "transparent"} stroke={i % 2 ? accent : "currentColor"} />
          ))}
          <circle cx="100" cy="75" r="20" className="ai-spin-slow" strokeDasharray="10 8" />
          <circle cx="100" cy="75" r="7" fill={accent} stroke="none" className="ai-pulse" />
        </svg>
      );
    case "ads":
      return (
        <svg {...common}>
          <path d="M26 128 H178" />
          {[34, 52, 74, 98].map((h, i) => (
            <rect key={i} x={40 + i * 34} y={124 - h} width="20" height={h} rx="6" fill={i === 3 ? accent : "transparent"} stroke={i === 3 ? accent : "currentColor"} className="ai-grow" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
          <path d="M36 74 L80 52 L110 62 L164 22" stroke={accent} strokeWidth="4" className="ai-draw" />
          <path d="M148 20 H166 V38" stroke={accent} strokeWidth="4" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <rect x="20" y="20" width="160" height="34" rx="17" />
          <circle cx="42" cy="37" r="7" />
          <path d="M47 42 l6 6" />
          <path d="M62 37 h50" className="ai-type" />
          <rect x="20" y="68" width="160" height="22" rx="8" fill={accent} stroke={accent} className="ai-pulse-soft" />
          <path d="M32 79 h60" stroke="#fff" />
          <path d="M20 106 h120 M20 124 h96" opacity="0.45" />
          <text x="160" y="84" fill="#fff" stroke="none" fontSize="13" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">#1</text>
        </svg>
      );
    case "web":
      return (
        <svg {...common}>
          <rect x="18" y="16" width="164" height="116" rx="14" />
          <path d="M18 38 H182" />
          {[32, 44, 56].map((x) => (
            <circle key={x} cx={x} cy="27" r="3.5" fill="currentColor" stroke="none" />
          ))}
          <path d="M60 110 A40 40 0 0 1 140 110" opacity="0.35" strokeWidth="8" />
          <path d="M60 110 A40 40 0 0 1 140 110" stroke={accent} strokeWidth="8" pathLength={100} className="ai-gauge" />
          <path d="M100 110 L124 84" strokeWidth="4" className="ai-needle" />
          <circle cx="100" cy="110" r="5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "data":
      return (
        <svg {...common}>
          <path d="M24 20 V126 H182" />
          <path d="M24 100 H182 M24 74 H182 M24 48 H182" opacity="0.18" />
          <path d="M30 112 C60 108 66 84 92 86 S128 60 146 52 S170 30 178 26" stroke={accent} strokeWidth="4" pathLength={100} className="ai-draw" />
          {[
            [92, 86],
            [146, 52],
            [178, 26],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6" fill={accent} stroke="none" className="ai-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
        </svg>
      );
  }
}
