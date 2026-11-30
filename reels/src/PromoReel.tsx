import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { brand, Theme, themes } from "./brand";
import { body, display } from "./fonts";

/* ------------------------------------------------------------------ */
/* Script types: a reel is a list of scenes, each with its own timing */
/* ------------------------------------------------------------------ */

export type HookScene = { type: "hook"; pre: string; big: string; theme?: Theme };
export type StatementScene = {
  type: "statement";
  kicker: string;
  big: string;
  note?: string;
  theme?: Theme;
};
export type ListScene = { type: "list"; lead: string; items: string[]; theme?: Theme };
export type PriceScene = {
  type: "price";
  label: string;
  price: number;
  currency: string;
  note: string;
  chips: string[];
  theme?: Theme;
};
export type CtaScene = {
  type: "cta";
  lead: string;
  action: string;
  keyword: string;
  theme?: Theme;
};
export type TipScene = {
  type: "tip";
  /** Tip number shown as 01, 02 ... */
  n: number;
  /** Platform tag, e.g. "GOOGLE ADS" */
  tag: string;
  headline: string;
  detail: string;
  /** Optional big metric pill, e.g. "LCP < 2.5 s" */
  metric?: string;
  theme?: Theme;
};
export type Scene = HookScene | StatementScene | ListScene | PriceScene | CtaScene | TipScene;

export type PromoReelProps = {
  scenes: Scene[];
  handle: string;
  website: string;
  /** Optional music bed in public/, e.g. "music/bed.mp3" */
  music?: string;
  /** Optional voice-over in public/, e.g. "vo/reel-01.mp3" */
  voiceover?: string;
};

/* Timing rules (30 fps). Learned from the reference reels:
   a new visual beat every 6 to 12 frames, a scene every 1.5 to 3 s. */
const WORD = 6;
const OUTRO = 54;
export const sceneFrames = (s: Scene): number => {
  switch (s.type) {
    case "hook":
      return s.pre.split(" ").length * WORD + 42;
    case "statement":
      return 66;
    case "list":
      return s.items.length * 10 + 26;
    case "price":
      return 60 + s.chips.length * 7 + 24;
    case "cta":
      return 72;
    case "tip":
      return 108;
  }
};
export const promoDuration = (p: PromoReelProps) =>
  p.scenes.reduce((t, s) => t + sceneFrames(s), 0) + OUTRO;

/* ------------------------------ Sound ------------------------------ */
// Every visual event has a matching sound. Files live in public/sfx/.
export type SfxName =
  | "whoosh"
  | "swoosh"
  | "impact"
  | "click"
  | "type"
  | "pop"
  | "tick"
  | "riser"
  | "notify"
  | "logo";

const Sfx: React.FC<{ name: SfxName; at?: number; volume?: number }> = ({
  name,
  at = 0,
  volume = 0.8,
}) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={volume} />
  </Sequence>
);

/* ------------------------------ Visuals ---------------------------- */

const Insta: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={color} strokeWidth="2" />
    <circle cx="12" cy="12" r="4.3" stroke={color} strokeWidth="2" />
    <circle cx="17.4" cy="6.6" r="1.3" fill={color} />
  </svg>
);

const Bg: React.FC<{ theme: Theme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const t = themes[theme];
  const x = 30 + Math.sin(frame / 35) * 14;
  return (
    <AbsoluteFill style={{ background: t.bg }}>
      <AbsoluteFill
        style={{ background: `radial-gradient(circle at ${x}% 28%, ${t.glow} 0%, transparent 55%)` }}
      />
    </AbsoluteFill>
  );
};

/** Editorial HUD: faint grid, corner brackets, scene counter, IG handle */
const Hud: React.FC<{ theme: Theme; handle: string; index: number; total: number }> = ({
  theme,
  handle,
  index,
  total,
}) => {
  const c = themes[theme].text;
  const line = { position: "absolute" as const, background: c, opacity: 0.07 };
  const corner = (pos: React.CSSProperties) => (
    <div
      style={{
        position: "absolute",
        width: 46,
        height: 46,
        borderColor: c,
        opacity: 0.35,
        ...pos,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ ...line, left: 90, top: 0, bottom: 0, width: 2 }} />
      <div style={{ ...line, right: 90, top: 0, bottom: 0, width: 2 }} />
      <div style={{ ...line, top: 380, left: 0, right: 0, height: 2 }} />
      <div style={{ ...line, bottom: 380, left: 0, right: 0, height: 2 }} />
      {corner({ left: 120, top: 410, borderLeft: "3px solid", borderTop: "3px solid" })}
      {corner({ right: 120, bottom: 410, borderRight: "3px solid", borderBottom: "3px solid" })}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 90,
          fontFamily: "monospace",
          fontSize: 26,
          color: c,
          opacity: 0.55,
          letterSpacing: 2,
        }}
      >
        A1 / {String(index + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
      </div>
      <div
        style={{
          position: "absolute",
          top: 236,
          right: 90,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 10,
          color: c,
          fontFamily: body,
          fontWeight: 600,
          fontSize: 26,
          letterSpacing: 1.5,
          textTransform: "uppercase",
        }}
      >
        <Insta size={46} color={c} />
        {handle}
      </div>
    </AbsoluteFill>
  );
};

/** Fast entry used by every element: rise, unblur, settle */
const useEnter = (delay = 0, damping = 15) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping, stiffness: 180 } });
  return {
    p,
    style: {
      opacity: Math.min(1, p * 1.4),
      transform: `translateY(${(1 - p) * 60}px)`,
      filter: `blur(${(1 - p) * 12}px)`,
    } as React.CSSProperties,
  };
};

/** Scene exit: quick whip up with blur in the last 5 frames */
const Exit: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const frame = useCurrentFrame();
  const e = interpolate(frame, [frames - 5, frames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{ transform: `translateY(${-e * 160}px) scale(${1 + e * 0.06})`, filter: `blur(${e * 16}px)`, opacity: 1 - e * 0.8 }}
    >
      {children}
    </AbsoluteFill>
  );
};

const center: React.CSSProperties = {
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  padding: "0 120px",
  textAlign: "center",
};

/* -------------------------------- Scenes --------------------------- */

const Hook: React.FC<{ s: HookScene; theme: Theme }> = ({ s, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = themes[theme];
  const words = s.pre.split(" ");
  const slamAt = words.length * WORD + 4;
  const slam = spring({ frame: frame - slamAt, fps, config: { damping: 11, stiffness: 220 } });
  const shake = frame >= slamAt && frame < slamAt + 8 ? (random(frame) - 0.5) * 22 : 0;
  const strike = interpolate(frame, [slamAt + 10, slamAt + 18], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={center}>
      <div style={{ fontFamily: body, fontWeight: 700, fontSize: 78, color: t.text, display: "flex", gap: 22, flexWrap: "wrap", justifyContent: "center" }}>
        {words.map((w, i) => {
          const p = spring({ frame: frame - i * WORD, fps, config: { damping: 14, stiffness: 200 } });
          return (
            <span key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)`, display: "inline-block" }}>
              {w}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "relative",
          marginTop: 26,
          fontFamily: display,
          fontSize: s.big.length > 8 ? 210 : 260,
          lineHeight: 1,
          color: t.accent === brand.white ? brand.white : brand.coral,
          transform: `translate(${shake}px, ${shake / 2}px) scale(${interpolate(slam, [0, 1], [2.2, 1])})`,
          opacity: slam > 0.01 ? 1 : 0,
          letterSpacing: 2,
        }}
      >
        {s.big}
        <div style={{ position: "absolute", left: 0, top: "52%", height: 14, width: `${strike}%`, background: t.text, opacity: 0.85 }} />
      </div>
      {words.map((_, i) => (
        <Sfx key={i} name="type" at={i * WORD} volume={0.5} />
      ))}
      <Sfx name="impact" at={slamAt} volume={0.8} />
      <Sfx name="swoosh" at={slamAt + 10} volume={0.6} />
    </AbsoluteFill>
  );
};

const Statement: React.FC<{ s: StatementScene; theme: Theme }> = ({ s, theme }) => {
  const t = themes[theme];
  const k = useEnter(0);
  const b = useEnter(8, 13);
  const n = useEnter(20);
  return (
    <AbsoluteFill style={center}>
      <div style={{ ...k.style, fontFamily: body, fontWeight: 500, fontSize: 64, color: t.text, opacity: 0.8 }}>{s.kicker}</div>
      <div style={{ ...b.style, fontFamily: display, fontSize: 168, lineHeight: 1.02, color: t.text, marginTop: 24, textTransform: "uppercase" }}>
        {s.big.split(" ").map((w, i, a) => (
          <span key={i} style={{ color: i === a.length - 1 ? t.accent : t.text }}>
            {w}
            {i < a.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
      {s.note ? (
        <div style={{ ...n.style, marginTop: 40, fontFamily: body, fontSize: 34, maxWidth: 640, lineHeight: 1.35, color: t.text, opacity: 0.65 }}>
          {s.note}
        </div>
      ) : null}
      <Sfx name="whoosh" at={0} volume={0.7} />
      <Sfx name="pop" at={8} volume={0.7} />
    </AbsoluteFill>
  );
};

const List: React.FC<{ s: ListScene; theme: Theme }> = ({ s, theme }) => {
  const frame = useCurrentFrame();
  const t = themes[theme];
  const step = 10;
  const pos = interpolate(frame, [8, 8 + (s.items.length - 1) * step], [0, s.items.length - 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lead = useEnter(0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 120px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ ...lead.style, fontFamily: body, fontWeight: 800, fontSize: 70, color: t.text, whiteSpace: "nowrap" }}>
          {s.lead}
          <span style={{ color: t.accent }}> •</span>
        </div>
        <div style={{ position: "relative", height: 700, flex: 1 }}>
          {s.items.map((it, i) => {
            const d = i - pos;
            const active = Math.abs(d) < 0.5;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: 350 + d * 96 - 40,
                  left: 0,
                  fontFamily: body,
                  fontWeight: active ? 800 : 500,
                  fontSize: active ? 72 : 52,
                  color: active ? t.accent : t.text,
                  opacity: Math.max(0, 1 - Math.abs(d) * 0.3),
                  transform: `perspective(800px) rotateX(${d * -18}deg)`,
                  whiteSpace: "nowrap",
                }}
              >
                {it}
              </div>
            );
          })}
        </div>
      </div>
      {s.items.map((_, i) => (
        <Sfx key={i} name="tick" at={8 + i * step} volume={0.55} />
      ))}
    </AbsoluteFill>
  );
};

const Price: React.FC<{ s: PriceScene; theme: Theme }> = ({ s, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = themes[theme];
  const card = spring({ frame: frame - 18, fps, config: { damping: 13 } });
  const count = Math.round(
    interpolate(frame, [24, 46], [0, s.price], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );
  const label = useEnter(0);
  return (
    <AbsoluteFill style={center}>
      <div style={{ ...label.style, fontFamily: body, fontWeight: 700, fontSize: 60, color: t.text }}>{s.label}</div>
      <div
        style={{
          marginTop: 36,
          padding: "50px 70px",
          borderRadius: 48,
          background: brand.gradient,
          color: brand.white,
          transform: `scale(${card}) rotate(${(1 - card) * -6}deg)`,
          boxShadow: "0 40px 90px rgba(236,37,99,0.35)",
        }}
      >
        <div style={{ fontFamily: body, fontWeight: 600, fontSize: 40, opacity: 0.9 }}>{s.currency}</div>
        <div style={{ fontFamily: display, fontSize: 230, lineHeight: 1 }}>{count.toLocaleString("en-US")}</div>
        <div style={{ fontFamily: body, fontWeight: 500, fontSize: 34, opacity: 0.9 }}>{s.note}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center", marginTop: 46 }}>
        {s.chips.map((c, i) => {
          const p = spring({ frame: frame - (54 + i * 7), fps, config: { damping: 12, stiffness: 200 } });
          return (
            <div
              key={i}
              style={{
                transform: `scale(${p})`,
                opacity: p,
                padding: "16px 28px",
                borderRadius: 999,
                border: `2px solid ${t.text}22`,
                background: theme === "dark" ? "#ffffff12" : "#ffffff",
                fontFamily: body,
                fontWeight: 600,
                fontSize: 32,
                color: t.text,
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <span style={{ color: brand.coral }}>✓ </span>
              {c}
            </div>
          );
        })}
      </div>
      <Sfx name="riser" at={0} volume={0.5} />
      <Sfx name="whoosh" at={18} volume={0.7} />
      <Sfx name="impact" at={46} volume={0.75} />
      {s.chips.map((_, i) => (
        <Sfx key={i} name="pop" at={54 + i * 7} volume={0.6} />
      ))}
    </AbsoluteFill>
  );
};

const Cta: React.FC<{ s: CtaScene; theme: Theme }> = ({ s, theme }) => {
  const frame = useCurrentFrame();
  const t = themes[theme];
  const lead = useEnter(0);
  const pill = useEnter(12, 12);
  const typed = Math.floor(
    interpolate(frame, [22, 22 + s.keyword.length * 3], [0, s.keyword.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const caret = Math.floor(frame / 8) % 2 === 0;
  return (
    <AbsoluteFill style={center}>
      <div style={{ ...lead.style, fontFamily: body, fontWeight: 700, fontSize: 70, color: t.text, lineHeight: 1.15 }}>{s.lead}</div>
      <div style={{ ...pill.style, marginTop: 50, display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ fontFamily: body, fontWeight: 500, fontSize: 52, color: t.text }}>{s.action}</div>
        <div
          style={{
            padding: "18px 40px",
            borderRadius: 999,
            background: theme === "coral" ? brand.white : brand.gradient,
            color: theme === "coral" ? brand.coral : brand.white,
            boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
            fontFamily: display,
            fontSize: 80,
            letterSpacing: 3,
            minWidth: 120,
          }}
        >
          “{s.keyword.slice(0, typed)}
          <span style={{ opacity: caret ? 1 : 0 }}>|</span>”
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.6} />
      {Array.from({ length: s.keyword.length }).map((_, i) => (
        <Sfx key={i} name="type" at={22 + i * 3} volume={0.45} />
      ))}
      <Sfx name="notify" at={24 + s.keyword.length * 3} volume={0.8} />
    </AbsoluteFill>
  );
};

const tagColor: Record<string, string> = {
  "GOOGLE ADS": "#1A73E8",
  "META ADS": "#0866FF",
  SEO: "#0F9D58",
};

const Tip: React.FC<{ s: TipScene; theme: Theme }> = ({ s, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = themes[theme];
  const num = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });
  const tag = useEnter(4);
  const head = useEnter(10, 13);
  const words = s.detail.split(" ");
  const detailStart = 26;
  const shown = Math.floor(
    interpolate(frame, [detailStart, detailStart + words.length * 2.2], [0, words.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const metricAt = detailStart + Math.ceil(words.length * 2.2) + 6;
  const metric = spring({ frame: frame - metricAt, fps, config: { damping: 11, stiffness: 190 } });
  const bar = interpolate(frame, [10, 60], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const color = tagColor[s.tag] ?? brand.coral;
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 130px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 26 }}>
        <div
          style={{
            fontFamily: display,
            fontSize: 250,
            lineHeight: 0.85,
            color: brand.coral,
            transform: `scale(${num}) translateY(${(1 - num) * 80}px)`,
          }}
        >
          {String(s.n).padStart(2, "0")}
        </div>
        <div style={{ ...tag.style, marginBottom: 22 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 24px",
              borderRadius: 999,
              background: color,
              color: brand.white,
              fontFamily: body,
              fontWeight: 800,
              fontSize: 30,
              letterSpacing: 2,
            }}
          >
            <span style={{ width: 14, height: 14, borderRadius: 7, background: brand.white }} />
            {s.tag}
          </div>
        </div>
      </div>
      <div style={{ height: 6, width: `${bar}%`, background: brand.gradient, marginTop: 30, borderRadius: 3 }} />
      <div
        style={{
          ...head.style,
          marginTop: 36,
          fontFamily: display,
          fontSize: 118,
          lineHeight: 1.02,
          color: t.text,
          textTransform: "uppercase",
        }}
      >
        {s.headline}
      </div>
      <div style={{ marginTop: 30, fontFamily: body, fontWeight: 500, fontSize: 44, lineHeight: 1.3, color: t.text, opacity: 0.82 }}>
        {words.map((w, i) => (
          <span key={i} style={{ opacity: i < shown ? 1 : 0.08 }}>
            {w}{" "}
          </span>
        ))}
      </div>
      {s.metric ? (
        <div
          style={{
            marginTop: 40,
            alignSelf: "flex-start",
            transform: `scale(${metric})`,
            transformOrigin: "left center",
            padding: "18px 34px",
            borderRadius: 24,
            border: `3px solid ${brand.coral}`,
            fontFamily: display,
            fontSize: 64,
            color: brand.coral,
            background: theme === "dark" ? "#ffffff0d" : brand.white,
          }}
        >
          {s.metric}
        </div>
      ) : null}
      <Sfx name="whoosh" at={0} volume={0.65} />
      <Sfx name="impact" at={3} volume={0.55} />
      <Sfx name="pop" at={6} volume={0.6} />
      <Sfx name="swoosh" at={10} volume={0.45} />
      {words
        .map((_, i) => Math.round(detailStart + i * 2.2))
        .filter((_, i) => i % 2 === 0)
        .map((at, i) => (
          <Sfx key={i} name="type" at={at} volume={0.35} />
        ))}
      {s.metric ? <Sfx name="notify" at={metricAt} volume={0.7} /> : null}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ handle: string; website: string }> = ({ handle, website }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 4, fps, config: { damping: 10 } });
  const txt = useEnter(14);
  const dim = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: brand.black, opacity: dim }} />
      <AbsoluteFill style={{ ...center, gap: 34, color: brand.white }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 230, transform: `scale(${pop}) rotate(${(1 - pop) * -25}deg)` }} />
        <div style={{ ...txt.style, display: "flex", alignItems: "center", gap: 18, fontFamily: body, fontWeight: 800, fontSize: 58 }}>
          <Insta size={58} color={brand.coral} />
          {handle.toUpperCase()}
        </div>
        <div style={{ ...txt.style, fontFamily: body, fontSize: 36, opacity: 0.7 }}>{website}</div>
      </AbsoluteFill>
      <Sfx name="logo" at={0} volume={0.85} />
    </AbsoluteFill>
  );
};

/* ------------------------------- Reel ------------------------------ */

const defaultTheme = (s: Scene): Theme =>
  s.theme ?? (s.type === "price" || s.type === "cta" ? "light" : s.type === "list" ? "dark" : "light");

export const PromoReel: React.FC<PromoReelProps> = (p) => {
  const { durationInFrames } = useVideoConfig();
  let from = 0;
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      {p.scenes.map((s, i) => {
        const frames = sceneFrames(s);
        const theme = defaultTheme(s);
        const el = (
          <Sequence key={i} from={from} durationInFrames={frames}>
            <Bg theme={theme} />
            <Hud theme={theme} handle={p.handle} index={i} total={p.scenes.length} />
            <Exit frames={frames}>
              {s.type === "hook" ? <Hook s={s} theme={theme} /> : null}
              {s.type === "statement" ? <Statement s={s} theme={theme} /> : null}
              {s.type === "list" ? <List s={s} theme={theme} /> : null}
              {s.type === "price" ? <Price s={s} theme={theme} /> : null}
              {s.type === "cta" ? <Cta s={s} theme={theme} /> : null}
              {s.type === "tip" ? <Tip s={s} theme={theme} /> : null}
            </Exit>
          </Sequence>
        );
        from += frames;
        return el;
      })}
      <Sequence from={from} durationInFrames={OUTRO}>
        <Outro handle={p.handle} website={p.website} />
      </Sequence>
      {p.music ? (
        <Audio
          src={staticFile(p.music)}
          volume={(f) =>
            interpolate(f, [0, 10, durationInFrames - 30, durationInFrames], [0, p.voiceover ? 0.18 : 0.35, p.voiceover ? 0.18 : 0.35, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
      {p.voiceover ? <Audio src={staticFile(p.voiceover)} volume={1} /> : null}
    </AbsoluteFill>
  );
};
