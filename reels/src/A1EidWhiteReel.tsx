import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/* A1 Rank 55th Eid Al Etihad reel, white edition.
   Style: clean white page, one UAE symbol at a time drawn in line art,
   then a typed greeting over fireworks, a short A1 Rank part and a dark outro.
   Cuts follow the anthem excerpt beats (same as A1EidEtihad). */
const B = { palm: 0, dallah: 80, falcon: 119, camel: 158, dhow: 198, logo: 246, burj: 360, flag: 416, greet: 472, a1: 623, services: 699, outro: 777, end: 888 };
export const a1EidWhiteDuration = B.end;

export const CORAL = "#F04651";
export const PINK = "#EC2563";
export const INK = "#0B0B0D";
export const PAPER = "#FCFAFA";
export const RED = "#EF3340";
export const GREEN = "#00843D";

const loadFont = (family: string, file: string, weight: string, style = "normal") => {
  if (typeof document === "undefined") return;
  const h = delayRender(`font ${family}`);
  const face = new FontFace(family, `url(${staticFile(file)}) format("woff2")`, { weight, style });
  face.load().then(() => { document.fonts.add(face); continueRender(h); }).catch(() => continueRender(h));
};
loadFont("Anton", "fonts/Anton-latin.woff2", "400 900");
loadFont("Outfit", "fonts/Outfit-latin.woff2", "100 900");
loadFont("Kufi", "fonts/NotoKufiArabic.woff2", "100 900");
loadFont("Cormorant", "fonts/Cormorant-italic-latin.woff2", "500", "italic");

export const grad: React.CSSProperties = {
  background: `linear-gradient(135deg, #EF5245 0%, ${PINK} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type SfxName = "impact" | "logo" | "notify" | "pop" | "riser" | "swoosh" | "tick" | "type" | "whoosh";
export const Sfx: React.FC<{ name: SfxName; at: number; volume?: number }> = ({ name, at, volume = 0.4 }) => (
  <Sequence from={at} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={volume} />
  </Sequence>
);

/* ---------- line-art symbols (viewBox 0 0 200 200) ---------- */
type Part = { d: string; fill?: string; w?: number };
const flagStripe = (y0: number, y1: number) =>
  `M80 ${y0} C110 ${y0 + 4} 130 ${y0 - 6} 162 ${y0 - 2} L162 ${y1 - 2} C130 ${y1 - 6} 110 ${y1 + 4} 80 ${y1} Z`;
export const SYMBOLS: Record<string, Part[]> = {
  palm: [
    { d: "M96 186 C98 150 97 120 100 90 L106 90 C104 120 106 150 109 186 Z", fill: "#8B5E3C" },
    { d: "M103 88 C80 70 55 72 33 92 C60 80 80 82 103 88 Z", fill: "#3E8E4E" },
    { d: "M103 88 C126 70 151 72 172 92 C146 80 126 82 103 88 Z", fill: "#3E8E4E" },
    { d: "M103 88 C90 60 70 44 48 44 C72 55 88 68 103 88 Z", fill: "#4FA35F" },
    { d: "M103 88 C116 60 136 44 158 44 C134 55 118 68 103 88 Z", fill: "#4FA35F" },
    { d: "M103 88 C99 60 101 40 106 22 C111 44 109 66 103 88 Z", fill: "#5DB56C" },
    { d: "M103 88 C84 86 68 100 58 122 C78 104 90 95 103 88 Z", fill: "#3E8E4E" },
    { d: "M103 88 C122 86 138 100 148 122 C128 104 116 95 103 88 Z", fill: "#3E8E4E" },
    { d: "M92 94 a5 5 0 1 0 0.1 0 M98 100 a5 5 0 1 0 0.1 0 M112 94 a5 5 0 1 0 0.1 0 M108 101 a5 5 0 1 0 0.1 0", fill: "#E0782F" },
  ],
  dallah: [
    { d: "M70 176 L130 176 L124 150 C141 130 139 105 118 95 L118 80 L82 80 L82 95 C61 105 59 130 76 150 Z", fill: "#D9AC3E" },
    { d: "M82 80 C82 60 118 60 118 80 Z", fill: "#E8C25A" },
    { d: "M100 62 L100 48 M100 40 a6 6 0 1 0 0.1 0", fill: "#E8C25A" },
    { d: "M123 104 C150 96 160 72 178 56 L183 61 C168 80 160 110 128 126", w: 3 },
    { d: "M78 100 C50 100 44 140 73 151", w: 3 },
    { d: "M72 150 L128 150 M80 112 L120 112" },
    { d: "M148 160 L178 160 L173 182 L153 182 Z", fill: "#FFFFFF" },
    { d: "M150 168 L176 168 M151 174 L175 174" },
  ],
  falcon: [
    { d: "M50 162 L172 166", w: 6 },
    { d: "M72 52 C78 40 96 38 104 50 C112 60 110 70 118 80 C134 98 140 125 134 148 L156 188 L130 182 L118 158 C100 160 84 148 80 128 C76 110 80 92 88 80 C80 76 74 72 68 68 L60 66 L68 60 Z", fill: "#9A7552" },
    { d: "M100 80 C122 98 130 132 120 160", w: 3 },
    { d: "M106 96 C116 110 120 126 116 142 M96 104 C104 118 106 134 102 146" },
    { d: "M72 52 C80 48 92 48 98 56 C92 60 84 62 76 60 Z", fill: "#5B4330" },
    { d: "M80 55 a3 3 0 1 0 0.1 0", fill: INK },
    { d: "M70 57 L57 63 C60 66 64 67 69 65 Z", fill: "#E8B83A" },
    { d: "M96 156 L94 166 M104 157 L104 166" , w: 3},
  ],
  camel: [
    { d: "M38 100 C40 90 50 82 62 80 C72 60 92 52 104 66 C112 76 118 80 128 78 C136 76 140 66 146 56 C150 46 160 40 170 44 L182 50 C186 52 186 58 182 60 L170 60 C164 62 160 72 156 84 C152 98 146 108 140 112 L142 150 L146 178 L139 178 L134 150 L130 116 L122 118 L120 150 L122 178 L115 178 L112 150 L110 118 C98 120 80 120 70 116 L66 150 L68 178 L61 178 L58 150 L56 116 L52 140 L54 178 L47 178 L44 140 C40 126 37 112 38 100 Z", fill: "#D7AE73" },
    { d: "M38 100 C31 108 31 120 34 130", w: 3 },
    { d: "M172 50 a2.5 2.5 0 1 0 0.1 0", fill: INK },
    { d: "M62 82 C80 92 104 92 124 84" },
  ],
  dhow: [
    { d: "M100 140 L100 34", w: 4 },
    { d: "M56 36 L168 126", w: 3 },
    { d: "M60 42 L162 124 L104 124 Z", fill: "#F5EEE3" },
    { d: "M100 34 L118 30 L100 26 Z", fill: CORAL },
    { d: "M26 138 L174 138 C166 157 152 166 132 168 L70 168 C50 166 38 156 26 138 Z", fill: "#8B5E3C" },
    { d: "M40 150 L162 150" },
  ],
  burj: [
    { d: "M68 186 L77 150 L84 150 L86 120 L90 120 L92 90 L95 90 L96 60 L98 60 L99 22 L100 6 L101 22 L102 60 L104 60 L105 90 L108 90 L110 120 L114 120 L116 150 L123 150 L132 186 Z", fill: "#BFD0DF" },
    { d: "M100 186 L100 24 M90 186 L94 120 M110 186 L106 120" },
    { d: "M40 186 L160 186", w: 3 },
  ],
  coin: [
    { d: "M100 18 a82 82 0 1 0 0.1 0", fill: "#D8D8D2", w: 3 },
    { d: "M100 30 a70 70 0 1 0 0.1 0" },
    { d: "M80 150 L120 150 L116 134 C127 120 126 104 112 98 L112 88 L88 88 L88 98 C74 104 73 120 84 134 Z", fill: "#B9B9B2" },
    { d: "M88 88 C88 74 112 74 112 88 Z", fill: "#C9C9C2" },
    { d: "M115 104 C132 98 138 84 148 74 M84 104 C66 104 63 128 82 134", w: 2.4 },
  ],
  mars: [
    { d: "M120 40 a62 62 0 1 0 0.1 0", fill: "#E27B4E", w: 2 },
    { d: "M84 92 C96 86 110 96 122 90 M76 120 C92 128 112 116 132 124 M100 146 C110 150 120 146 128 150" , w: 1.4},
    { d: "M30 150 L56 124 L70 138 L44 164 Z", fill: "#F2F2F2" },
    { d: "M16 136 L36 156 M44 116 L64 136 M56 124 L84 100", w: 2 },
    { d: "M36 100 a3 3 0 1 0 0.1 0 M170 30 a2 2 0 1 0 0.1 0 M24 40 a2.5 2.5 0 1 0 0.1 0", fill: INK },
  ],
  notes: [
    { d: "M70 150 a16 12 -20 1 0 0.1 0", fill: INK },
    { d: "M140 130 a16 12 -20 1 0 0.1 0", fill: INK },
    { d: "M84 146 L84 52 L154 36 L154 126", w: 4 },
    { d: "M84 72 L154 56", w: 8 },
    { d: "M40 70 C30 90 30 110 40 130 M168 160 C180 150 186 136 184 120", w: 2 },
  ],
  flag: [
    { d: "M50 188 L50 18", w: 5 },
    { d: "M52 30 C62 27 72 31 80 30 L80 110 C70 111 62 107 52 110 Z", fill: RED },
    { d: flagStripe(30, 57), fill: GREEN },
    { d: flagStripe(57, 84), fill: "#FFFFFF" },
    { d: flagStripe(84, 110), fill: INK },
  ],
};
const CAPTIONS: Record<string, [string, string]> = {
  palm: ["Rooted in", "HERITAGE"],
  dallah: ["Built on", "GENEROSITY"],
  falcon: ["Flying with", "PRIDE"],
  camel: ["Shaped by", "RESILIENCE"],
  dhow: ["Sailing on", "AMBITION"],
  burj: ["Always reaching", "HIGHER"],
  flag: ["Seven emirates,", "ONE NATION"],
};

export const Drawing: React.FC<{ name: string; size?: number }> = ({ name, size = 720 }) => {
  const f = useCurrentFrame();
  const parts = SYMBOLS[name];
  const draw = interpolate(f, [0, 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const fill = interpolate(f, [10, 20], [0, 1], clamp);
  const float = Math.sin(f / 14) * 8;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={{ transform: `translateY(${float}px)`, overflow: "visible" }}>
      <ellipse cx={100} cy={192} rx={70 * fill} ry={5} fill="rgba(240,70,81,0.12)" />
      {parts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          pathLength={1}
          fill={p.fill ?? "none"}
          fillOpacity={p.fill ? fill : 0}
          stroke={INK}
          strokeWidth={p.w ?? 1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
        />
      ))}
    </svg>
  );
};

/** fade + light flash between symbols */
export const Shot: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 3, dur - 5, dur], [0, 1, 1, 0], clamp);
  const s = interpolate(f, [0, dur], [0.96, 1.04]);
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

export const Rise: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 10}px)`, ...style }}>{children}</div>
  );
};

const SymbolScene: React.FC<{ dur: number; name: string }> = ({ dur, name }) => {
  const [small, big] = CAPTIONS[name];
  return (
    <Shot dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -90 }}>
        <Drawing name={name} />
        <Rise at={8} style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 64, color: INK, marginTop: 20 }}>{small}</Rise>
        <Rise at={12} style={{ fontFamily: "Anton", fontSize: 120, letterSpacing: 4, lineHeight: 1.05, ...grad }}>{big}</Rise>
      </AbsoluteFill>
    </Shot>
  );
};

export const LogoScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 16, mass: 0.9 } });
  const ring = interpolate(f, [0, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const year = Math.round(interpolate(f, [24, 60], [1971, 2026], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <Shot dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -90 }}>
        <div style={{ position: "absolute", width: 1400 * ring, height: 1400 * ring, borderRadius: "50%", border: `3px solid rgba(240,70,81,${1 - ring})` }} />
        <Img src={staticFile("eid/eid-dark.png")} style={{ width: 860, opacity: s, transform: `scale(${0.7 + 0.3 * s})` }} />
        <Rise at={18} style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 46, letterSpacing: 12, color: INK, marginTop: 90 }}>55 YEARS OF UNION</Rise>
        <Rise at={22} style={{ fontFamily: "Anton", fontSize: 150, marginTop: 10, ...grad }}>1971 – {year}</Rise>
      </AbsoluteFill>
    </Shot>
  );
};

/* fireworks in flag colours */
export const Fireworks: React.FC<{ start?: number }> = ({ start = 0 }) => {
  const f = useCurrentFrame();
  const bursts = [
    { x: 540, y: 1180, at: 0, c: CORAL, r: 210 },
    { x: 330, y: 1060, at: 14, c: GREEN, r: 150 },
    { x: 770, y: 1050, at: 26, c: RED, r: 160 },
    { x: 430, y: 1300, at: 44, c: INK, r: 120 },
    { x: 680, y: 1300, at: 58, c: PINK, r: 130 },
    { x: 540, y: 1000, at: 76, c: GREEN, r: 170 },
    { x: 300, y: 1250, at: 96, c: CORAL, r: 120 },
    { x: 790, y: 1230, at: 110, c: RED, r: 130 },
  ];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        {bursts.map((b, i) => {
          const t = f - start - b.at;
          if (t < 0 || t > 46) return null;
          const p = Easing.out(Easing.cubic)(Math.min(1, t / 26));
          const o = interpolate(t, [0, 4, 30, 46], [0, 1, 1, 0], clamp);
          return (
            <g key={i} opacity={o}>
              {new Array(18).fill(0).map((_, k) => {
                const a = (k / 18) * Math.PI * 2 + random(`fw${i}`) ;
                const r1 = b.r * p * 0.45;
                const r2 = b.r * p;
                return (
                  <g key={k}>
                    <line x1={b.x + Math.cos(a) * r1} y1={b.y + Math.sin(a) * r1 + t * 0.6} x2={b.x + Math.cos(a) * r2} y2={b.y + Math.sin(a) * r2 + t * 0.9} stroke={b.c} strokeWidth={4} strokeLinecap="round" />
                    <circle cx={b.x + Math.cos(a) * r2 * 1.08} cy={b.y + Math.sin(a) * r2 * 1.08 + t} r={5} fill={b.c} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const GREETING = "HAPPY UAE NATIONAL DAY";
const TYPE_AT = 18;
const GreetScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ar = interpolate(f, [0, 12], [0, 1], clamp);
  const n = Math.floor(interpolate(f, [TYPE_AT, TYPE_AT + GREETING.length * 2], [0, GREETING.length], clamp));
  const caret = f > TYPE_AT && n < GREETING.length && Math.floor(f / 4) % 2 === 0;
  const words = GREETING.slice(0, n);
  return (
    <Shot dur={dur}>
      <Fireworks start={10} />
      <AbsoluteFill style={{ alignItems: "center", top: 470, textAlign: "center" }}>
        <div dir="rtl" style={{ fontFamily: "Kufi", fontWeight: 700, fontSize: 110, color: INK, opacity: ar, transform: `translateY(${(1 - ar) * 20}px)` }}>
          عيد اتحاد سعيد
        </div>
        <div style={{ fontFamily: "Anton", fontSize: 118, lineHeight: 1.08, marginTop: 20, width: 860, minHeight: 260, ...grad }}>
          {words}
          {caret ? <span style={{ color: CORAL, WebkitTextFillColor: CORAL }}>|</span> : null}
        </div>
      </AbsoluteFill>
    </Shot>
  );
};

export const A1Scene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 12, mass: 0.7 } });
  const sheen = interpolate(f, [12, 42], [-30, 130], clamp);
  return (
    <Shot dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -100 }}>
        <Rise at={0} style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 76, color: INK }}>With love from</Rise>
        <div style={{ position: "relative", marginTop: 50, transform: `scale(${s}) rotate(${(1 - s) * -30}deg)` }}>
          <Img src={staticFile("logo-mark.svg")} style={{ width: 380 }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, transparent ${sheen - 10}%, rgba(255,255,255,0.85) ${sheen}%, transparent ${sheen + 10}%)`, WebkitMaskImage: `url(${staticFile("logo-mark.svg")})`, WebkitMaskSize: "100% 100%" }} />
        </div>
        <Rise at={14} style={{ fontFamily: "Anton", fontSize: 170, letterSpacing: 8, marginTop: 40, lineHeight: 1, color: INK }}>A1 RANK</Rise>
        <Rise at={22} style={{ fontFamily: "Outfit", fontWeight: 500, fontSize: 40, letterSpacing: 8, color: CORAL, marginTop: 18 }}>DIGITAL MARKETING · DUBAI</Rise>
      </AbsoluteFill>
    </Shot>
  );
};

export const SERVICES = ["Websites", "SEO", "Social Media", "Meta & Google Ads", "AI Automation"];
export const SERVICE_AT = [10, 19, 28, 37, 46];
export const ServicesScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Shot dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -90, textAlign: "center" }}>
        <Rise at={0} style={{ fontFamily: "Anton", fontSize: 104, color: INK, lineHeight: 1.05 }}>GROWING UAE BRANDS</Rise>
        <Rise at={4} style={{ fontFamily: "Anton", fontSize: 104, lineHeight: 1.05, ...grad }}>SINCE DAY ONE</Rise>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, marginTop: 60, width: 860 }}>
          {SERVICES.map((t, i) => {
            const p = spring({ frame: f - SERVICE_AT[i], fps, config: { damping: 11, mass: 0.5 } });
            const filled = i % 2 === 0;
            return (
              <div
                key={t}
                style={{
                  padding: "20px 44px",
                  borderRadius: 999,
                  fontFamily: "Outfit",
                  fontWeight: 700,
                  fontSize: 48,
                  background: filled ? `linear-gradient(135deg, #EF5245, ${PINK})` : "#fff",
                  color: filled ? "#fff" : INK,
                  border: filled ? "none" : `3px solid ${INK}`,
                  boxShadow: "0 14px 30px rgba(236,37,99,0.18)",
                  opacity: p,
                  transform: `scale(${0.5 + 0.5 * p}) rotate(${(i % 2 ? 2 : -2) * p}deg)`,
                }}
              >
                {t}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Shot>
  );
};

export const OutroScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dim = interpolate(f, [0, 8], [0, 1], clamp);
  const logo = spring({ frame: f - 6, fps, config: { damping: 11, mass: 0.7 } });
  const t = (d: number) => interpolate(f - d, [0, 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `rgba(11,11,13,${0.96 * dim})`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 42%, rgba(236,37,99,${0.28 * dim}), transparent 55%)` }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -160 }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 300, transform: `scale(${logo})`, filter: "drop-shadow(0 0 40px rgba(236,37,99,0.55))" }} />
        <div style={{ opacity: t(14), transform: `translateY(${(1 - t(14)) * 24}px)`, fontFamily: "Anton", fontSize: 96, color: "#fff", letterSpacing: 4, marginTop: 50 }}>@A1RANK.CO</div>
        <div style={{ opacity: t(20), fontFamily: "Outfit", fontWeight: 500, fontSize: 42, color: "#FFB3BE", letterSpacing: 5, marginTop: 10 }}>www.a1rank.com</div>
        <div style={{ opacity: t(30), fontFamily: "Outfit", fontWeight: 600, fontSize: 38, color: "#fff", letterSpacing: 10, marginTop: 70 }}>HAPPY EID AL ETIHAD</div>
      </div>
    </AbsoluteFill>
  );
};

/* persistent frame: small "55th" on top, Eid logo at bottom (like a stamp) */
const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 6, B.a1 - 6, B.a1], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 200, fontFamily: "Anton", fontSize: 54, letterSpacing: 6, ...grad }}>55TH</div>
      <div style={{ position: "absolute", top: 268, fontFamily: "Outfit", fontWeight: 600, fontSize: 26, letterSpacing: 9, color: INK, opacity: 0.6 }}>UAE NATIONAL DAY</div>
      <Img src={staticFile("eid/eid-dark.png")} style={{ position: "absolute", bottom: 400, width: 300, opacity: (f >= B.logo && f < B.burj) || f >= B.greet ? 0 : 0.85 }} />
    </AbsoluteFill>
  );
};

const SYMBOL_SHOTS: [number, number, string][] = [
  [B.palm, B.dallah, "palm"],
  [B.dallah, B.falcon, "dallah"],
  [B.falcon, B.camel, "falcon"],
  [B.camel, B.dhow, "camel"],
  [B.dhow, B.logo, "dhow"],
  [B.burj, B.flag, "burj"],
  [B.flag, B.greet, "flag"],
];

export const A1EidWhiteReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 50% at 50% 45%, #FFFFFF 0%, #F7F1F2 100%)" }} />
      {SYMBOL_SHOTS.map(([a, e, n]) => (
        <Sequence key={n} from={a} durationInFrames={e - a}>
          <SymbolScene dur={e - a} name={n} />
        </Sequence>
      ))}
      <Sequence from={B.logo} durationInFrames={B.burj - B.logo}><LogoScene dur={B.burj - B.logo} /></Sequence>
      <Sequence from={B.greet} durationInFrames={B.a1 - B.greet}><GreetScene dur={B.a1 - B.greet} /></Sequence>
      <Sequence from={B.a1} durationInFrames={B.services - B.a1}><A1Scene dur={B.services - B.a1} /></Sequence>
      <Sequence from={B.services} durationInFrames={B.outro - B.services}><ServicesScene dur={B.outro - B.services} /></Sequence>
      <Chrome />
      <Sequence from={B.outro}><OutroScene /></Sequence>

      <Audio
        src={staticFile("eid/anthem.wav")}
        volume={(f) => interpolate(f, [0, 4, durationInFrames - 14, durationInFrames], [0, 0.6, 0.6, 0], clamp)}
      />
      {SYMBOL_SHOTS.map(([a], i) => (
        <React.Fragment key={i}>
          <Sfx name="whoosh" at={Math.max(0, a - 2)} volume={0.35} />
          <Sfx name="pop" at={a + 12} volume={0.35} />
        </React.Fragment>
      ))}
      <Sfx name="riser" at={B.logo - 50} volume={0.35} />
      <Sfx name="impact" at={B.logo} volume={0.6} />
      {new Array(11).fill(0).map((_, i) => (
        <Sfx key={`ty${i}`} name="type" at={B.greet + TYPE_AT + i * 4} volume={0.3} />
      ))}
      <Sfx name="swoosh" at={B.a1} volume={0.4} />
      <Sfx name="impact" at={B.a1 + 14} volume={0.45} />
      {SERVICE_AT.map((a, i) => (
        <Sfx key={`sv${i}`} name="pop" at={B.services + a} volume={0.4} />
      ))}
      <Sfx name="swoosh" at={B.outro - 4} volume={0.4} />
      <Sfx name="logo" at={B.outro + 4} volume={0.55} />
    </AbsoluteFill>
  );
};
