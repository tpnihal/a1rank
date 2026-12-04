import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";
import { SearchClimb } from "./SearchPage";
// softened (low-passed) effects and music so they sit calmly under the voice-over (person, Dec 4)
const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.3} />
  </Sequence>
);

/* 18.8 s WhatsApp-click ad: "Websites from AED 799" (person's brief, Dec 3 2026).
   Voice: Kokoro af_heart (Apache 2.0). Music: Freesound 666287 "techlife" by ddabs (CC0).
   Safe area: all text and key visuals between y=269 (14%) and y=1248 (65%). */

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ip = (fr: number, a: number, b: number, from = 0, to = 1) => interpolate(fr, [a, b], [from, to], clamp);
const rise = (fr: number, at: number, damping = 15) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 190 } });
const slam = (fr: number, at: number) => spring({ frame: fr - at, fps: FPS, config: { damping: 11, stiffness: 230 } });
const sc = (p: number, from: number) => interpolate(p, [0, 1, 1.4], [from, 1, 0.92], clamp);
const shakeOf = (fr: number, at: number, amp = 24, len = 9) => (fr >= at && fr < at + len ? (random(fr) - 0.5) * amp * (1 - (fr - at) / len) : 0);

const RED = brand.coral;
const NAVY = "#070B16";
const GREEN = "#25D366";
const TICK = "#1FBF5B";

// voice-over line windows (seconds), from out/ad799/timing.json
const L = [[0.05, 1.73], [1.82, 4.13], [4.22, 10.02], [10.11, 14.13], [14.22, 16.52], [16.61, 18.77], [19.31, 20.94]];
const T = { s1: 0, s2: 1.8, s3: 4.2, s4: 10.08, s5: 14.2, s6: 16.58, s7: 19.25, end: 21.7 };
export const ad799V3Duration = f(T.end);

const H: React.CSSProperties = { fontFamily: mont, fontWeight: 800, color: brand.white, textAlign: "center", lineHeight: 1.08, letterSpacing: -1 };

/* ------------------------------ Background ------------------------------ */
const Bg: React.FC = () => {
  const fr = useCurrentFrame();
  const x = 50 + Math.sin(fr / 45) * 20;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #04060C 0%, ${NAVY} 45%, #0B1226 100%)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}% 34%, rgba(240,70,81,.26) 0%, transparent 52%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${100 - x}% 70%, rgba(40,80,200,.16) 0%, transparent 50%)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.07) 1.5px, transparent 1.5px)", backgroundSize: "54px 54px", backgroundPosition: `0 ${-fr * 0.6}px`, opacity: 0.6 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/* ------------------------------ Scene shell ------------------------------ */
const Scene: React.FC<{ from: number; to: number; hold?: boolean; children: React.ReactNode }> = ({ from, to, hold, children }) => {
  const fr = useCurrentFrame();
  const a = f(from);
  const b = f(to);
  if (fr < a || fr >= b) return null;
  const inn = ip(fr - a, 0, 5);
  const out = hold ? 0 : ip(fr, b - 4, b);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, inn * 1.6) * (1 - out), transform: `translateX(${(1 - inn) * 140 - out * 180}px) scale(${1 + out * 0.04})`, filter: `blur(${(1 - inn) * 12 + out * 14}px)` }}>
      <Sequence from={a} durationInFrames={b - a} layout="none">
        {children}
      </Sequence>
    </AbsoluteFill>
  );
};

/* ------------------------------ Captions ------------------------------ */
// [line index, display words, index of the red key word, spoken length weight]
const CAPS: [number, string[], number, number][] = [
  [1, ["Your", "website", "should", "be"], 1, 22],
  [1, ["your", "24/7", "salesperson."], 2, 34],
  [2, ["A1", "Rank", "builds", "premium,"], 3, 24],
  [2, ["fast,", "mobile-first", "websites"], 0, 27],
  [2, ["for", "Dubai", "businesses,"], 1, 21],
  [2, ["or", "redesigns", "the", "one", "you", "have."], 1, 30],
  [3, ["Every", "package", "includes"], 1, 22],
  [3, ["a", "free,", "complete", "SEO", "setup"], 1, 30],
  [3, ["and", "Google-ready", "speed."], 2, 24],
];
const capTimes = (() => {
  const out: { a: number; b: number }[] = [];
  for (let li = 0; li < L.length; li++) {
    const idx = CAPS.map((c, i) => [c, i] as const).filter(([c]) => c[0] === li);
    const total = idx.reduce((t, [c]) => t + c[3], 0);
    let t = L[li][0];
    for (const [c, i] of idx) {
      const d = ((L[li][1] - L[li][0]) * c[3]) / total;
      out[i] = { a: t, b: t + d };
      t += d;
    }
  }
  return out;
})();
const Captions: React.FC = () => {
  const fr = useCurrentFrame();
  const t = fr / FPS;
  const i = capTimes.findIndex((c, k) => t >= c.a - 0.05 && t < (capTimes[k + 1] && CAPS[k + 1][0] === CAPS[k][0] ? capTimes[k + 1].a - 0.05 : c.b + 0.08));
  if (i < 0) return null;
  const [, words, key] = CAPS[i];
  const p = spring({ frame: fr - f(capTimes[i].a) + 2, fps: FPS, config: { damping: 15, stiffness: 280 } });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1128, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.86 + p * 0.14}) translateY(${(1 - p) * 16}px)`, opacity: Math.min(1, p * 1.5), background: "rgba(4,6,12,.9)", border: "2px solid rgba(255,255,255,.12)", borderRadius: 24, padding: "16px 34px", display: "flex", gap: 15, fontFamily: mont, fontWeight: 800, fontSize: 52, color: brand.white, boxShadow: "0 18px 50px rgba(0,0,0,.5)", whiteSpace: "nowrap" }}>
        {words.map((w, k) => (
          <span key={k} style={{ color: k === key ? RED : brand.white }}>{w}</span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------ Device mock-ups ------------------------------ */
const PhoneFrame: React.FC<{ w: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ w, children, style }) => {
  const s = w / 520;
  return (
    <div style={{ width: w, height: w * 2.05, borderRadius: 74 * s, background: "linear-gradient(145deg,#2a2d36,#0d0e12)", padding: 14 * s, boxShadow: "0 50px 120px rgba(0,0,0,.65), inset 0 0 0 2px #3b3f4a, 0 0 90px rgba(240,70,81,.16)", boxSizing: "border-box", ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 60 * s, overflow: "hidden", position: "relative", background: "#fff" }}>
        {children}
        <div style={{ position: "absolute", top: 16 * s, left: "50%", marginLeft: -62 * s, width: 124 * s, height: 34 * s, borderRadius: 20 * s, background: "#000", zIndex: 9 }} />
      </div>
    </div>
  );
};

// An outdated, slow site: grey table layout, broken images, stuck loader
const OldSite: React.FC<{ s: number }> = ({ s }) => {
  const fr = useCurrentFrame();
  const bar = 0.34 + Math.sin(fr / 9) * 0.015;
  return (
    <AbsoluteFill style={{ background: "#E9E6DC", fontFamily: "Times New Roman, serif" }}>
      <div style={{ height: 150 * s, background: "linear-gradient(#35507c,#1d2f52)", borderBottom: `${6 * s}px solid #c9a227` }} />
      <div style={{ display: "flex", gap: 8 * s, padding: 10 * s, background: "#c8c4b6" }}>
        {[1, 2, 3, 4].map((k) => (
          <div key={k} style={{ flex: 1, height: 34 * s, background: "#aaa594", border: `${2 * s}px outset #ddd` }} />
        ))}
      </div>
      <div style={{ padding: 22 * s }}>
        <div style={{ height: 220 * s, background: "#d3cfc2", border: `${2 * s}px solid #9d998b`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={70 * s} height={70 * s} viewBox="0 0 24 24" fill="none" stroke="#8d8979" strokeWidth={1.6}><rect x={3} y={4} width={18} height={16} /><path d="M3 16l5-5 4 4 3-3 6 6M3 4l18 16" /></svg>
        </div>
        {[92, 100, 78, 96, 60, 88, 70].map((wd, k) => (
          <div key={k} style={{ height: 15 * s, width: `${wd}%`, background: k % 3 === 0 ? "#3a55b4" : "#b4b0a2", marginTop: 16 * s }} />
        ))}
      </div>
      <AbsoluteFill style={{ background: "rgba(255,255,255,.72)", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 120 * s, height: 120 * s, borderRadius: "50%", border: `${13 * s}px solid #d0d0d0`, borderTopColor: "#555", transform: `rotate(${fr * 14}deg)` }} />
        <div style={{ width: 300 * s, height: 14 * s, background: "#d0d0d0", borderRadius: 8 * s, marginTop: 44 * s, overflow: "hidden" }}>
          <div style={{ width: `${bar * 100}%`, height: "100%", background: "#777" }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SouqMobile: React.FC<{ s: number; scroll: number }> = ({ s, scroll }) => (
  <AbsoluteFill style={{ background: "#FFF7D6" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 58 * s - scroll }}>
      <Img src={staticFile("images/souq/mobile.jpg")} style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 58 * s, background: "#FFF7D6", zIndex: 5 }} />
  </AbsoluteFill>
);
const LaptopFrame: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <div>
    <div style={{ width: w, height: w * 0.628, borderRadius: "22px 22px 0 0", background: "#15171d", padding: 14, boxSizing: "border-box", boxShadow: "0 40px 100px rgba(0,0,0,.6), inset 0 0 0 2px #343844" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 8, overflow: "hidden", background: "#fff", position: "relative" }}>{children}</div>
    </div>
    <div style={{ width: w * 1.14, height: 22, marginLeft: -w * 0.07, borderRadius: "0 0 18px 18px", background: "linear-gradient(#3a3e4a,#1b1d24)" }} />
  </div>
);
const SiteCard: React.FC<{ src: string; w: number }> = ({ src, w }) => (
  <div style={{ width: w, borderRadius: 20, overflow: "hidden", background: "#12151d", boxShadow: "0 40px 100px rgba(0,0,0,.65), inset 0 0 0 2px rgba(255,255,255,.14)" }}>
    <div style={{ height: 40, display: "flex", alignItems: "center", gap: 9, padding: "0 16px", background: "#1b1f2a" }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />)}
    </div>
    <Img src={staticFile(src)} style={{ width: "100%", height: w * 0.42, objectFit: "cover", objectPosition: "left top", display: "block" }} />
  </div>
);

// A sleek, mobile-first site that builds itself section by section (brand-styled, shapes only)
const NewSite: React.FC<{ s: number; start: number; step?: number }> = ({ s, start, step = 9 }) => {
  const fr = useCurrentFrame();
  const sec = (k: number) => {
    const p = rise(fr, start + k * step, 14);
    return { opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 60 * s}px) scale(${0.94 + p * 0.06})` } as React.CSSProperties;
  };
  return (
    <AbsoluteFill style={{ background: "#0B0B0D", padding: `${70 * s}px ${26 * s}px 0`, boxSizing: "border-box" }}>
      <div style={{ ...sec(0), display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 54 * s }} />
        <div style={{ width: 50 * s, height: 30 * s, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ height: 5 * s, borderRadius: 3 * s, background: "#fff" }} />)}
        </div>
      </div>
      <div style={{ ...sec(1), marginTop: 44 * s }}>
        <div style={{ height: 40 * s, width: "82%", borderRadius: 10 * s, background: "#fff" }} />
        <div style={{ height: 40 * s, width: "64%", borderRadius: 10 * s, background: brand.gradient, marginTop: 14 * s }} />
        <div style={{ height: 12 * s, width: "90%", borderRadius: 6 * s, background: "rgba(255,255,255,.3)", marginTop: 26 * s }} />
        <div style={{ height: 12 * s, width: "70%", borderRadius: 6 * s, background: "rgba(255,255,255,.3)", marginTop: 10 * s }} />
      </div>
      <div style={{ ...sec(2), marginTop: 30 * s, height: 62 * s, width: "62%", borderRadius: 40 * s, background: brand.gradient, boxShadow: "0 14px 40px rgba(236,37,99,.5)" }} />
      <div style={{ ...sec(3), marginTop: 34 * s, borderRadius: 22 * s, overflow: "hidden", height: 200 * s }}>
        <Img src={staticFile("images/regalskygold.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ ...sec(4), marginTop: 22 * s, display: "flex", gap: 16 * s }}>
        {[0, 1].map((k) => (
          <div key={k} style={{ flex: 1, height: 170 * s, borderRadius: 20 * s, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)", padding: 18 * s, boxSizing: "border-box" }}>
            <div style={{ width: 44 * s, height: 44 * s, borderRadius: 12 * s, background: brand.gradient }} />
            <div style={{ height: 12 * s, width: "80%", borderRadius: 6 * s, background: "rgba(255,255,255,.6)", marginTop: 20 * s }} />
            <div style={{ height: 10 * s, width: "60%", borderRadius: 6 * s, background: "rgba(255,255,255,.25)", marginTop: 10 * s }} />
          </div>
        ))}
      </div>
      <div style={{ ...sec(5), marginTop: 22 * s, height: 150 * s, borderRadius: 20 * s, background: "rgba(255,255,255,.08)" }} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 1. Problem ------------------------------ */
const HEAD1: [string, number, boolean?][] = [["Is", 0.05], ["your", 0.2], ["website", 0.38], ["losing", 0.8, true], ["you", 1.08], ["customers?", 1.22]];
const S1: React.FC = () => {
  const fr = useCurrentFrame();
  const enter = rise(fr, 0, 16);
  const leave = ip(fr, f(1.05), f(1.5));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 292, ...H, fontSize: 82, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px" }}>
        {HEAD1.map(([w, t, key]) => {
          const p = rise(fr, f(t), 13);
          return <span key={w} style={{ opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 46}px) scale(${key ? 0.9 + p * 0.1 : 1})`, color: key ? RED : brand.white, display: "inline-block" }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", transform: `translateY(${(1 - enter) * 500}px) rotate(${-3 + Math.sin(fr / 18) * 0.7}deg)` }}>
        <PhoneFrame w={470} style={{ filter: `saturate(${1 - leave * 0.6})` }}>
          <OldSite s={470 / 520} />
        </PhoneFrame>
      </div>
      {/* the visitor gives up and leaves */}
      <div style={{ position: "absolute", top: 760, left: 760 + leave * 420, opacity: ip(fr, f(0.5), f(0.7)) * (1 - ip(fr, f(1.35), f(1.6))), transform: `rotate(${leave * 14}deg)` }}>
        <div style={{ width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,.1)", border: "3px solid rgba(255,255,255,.5)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}>
          <svg width={86} height={86} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.9} strokeLinecap="round"><circle cx={12} cy={8} r={4} /><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7" /></svg>
        </div>
        <svg width={110} height={50} viewBox="0 0 44 20" style={{ position: "absolute", left: 160, top: 50, opacity: leave }} fill="none" stroke={RED} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"><path d="M2 10h38M30 2l10 8-10 8" /></svg>
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="tick" at={f(0.8)} volume={0.35} />
      <Sfx name="swoosh" at={f(1.05)} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 2. Shatter + red swipe ------------------------------ */
const S2: React.FC = () => {
  const fr = useCurrentFrame();
  const cols = 4;
  const rows = 7;
  const W = 470;
  const HH = W * 2.05;
  const swipe = ip(fr, 8, 22);
  const t1 = rise(fr, 16, 13);
  const t2 = slam(fr, 24);
  const t3 = rise(fr, 34, 13);
  const sh = shakeOf(fr, 0, 30, 8) + shakeOf(fr, 24, 16, 7);
  return (
    <AbsoluteFill style={{ transform: `translate(${sh}px, ${sh / 2}px)` }}>
      {/* shards of the old site */}
      <div style={{ position: "absolute", left: (1080 - W) / 2, top: 520, width: W, height: HH }}>
        {Array.from({ length: cols * rows }).map((_, i) => {
          const cx = i % cols;
          const cy = Math.floor(i / cols);
          const p = ip(fr, 0, 16) ** 0.7;
          const dx = (cx - 1.5) * 260 * p + (random(`x${i}`) - 0.5) * 300 * p;
          const dy = (cy - 3) * 150 * p + p * p * 500 + (random(`y${i}`) - 0.5) * 200 * p;
          return (
            <div key={i} style={{ position: "absolute", left: (cx * W) / cols, top: (cy * HH) / rows, width: W / cols, height: HH / rows, overflow: "hidden", transform: `translate(${dx}px, ${dy}px) rotate(${(random(`r${i}`) - 0.5) * 240 * p}deg) scale(${1 - p * 0.3})`, opacity: 1 - ip(fr, 9, 17), clipPath: i % 2 ? "polygon(0 0,100% 12%,88% 100%,6% 86%)" : "polygon(10% 0,100% 0,92% 90%,0 100%)" }}>
              <div style={{ position: "absolute", left: -(cx * W) / cols, top: -(cy * HH) / rows, width: W, height: HH, background: "#E9E6DC" }}>
                <div style={{ height: 150, background: "linear-gradient(#35507c,#1d2f52)" }} />
                <div style={{ margin: 22, height: 220, background: "#d3cfc2" }} />
              </div>
            </div>
          );
        })}
      </div>
      {/* red swipe */}
      <div style={{ position: "absolute", top: -200, bottom: -200, width: 900, left: -1100 + swipe * 2500, background: `linear-gradient(90deg, transparent, ${brand.flame} 30%, ${brand.pink} 70%, transparent)`, transform: "skewX(-16deg)", opacity: 0.95, filter: "blur(6px)" }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 420, ...H }}>
        <div style={{ fontSize: 86, opacity: Math.min(1, t1 * 1.5), transform: `translateY(${(1 - t1) * 60}px)` }}>Your website =</div>
        <div style={{ fontSize: 250, fontWeight: 900, lineHeight: 1.02, marginTop: 10, opacity: t2 > 0.01 ? 1 : 0, transform: `scale(${sc(t2, 2.4)})`, background: brand.gradient, WebkitBackgroundClip: "text", color: "transparent", letterSpacing: -6, filter: "drop-shadow(0 20px 60px rgba(236,37,99,.5))" }}>24/7</div>
        <div style={{ fontSize: 98, marginTop: 6, opacity: Math.min(1, t3 * 1.5), transform: `translateY(${(1 - t3) * 60}px)` }}>
          <span style={{ fontSize: 64, opacity: 0.8 }}>your </span>salesperson
        </div>
      </div>
      <Sfx name="impact" at={0} volume={0.55} />
      <Sfx name="swoosh" at={8} volume={0.6} />
      <Sfx name="pop" at={16} volume={0.4} />
      <Sfx name="impact" at={24} volume={0.5} />
      <Sfx name="pop" at={34} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 3. The new site ------------------------------ */
const Gauge: React.FC<{ at: number; size: number }> = ({ at, size }) => {
  const fr = useCurrentFrame();
  const p = spring({ frame: fr - at, fps: FPS, config: { damping: 13, stiffness: 60 } });
  const v = Math.min(99, Math.round(Math.min(1, p) * 99));
  const R = 42;
  const C = 2 * Math.PI * R;
  const pop = rise(fr, at - 6, 13);
  return (
    <div style={{ width: size, height: size, transform: `scale(${pop})`, borderRadius: "50%", background: "#0B0F1A", boxShadow: "0 30px 80px rgba(0,0,0,.7), 0 0 70px rgba(31,191,91,.35)", position: "relative" }}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={50} cy={50} r={R} fill="rgba(31,191,91,.12)" stroke="rgba(255,255,255,.1)" strokeWidth={7} />
        <circle cx={50} cy={50} r={R} fill="none" stroke={TICK} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${C * 0.99 * Math.min(1, p)} ${C}`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: mont, color: TICK }}>
        <div style={{ fontWeight: 800, fontSize: size * 0.4, lineHeight: 1 }}>{v}</div>
        <div style={{ fontWeight: 700, fontSize: size * 0.085, color: "rgba(255,255,255,.75)", marginTop: 6, letterSpacing: 1 }}>PageSpeed</div>
        <div style={{ fontWeight: 600, fontSize: size * 0.066, color: "rgba(255,255,255,.5)", marginTop: 2 }}>a1rank.com</div>
      </div>
    </div>
  );
};
const S3: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s3);
  const words: [string, number][] = [["Premium.", 5.35], ["Fast.", 6.0], ["Mobile-first.", 6.35]];
  const phoneIn = rise(fr, 2, 16);
  const shift = rise(fr, at(7.0), 17);
  const lap = rise(fr, at(7.0), 16);
  const reveal = ip(fr, at(7.25), at(8.0));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: 300, ...H, fontSize: 74, display: "flex", justifyContent: "center", gap: 22, whiteSpace: "nowrap" }}>
        {words.map(([w, t], k) => {
          const p = slam(fr, at(t));
          return <span key={w} style={{ display: "inline-block", opacity: p > 0.01 ? 1 : 0, transform: `scale(${sc(p, 1.8)})`, color: k === 1 ? RED : brand.white }}>{w}</span>;
        })}
      </div>
      {/* laptop */}
      <div style={{ position: "absolute", left: 300, top: 560, opacity: Math.min(1, lap * 1.5), transform: `translateX(${(1 - lap) * 700}px)` }}>
        <div style={{ width: 720, height: 452, borderRadius: "22px 22px 0 0", background: "#15171d", padding: 14, boxSizing: "border-box", boxShadow: "0 40px 100px rgba(0,0,0,.6), inset 0 0 0 2px #343844" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 8, overflow: "hidden", background: "#fff", position: "relative" }}>
            <Img src={staticFile("images/souq/desktop.jpg")} style={{ position: "absolute", left: 0, top: -interpolate(fr, [at(7.6), at(10.05)], [0, 330], clamp), width: "100%", display: "block" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${(1 - reveal) * 100}%`, background: "#fff" }} />
          </div>
        </div>
        <div style={{ width: 820, height: 22, marginLeft: -50, borderRadius: "0 0 18px 18px", background: "linear-gradient(#3a3e4a,#1b1d24)" }} />
      </div>
      {/* phone */}
      <div style={{ position: "absolute", top: 540 + shift * 70, left: 305 - shift * 235, transform: `translateY(${(1 - phoneIn) * 600}px) scale(${1 - shift * 0.3}) rotate(${-shift * 3}deg)`, transformOrigin: "left top" }}>
        <PhoneFrame w={470}>
          <SouqMobile s={470 / 520} scroll={interpolate(fr, [8, at(10.0)], [0, 900], { ...clamp, easing: Easing.inOut(Easing.quad) })} />
        </PhoneFrame>
      </div>
      <div style={{ position: "absolute", left: 740, top: 800 }}>
        <Gauge at={at(8.0)} size={280} />
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <Sfx key={k} name="tick" at={at(4.45) + k * 10} volume={0.3} />
      ))}
      {words.map(([w, t]) => (
        <Sfx key={w} name="pop" at={at(t)} volume={0.4} />
      ))}
      <Sfx name="whoosh" at={at(7.0)} volume={0.45} />
      <Sfx name="riser" at={at(7.8)} volume={0.25} />
      <Sfx name="notify" at={at(8.75)} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 4. Three ticks ------------------------------ */
const ROWS: [React.ReactNode, number][] = [
  [<><span style={{ color: RED }}>FREE</span> complete SEO setup</>, 10.7],
  [<>Google-ready speed</>, 12.2],
  [<>Redesign available</>, 13.25],
];
const S4: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 380, display: "flex", flexDirection: "column", gap: 40 }}>
        {ROWS.map(([txt, t], k) => {
          const row = rise(fr, at(t) - 4, 15);
          const tick = slam(fr, at(t));
          const draw = ip(fr, at(t) + 1, at(t) + 8);
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 34, opacity: Math.min(1, row * 1.5), transform: `translateX(${(1 - row) * 300}px)`, background: "rgba(255,255,255,.06)", border: "2px solid rgba(255,255,255,.12)", borderRadius: 36, padding: "38px 40px", boxShadow: "0 24px 60px rgba(0,0,0,.4)" }}>
              <div style={{ width: 104, height: 104, borderRadius: 26, background: TICK, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc(tick, 0)})`, boxShadow: "0 0 50px rgba(31,191,91,.6)" }}>
                <svg width={70} height={70} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round"><path d="M4.500 12.500l5 5L19.500 7" strokeDasharray={24} strokeDashoffset={24 * (1 - draw)} /></svg>
              </div>
              <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 48, color: brand.white, lineHeight: 1.1, letterSpacing: -1, whiteSpace: "nowrap" }}>{txt}</div>
            </div>
          );
        })}
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      {ROWS.map(([, t], k) => (
        <React.Fragment key={k}>
          <Sfx name="tick" at={at(t)} volume={0.6} />
          <Sfx name="pop" at={at(t) + 1} volume={0.35} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

/* ------------------------------ 5. Price ------------------------------ */
const S5: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s5);
  const tag = slam(fr, at(14.45));
  const price = slam(fr, at(15.3));
  const sh = shakeOf(fr, at(14.45), 18) + shakeOf(fr, at(15.3), 34, 11);
  const burst = ip(fr, at(15.3), at(15.3) + 14);
  return (
    <AbsoluteFill style={{ transform: `translate(${sh}px, ${sh / 2}px)` }}>
      {/* impact burst */}
      <div style={{ position: "absolute", left: 540 - 520, top: 760 - 520, width: 1040, height: 1040, borderRadius: "50%", border: `${14 * (1 - burst)}px solid ${RED}`, transform: `scale(${0.3 + burst * 0.9})`, opacity: burst > 0 ? 1 - burst : 0 }} />
      {Array.from({ length: 14 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 540, top: 760, width: 8, height: 90, marginLeft: -4, background: i % 2 ? RED : "#fff", borderRadius: 4, transform: `rotate(${i * 25.7}deg) translateY(${-280 - burst * 330}px) scaleY(${1 - burst})`, opacity: burst > 0 && burst < 1 ? 1 : 0 }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", opacity: tag > 0.01 ? 1 : 0 }}>
        <div style={{ transform: `scale(${sc(tag, 2.6)}) rotate(${-5 + (1 - Math.min(1, tag)) * -18 + Math.sin(fr / 14) * 0.8}deg)`, transformOrigin: "20% 0%", width: 900, background: brand.gradient, borderRadius: 60, padding: "78px 40px 66px", boxSizing: "border-box", boxShadow: "0 50px 130px rgba(236,37,99,.55), inset 0 0 0 4px rgba(255,255,255,.25)", position: "relative", textAlign: "center" }}>
          <div style={{ position: "absolute", left: 60, top: 54, width: 56, height: 56, borderRadius: "50%", background: NAVY, boxShadow: "inset 0 4px 10px rgba(0,0,0,.6)" }} />
          <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 70, color: brand.white, letterSpacing: -1 }}>Websites from</div>
          <div style={{ fontFamily: mont, fontWeight: 900, fontSize: 196, lineHeight: 1.02, color: brand.white, letterSpacing: -6, marginTop: 6, whiteSpace: "nowrap", opacity: price > 0.01 ? 1 : 0, transform: `scale(${sc(price, 2.2)})`, textShadow: "0 16px 50px rgba(0,0,0,.35)" }}>AED 799</div>
        </div>
      </div>
      <Sfx name="riser" at={at(14.25)} volume={0.3} />
      <Sfx name="whoosh" at={at(14.4)} volume={0.5} />
      <Sfx name="impact" at={at(15.3)} volume={0.95} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 6. What we build ------------------------------ */
const TABS: [string, number][] = [["E-commerce", 16.62], ["Corporate", 17.55], ["& more", 18.32]];
const SVC: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s6);
  const active = TABS.reduce((a, [, t], k) => (fr >= at(t) ? k : a), 0);
  const show = (k: number) => {
    const a = at(TABS[k][1]);
    const b = k < 2 ? at(TABS[k + 1][1]) : 9999;
    const p = rise(fr, a, 16);
    return { p, vis: fr >= a && fr < b, st: { opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * 160}px)` } as React.CSSProperties };
  };
  const e = show(0);
  const c = show(1);
  const m = show(2);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: 292, display: "flex", gap: 14, padding: 12, borderRadius: 60, background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.14)" }}>
        {TABS.map(([label, t], k) => {
          const on = active === k && fr >= at(t);
          const p = rise(fr, at(t), 13);
          return <div key={label} style={{ flex: k === 2 ? 0.8 : 1.15, textAlign: "center", padding: "24px 0", borderRadius: 46, fontFamily: mont, fontWeight: 800, fontSize: 43, letterSpacing: -1, whiteSpace: "nowrap", color: on ? "#fff" : "rgba(255,255,255,.5)", background: on ? brand.gradient : "transparent", transform: `scale(${on ? 0.9 + p * 0.1 : 1})` }}>{label}</div>;
        })}
      </div>
      {e.vis && (
        <AbsoluteFill style={e.st}>
          <div style={{ position: "absolute", left: 70, top: 540 }}>
            <LaptopFrame w={800}>
              <Img src={staticFile("images/souq/desktop.jpg")} style={{ position: "absolute", left: 0, top: -interpolate(fr, [at(16.7), at(17.6)], [0, 260], clamp), width: "100%", display: "block" }} />
            </LaptopFrame>
          </div>
          <div style={{ position: "absolute", left: 640, top: 700 }}>
            <PhoneFrame w={320}>
              <SouqMobile s={320 / 520} scroll={interpolate(fr, [at(16.7), at(17.6)], [120, 460], clamp)} />
            </PhoneFrame>
          </div>
        </AbsoluteFill>
      )}
      {c.vis && (
        <AbsoluteFill style={c.st}>
          <div style={{ position: "absolute", left: 60, top: 520 }}><SiteCard src="images/alrawabidairy.jpg" w={860} /></div>
          <div style={{ position: "absolute", left: 160, top: 900 }}><SiteCard src="images/regalskygold.jpg" w={860} /></div>
        </AbsoluteFill>
      )}
      {m.vis && (
        <AbsoluteFill style={m.st}>
          {["images/souq/desktop.jpg", "images/alrawabidairy.jpg", "images/regalskygold.jpg", "images/rogersdenim.jpg"].map((src, k) => {
            const p = rise(fr, at(TABS[2][1]) + k * 3, 15);
            return <div key={src} style={{ position: "absolute", left: 150 + (k % 2) * 80, top: 500 + k * 200, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 80}px) rotate(${(k - 1.5) * 2.5}deg)` }}><SiteCard src={src} w={700} /></div>;
          })}
        </AbsoluteFill>
      )}
      <Sfx name="whoosh" at={0} volume={0.45} />
      {TABS.map(([label, t]) => <Sfx key={label} name="pop" at={at(t)} volume={0.4} />)}
      {TABS.slice(1).map(([label, t]) => <Sfx key={label} name="swoosh" at={at(t) - 2} volume={0.35} />)}
    </AbsoluteFill>
  );
};

/* ------------------------------ 7. CTA ------------------------------ */
const S6: React.FC = () => {
  const fr = useCurrentFrame();
  const logo = rise(fr, 2, 13);
  const bub = slam(fr, 8);
  const txt = rise(fr, 12, 14);
  const pulse = 1 + Math.sin(fr / 4.2) * 0.05;
  const bob = Math.abs(Math.sin(fr / 6)) * 34;
  const ring = (fr % 34) / 34;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 286, display: "flex", justifyContent: "center", opacity: Math.min(1, logo * 1.5), transform: `scale(${0.7 + logo * 0.3})` }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 150 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 250, height: 250, transform: `scale(${sc(bub, 0) * pulse})` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `6px solid ${GREEN}`, transform: `scale(${1 + ring * 0.7})`, opacity: 1 - ring }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: GREEN, boxShadow: "0 30px 90px rgba(37,211,102,.55)" }} />
          <svg viewBox="0 0 100 100" width={250} height={250} style={{ position: "absolute", inset: 0 }}>
            <path d="M50 22c-15.500 0-28 12-28 26.800 0 5.200 1.600 10 4.300 14.100L22 78l15.800-4.100c3.700 1.800 7.800 2.800 12.200 2.800 15.500 0 28-12 28-26.800S65.500 22 50 22z" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
            <path d="M40.500 37.500c-1.500 0-3.500 2-3.500 5 0 9 11.500 20.500 20.500 20.500 3 0 5-2 5-3.500l-5.500-3.500-2.500 2.500c-3-1-8.500-6.500-9.500-9.500l2.500-2.500z" fill="#fff" />
          </svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 770, ...H, fontSize: 84, opacity: Math.min(1, txt * 1.5), transform: `translateY(${(1 - txt) * 50}px)` }}>
        Tap <span style={{ color: GREEN }}>WhatsApp</span>
        <br />
        for a <span style={{ color: RED }}>FREE</span> quote
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010 + bob, display: "flex", justifyContent: "center", opacity: txt }}>
        <svg width={150} height={200} viewBox="0 0 60 80" fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 24px rgba(37,211,102,.7))" }}><path d="M30 6v64M8 48l22 24 22-24" /></svg>
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="notify" at={8} volume={0.6} />
      <Sfx name="pop" at={12} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ------------------------------ Ad ------------------------------ */
const CtaVideo: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile("video/happy-website.mp4")} startFrom={72} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.04 + fr * 0.0004})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,6,12,.8) 0%, rgba(4,6,12,.68) 60%, rgba(4,6,12,.5) 100%)" }} />
    </AbsoluteFill>
  );
};

/* Darkened real footage behind a scene (Kling b-roll). */
const VideoBg: React.FC<{ src: string; from: number; to: number; startFrom?: number; rate?: number; dark?: number }> = ({ src, from, to, startFrom = 0, rate = 1, dark = 0.6 }) => {
  const fr = useCurrentFrame();
  const a = f(from);
  const b = f(to);
  if (fr < a || fr >= b) return null;
  const k = fr - a;
  return (
    <AbsoluteFill style={{ opacity: ip(k, 0, 6) }}>
      <Sequence from={a} durationInFrames={b - a} layout="none">
        <OffthreadVideo src={staticFile(src)} startFrom={startFrom} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + k * 0.0005})` }} />
      </Sequence>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(4,6,12,${dark + 0.14}) 0%, rgba(4,6,12,${dark}) 45%, rgba(4,6,12,${dark + 0.1}) 100%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, rgba(240,70,81,.16) 0%, transparent 55%)" }} />
    </AbsoluteFill>
  );
};

const SeoBg: React.FC = () => {
  const fr = useCurrentFrame();
  const a = f(T.s4);
  const b = f(T.s5);
  if (fr < a || fr >= b) return null;
  return (
    <AbsoluteFill style={{ opacity: ip(fr - a, 0, 6) }}>
      <Sequence from={a} durationInFrames={b - a} layout="none"><SearchClimb start={26} /></Sequence>
    </AbsoluteFill>
  );
};

export const Ad799V3: React.FC<{ noMusic?: boolean; ctaVideo?: boolean; noVo?: boolean; skipS1?: boolean; broll?: boolean; seoSearch?: boolean }> = ({ noMusic, ctaVideo, noVo, skipS1, broll, seoSearch }) => {
  const total = ad799V3Duration;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Bg />
      {broll ? (
        <>
          <VideoBg src="video/b-night.mp4" from={T.s2} to={T.s3} startFrom={36} dark={0.5} />
          <VideoBg src="video/b-studio.mp4" from={T.s3} to={T.s4} rate={0.84} dark={0.62} />
          {seoSearch ? <SeoBg /> : <VideoBg src="video/b-shop.mp4" from={T.s4} to={T.s5} dark={0.66} />}
          <VideoBg src="video/b-studio.mp4" from={T.s6} to={T.s7} startFrom={48} dark={0.74} />
        </>
      ) : null}
      {skipS1 ? null : <Scene from={T.s1} to={T.s2}><S1 /></Scene>}
      <Scene from={T.s2} to={T.s3}><S2 /></Scene>
      <Scene from={T.s3} to={T.s4}><S3 /></Scene>
      <Scene from={T.s4} to={T.s5}><S4 /></Scene>
      <Scene from={T.s5} to={T.s6}><S5 /></Scene>
      <Scene from={T.s6} to={T.s7}><SVC /></Scene>
      <Scene from={T.s7} to={T.end} hold>{ctaVideo ? <CtaVideo /> : null}<S6 /></Scene>
      <Captions />
      {noVo ? null : <Audio src={staticFile("vo/ad799-v2.mp3")} volume={1.25} />}
      {noMusic ? null : <Audio src={staticFile("music/ad799-techhouse-soft.mp3")} volume={(fr) => interpolate(fr, [0, 6, total - 16, total], [0, 0.05, 0.05, 0], clamp)} />}
    </AbsoluteFill>
  );
};
