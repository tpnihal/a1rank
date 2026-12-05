import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { mont } from "./fonts";

/* "Scroll wheel" reel (person's reference, Dec 5 2026): a hand scrolls a mouse while an arc of
   A1 Rank's 22 real website projects (Our Works on a1rank.com) spins above it, with a project counter.
   Music: Freesound 728685 (CC0). Scroll sound: Freesound 256459 (CC0). Background: Kling clip. */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const N = 22;
const STEP = 360 / N;
const GOLD = "#E3C68A";
const serif = "Cormorant";
export const worksWheelDuration = f(12.5);
const OUTRO = 9.4;

if (typeof document !== "undefined") {
  const face = new FontFace(serif, `url(${staticFile("fonts/Cormorant-italic-latin.woff2")}) format("woff2")`, { style: "italic", weight: "300 700" });
  face.load().then((x) => document.fonts.add(x)).catch(() => undefined);
}

// wheel position (in cards) over time: short drifts while the finger rolls, quick spins between
const KEYS: [number, number][] = [[0, 2], [0.35, 2.25], [0.8, 8], [1.95, 8.3], [2.3, 12], [3.4, 12.3], [3.75, 16], [4.9, 16.3], [5.25, 18], [6.35, 18.3], [6.9, 21], [9.4, 21.15]];
const posAt = (t: number) => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [a, pa] = KEYS[i];
    const [b, pb] = KEYS[i + 1];
    if (t <= b) {
      const fast = pb - pa > 1;
      return interpolate(t, [a, b], [pa, pb], { ...clamp, easing: fast ? (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) : (x) => x });
    }
  }
  return KEYS[KEYS.length - 1][1];
};
const SPINS = KEYS.filter((k, i) => i > 0 && k[1] - KEYS[i - 1][1] > 1).map((k, i) => KEYS[KEYS.indexOf(k) - 1][0]);

const Wheel: React.FC<{ fade: number }> = ({ fade }) => {
  const fr = useCurrentFrame();
  const t = fr / FPS;
  const p = posAt(t);
  const vel = Math.abs(posAt(t + 1 / FPS) - p) * FPS; // cards per second
  const blur = Math.min(10, vel * 0.35);
  const cx = 540;
  const cy = 1100;
  const R = 490;
  const center = ((Math.round(p) % N) + N) % N;
  const enter = spring({ frame: fr, fps: FPS, config: { damping: 18, stiffness: 120 } });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      {Array.from({ length: N }).map((_, i) => {
        let d = i - p;
        d = ((d % N) + N + N / 2) % N - N / 2; // -11..11
        const ang = d * STEP;
        if (Math.abs(ang) > 92) return null;
        const rad = (ang * Math.PI) / 180;
        const x = cx + Math.sin(rad) * R * enter;
        const y = cy - Math.cos(rad) * R * enter;
        const near = Math.max(0, 1 - Math.abs(d));
        const s = 1 + near * 0.32;
        const edge = interpolate(Math.abs(ang), [55, 92], [1, 0], clamp);
        const w = 170;
        const h = 283;
        return (
          <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${ang}deg) scale(${s})`, zIndex: Math.round(near * 10), opacity: edge * (0.55 + near * 0.45), filter: `blur(${blur}px) brightness(${0.62 + near * 0.38})` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 14, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,.55)", outline: i === center && vel < 3 ? `3px solid ${GOLD}` : "1px solid rgba(255,255,255,.18)", outlineOffset: 0 }}>
              <Img src={staticFile(`images/works/cards/c${String(i).padStart(2, "0")}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        );
      })}
      {/* counter */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", alignItems: "baseline", justifyContent: "center", gap: 14, color: GOLD, textShadow: "0 4px 20px rgba(0,0,0,.6)" }}>
        <span style={{ fontFamily: mont, fontWeight: 600, fontSize: 26, letterSpacing: 4 }}>PROJECT</span>
        <span style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 500, fontSize: 104, lineHeight: 1, filter: `blur(${blur * 0.4}px)` }}>{String(center + 1).padStart(2, "0")}</span>
        <span style={{ fontFamily: mont, fontWeight: 600, fontSize: 26, letterSpacing: 2 }}>/ {N}</span>
      </div>
    </AbsoluteFill>
  );
};

// top text: small sans phrases, then the key word in gold italic serif
const PHRASES: [number, number, string, boolean?][] = [
  [0.3, 1.5, "How many"],
  [1.5, 2.7, "websites did"],
  [2.7, 3.9, "we build for"],
  [3.9, 7.0, "UAE brands?", true],
  [7.0, OUTRO, "Yours is next.", true],
];
const TopText: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {PHRASES.map(([a, b, txt, big]) => {
        if (fr < f(a) || fr >= f(b)) return null;
        const p = spring({ frame: fr - f(a), fps: FPS, config: { damping: 16, stiffness: 200 } });
        const out = interpolate(fr, [f(b) - 4, f(b)], [0, 1], clamp);
        return (
          <div key={txt} style={{ position: "absolute", left: 60, right: 60, top: big ? 250 : 290, textAlign: "center", opacity: Math.min(1, p * 1.6) * (1 - out), transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - Math.min(1, p)) * 8 + out * 8}px)`, textShadow: "0 6px 30px rgba(0,0,0,.55)" }}>
            {big ? (
              <span style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 500, fontSize: 112, color: GOLD, letterSpacing: -1 }}>{txt}</span>
            ) : (
              <span style={{ fontFamily: mont, fontWeight: 600, fontSize: 52, color: "#fff" }}>{txt}</span>
            )}
          </div>
        );
      })}
    </>
  );
};

const IgGlyph: React.FC<{ size: number; color?: string; gradient?: number }> = ({ size, color = "#fff", gradient = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <defs>
      <linearGradient id="igg" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#FEDA75" />
        <stop offset=".35" stopColor="#FA7E1E" />
        <stop offset=".6" stopColor="#D62976" />
        <stop offset=".85" stopColor="#962FBF" />
        <stop offset="1" stopColor="#4F5BD5" />
      </linearGradient>
    </defs>
    <g fill="none" stroke={gradient > 0.5 ? "url(#igg)" : color} strokeWidth={1.9}>
      <rect x={2.5} y={2.5} width={19} height={19} rx={5.5} />
      <circle cx={12} cy={12} r={4.4} />
    </g>
    <circle cx={17.4} cy={6.6} r={1.25} fill={gradient > 0.5 ? "#D62976" : color} />
  </svg>
);

const Outro: React.FC = () => {
  const fr = useCurrentFrame();
  const p = spring({ frame: fr - 4, fps: FPS, config: { damping: 13, stiffness: 180 } });
  const q = spring({ frame: fr - 14, fps: FPS, config: { damping: 16, stiffness: 160 } });
  const grad = fr > 10 && fr < 60 ? 1 : 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 1.5), marginTop: -60 }}>
        <IgGlyph size={150} gradient={grad} />
      </div>
      <div style={{ fontFamily: mont, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: "#fff", marginTop: 26, opacity: Math.min(1, q * 1.5), transform: `translateY(${(1 - q) * 20}px)` }}>@A1RANK.CO</div>
      <div style={{ fontFamily: mont, fontWeight: 500, fontSize: 32, color: "rgba(255,255,255,.75)", marginTop: 56, opacity: Math.min(1, q * 1.5), textAlign: "center", lineHeight: 1.5 }}>
        DM us or tap the WhatsApp link
        <br />
        <span style={{ color: GOLD, fontWeight: 700 }}>a1rank.com</span>
      </div>
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{ src: string; at: number; volume: number; from?: number; len?: number }> = ({ src, at, volume, from = 0, len }) => (
  <Sequence from={f(at)} durationInFrames={len ? f(len) : undefined} layout="none">
    <Audio src={staticFile(src)} startFrom={f(from)} volume={volume} />
  </Sequence>
);

export const WorksWheelReel: React.FC = () => {
  const fr = useCurrentFrame();
  const total = worksWheelDuration;
  const dim = interpolate(fr, [f(OUTRO) - 6, f(OUTRO) + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("video/mouse-hand-loop.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.04 + fr * 0.0002})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.08) 40%, rgba(0,0,0,0) 65%, rgba(0,0,0,.2) 100%)" }} />
      <Wheel fade={1 - dim * 0.85} />
      <TopText />
      {/* handle, top right */}
      <div style={{ position: "absolute", right: 56, top: 470, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, opacity: 0.9 * (1 - dim) }}>
        <IgGlyph size={46} />
        <div style={{ fontFamily: mont, fontWeight: 600, fontSize: 18, letterSpacing: 2, color: "#fff" }}>@A1RANK.CO</div>
      </div>
      <AbsoluteFill style={{ background: `rgba(8,8,10,${dim * 0.82})` }} />
      {fr >= f(OUTRO) ? (
        <Sequence from={f(OUTRO)} layout="none">
          <Outro />
        </Sequence>
      ) : null}
      {/* sound: calm bed, soft wheel rolls while the finger scrolls, soft whoosh on each spin */}
      <Audio src={staticFile("music/works-wheel-lofi.mp3")} volume={(x) => interpolate(x, [0, 8, total - 30, total], [0, 0.32, 0.32, 0], clamp)} />
      {SPINS.map((t, i) => (
        <React.Fragment key={i}>
          <Sfx src="sfx-soft/mouse-scroll.mp3" at={Math.max(0, t - 0.15)} from={0} len={0.55} volume={0.5} />
          <Sfx src="sfx-soft/whoosh.mp3" at={t + 0.05} volume={0.09} />
        </React.Fragment>
      ))}
      <Sfx src="sfx-soft/tick.mp3" at={7.0} volume={0.12} />
      <Sfx src="sfx-soft/logo.mp3" at={OUTRO} volume={0.14} />
    </AbsoluteFill>
  );
};
