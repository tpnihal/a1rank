import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";

/* "Websites from AED 799" WhatsApp-click ad, premium rebuild (Dec 4 2026).
   Voice: Kokoro af_heart (Apache 2.0). Music + SFX: Freesound CC0 (see public/CREDITS.txt).
   Real site shown: souqonlinestore.com (built by A1 Rank). Text stays between y=269 and y=1248. */

// effects sit well under the voice-over
const SFX_GAIN = 0.5;
const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={volume * SFX_GAIN} />
  </Sequence>
);

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ip = (fr: number, a: number, b: number, from = 0, to = 1) => interpolate(fr, [a, b], [from, to], clamp);
const ease = (fr: number, a: number, b: number, from = 0, to = 1) => interpolate(fr, [a, b], [from, to], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
const io = (fr: number, a: number, b: number, from = 0, to = 1) => interpolate(fr, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const rise = (fr: number, at: number, damping = 15) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 190 } });
const slam = (fr: number, at: number) => spring({ frame: fr - at, fps: FPS, config: { damping: 11, stiffness: 230 } });
const sc = (p: number, from: number) => interpolate(p, [0, 1, 1.4], [from, 1, 0.92], clamp);
const shakeOf = (fr: number, at: number, amp = 24, len = 9) => (fr >= at && fr < at + len ? (random(fr) - 0.5) * amp * (1 - (fr - at) / len) : 0);

const RED = brand.coral;
const NAVY = "#060914";
const GREEN = "#25D366";
const TICK = "#1FBF5B";

// voice-over line windows (seconds)
const L = [[0.05, 1.73], [1.82, 4.13], [4.22, 10.02], [10.11, 14.13], [14.22, 16.52], [16.61, 18.77], [19.31, 20.94]];
const T = { s1: 0, s2: 1.8, s3: 4.2, s4: 10.08, s5: 14.2, s6: 16.58, s7: 19.25, end: 21.7 };
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7];
export const ad799V2Duration = f(T.end);

const H: React.CSSProperties = { fontFamily: mont, fontWeight: 800, color: brand.white, textAlign: "center", lineHeight: 1.08, letterSpacing: -1 };
const P3D: React.CSSProperties = { perspective: 1700, perspectiveOrigin: "50% 42%" };

/* ------------------------------ Background: depth, floor grid, bokeh ------------------------------ */
const Bg: React.FC = () => {
  const fr = useCurrentFrame();
  const x = 50 + Math.sin(fr / 50) * 22;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #03040A 0%, ${NAVY} 42%, #0A1024 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 38% at ${x}% 30%, rgba(240,70,81,.34) 0%, transparent 70%)`, filter: "blur(30px)" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 34% at ${100 - x}% 72%, rgba(50,90,230,.24) 0%, transparent 70%)`, filter: "blur(30px)" }} />
      {/* perspective floor */}
      <div style={{ position: "absolute", left: -600, right: -600, top: 1180, height: 1300, transform: "perspective(900px) rotateX(64deg)", transformOrigin: "50% 0%", backgroundImage: "linear-gradient(rgba(255,255,255,.11) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.11) 2px, transparent 2px)", backgroundSize: "120px 120px", backgroundPosition: `0 ${(fr * 5) % 120}px`, maskImage: "linear-gradient(180deg, transparent 0%, #000 22%, transparent 92%)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 22%, transparent 92%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, height: 90, background: "radial-gradient(ellipse 50% 100% at 50% 50%, rgba(240,70,81,.4), transparent 70%)", filter: "blur(20px)" }} />
      {/* bokeh */}
      {Array.from({ length: 26 }).map((_, i) => {
        const z = 0.35 + random(`z${i}`) * 1.1;
        const size = 8 + z * 26;
        const px = random(`x${i}`) * 1080 + Math.sin(fr / 40 + i) * 30 * z;
        const py = ((random(`y${i}`) * 2200 - fr * 2.2 * z) % 2200 + 2200) % 2200 - 140;
        return <div key={i} style={{ position: "absolute", left: px, top: py, width: size, height: size, borderRadius: "50%", background: i % 3 === 0 ? "rgba(255,110,110,.85)" : "rgba(255,255,255,.75)", opacity: 0.1 + 0.16 * z, filter: `blur(${2 + z * 5}px)` }} />;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, transparent 48%, rgba(0,0,0,.72) 100%)" }} />
    </AbsoluteFill>
  );
};

/* film grain + light leaks on every cut */
const Finish: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {CUTS.map((c) => {
        const k = fr - f(c) + 3;
        if (k < 0 || k > 16) return null;
        const p = k / 16;
        return (
          <AbsoluteFill key={c} style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
            <div style={{ position: "absolute", top: -300, bottom: -300, width: 620, left: -700 + p * 2100, transform: "skewX(-20deg)", background: "linear-gradient(90deg, transparent, rgba(255,70,60,.75) 35%, rgba(255,214,190,.95) 55%, rgba(255,60,120,.6) 75%, transparent)", filter: "blur(46px)", opacity: Math.sin(p * Math.PI) }} />
            <AbsoluteFill style={{ background: "#fff", opacity: k < 6 ? 0.22 * (1 - Math.abs(k - 3) / 3) : 0 }} />
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ opacity: 0.085, mixBlendMode: "overlay", pointerEvents: "none" }}>
        <svg width="100%" height="100%">
          <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={fr % 12} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};

/* ------------------------------ Scene shell: zoom-through cuts with blur ------------------------------ */
const Scene: React.FC<{ from: number; to: number; hold?: boolean; children: React.ReactNode }> = ({ from, to, hold, children }) => {
  const fr = useCurrentFrame();
  const a = f(from);
  const b = f(to);
  if (fr < a || fr >= b) return null;
  const inn = ease(fr - a, 0, 9);
  const out = hold ? 0 : ip(fr, b - 5, b) ** 2;
  const drift = 1 + ((fr - a) / (b - a)) * 0.035;
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, inn * 2.4) * (1 - out * 0.85), transform: `scale(${(1.32 - inn * 0.32) * drift * (1 - out * 0.22)})`, filter: `blur(${(1 - inn) * 22 + out * 20}px)` }}>
      <Sequence from={a} durationInFrames={b - a} layout="none">
        {children}
      </Sequence>
    </AbsoluteFill>
  );
};

/* ------------------------------ Captions ------------------------------ */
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
    <div style={{ position: "absolute", left: 0, right: 0, top: 1132, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.86 + p * 0.14}) translateY(${(1 - p) * 16}px)`, opacity: Math.min(1, p * 1.5), background: "linear-gradient(180deg, rgba(16,20,34,.94), rgba(4,6,12,.94))", border: "2px solid rgba(255,255,255,.16)", borderRadius: 26, padding: "16px 34px", display: "flex", gap: 15, fontFamily: mont, fontWeight: 800, fontSize: 52, color: brand.white, boxShadow: "0 18px 60px rgba(0,0,0,.6), 0 0 40px rgba(240,70,81,.18)", whiteSpace: "nowrap" }}>
        {words.map((w, k) => (
          <span key={k} style={{ color: k === key ? RED : brand.white, textShadow: k === key ? "0 0 26px rgba(240,70,81,.6)" : undefined }}>{w}</span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------ Devices ------------------------------ */
const Glare: React.FC<{ at: number; len?: number }> = ({ at, len = 22 }) => {
  const fr = useCurrentFrame();
  const p = ip(fr, at, at + len);
  if (p <= 0 || p >= 1) return null;
  return <div style={{ position: "absolute", top: "-20%", bottom: "-20%", width: "45%", left: `${-50 + p * 160}%`, transform: "skewX(-18deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.38), transparent)", zIndex: 8 }} />;
};
const PhoneFrame: React.FC<{ w: number; children: React.ReactNode; style?: React.CSSProperties; glow?: string }> = ({ w, children, style, glow = "rgba(240,70,81,.28)" }) => {
  const s = w / 520;
  return (
    <div style={{ width: w, height: w * 2.05, borderRadius: 78 * s, background: "linear-gradient(135deg,#5b606e 0%,#15171c 22%,#0a0b0e 60%,#3a3e49 100%)", padding: 13 * s, boxShadow: `0 60px 130px rgba(0,0,0,.75), 0 0 110px ${glow}, inset 0 0 0 ${2 * s}px rgba(255,255,255,.16)`, boxSizing: "border-box", ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 64 * s, overflow: "hidden", position: "relative", background: "#fff", boxShadow: "inset 0 0 0 3px #000" }}>
        {children}
        <div style={{ position: "absolute", top: 15 * s, left: "50%", marginLeft: -62 * s, width: 124 * s, height: 34 * s, borderRadius: 20 * s, background: "#000", zIndex: 9 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,.2) 0%, transparent 28%, transparent 100%)", zIndex: 7 }} />
      </div>
    </div>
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
const Laptop: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => {
  const s = w / 720;
  return (
    <div>
      <div style={{ width: w, height: w * 0.635, borderRadius: `${22 * s}px ${22 * s}px 0 0`, background: "linear-gradient(145deg,#3a3e4a,#0d0e12 30%)", padding: 13 * s, boxSizing: "border-box", boxShadow: "0 50px 120px rgba(0,0,0,.7), inset 0 0 0 2px rgba(255,255,255,.14), 0 0 100px rgba(60,100,240,.22)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 7 * s, overflow: "hidden", background: "#fff", position: "relative" }}>
          {children}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(255,255,255,.16) 0%, transparent 30%)" }} />
        </div>
      </div>
      <div style={{ width: w * 1.14, height: 24 * s, marginLeft: -w * 0.07, borderRadius: `0 0 ${20 * s}px ${20 * s}px`, background: "linear-gradient(#6b7080,#1b1d24 60%)", boxShadow: "0 30px 60px rgba(0,0,0,.6)" }} />
    </div>
  );
};
const SouqDesktop: React.FC<{ scroll: number }> = ({ scroll }) => (
  <Img src={staticFile("images/souq/desktop.jpg")} style={{ position: "absolute", left: 0, top: -scroll, width: "100%", display: "block" }} />
);

// An outdated, slow site: grey table layout, broken image, stuck loader
const OldSite: React.FC<{ s: number }> = ({ s }) => {
  const fr = useCurrentFrame();
  const bar = 0.34 + Math.sin(fr / 9) * 0.015;
  return (
    <AbsoluteFill style={{ background: "#E9E6DC" }}>
      <div style={{ height: 150 * s, background: "linear-gradient(#35507c,#1d2f52)", borderBottom: `${6 * s}px solid #c9a227` }} />
      <div style={{ display: "flex", gap: 8 * s, padding: 10 * s, background: "#c8c4b6" }}>
        {[1, 2, 3, 4].map((k) => <div key={k} style={{ flex: 1, height: 34 * s, background: "#aaa594", border: `${2 * s}px outset #ddd` }} />)}
      </div>
      <div style={{ padding: 22 * s }}>
        <div style={{ height: 220 * s, background: "#d3cfc2", border: `${2 * s}px solid #9d998b`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={70 * s} height={70 * s} viewBox="0 0 24 24" fill="none" stroke="#8d8979" strokeWidth={1.6}><rect x={3} y={4} width={18} height={16} /><path d="M3 16l5-5 4 4 3-3 6 6M3 4l18 16" /></svg>
        </div>
        {[92, 100, 78, 96, 60, 88, 70].map((wd, k) => <div key={k} style={{ height: 15 * s, width: `${wd}%`, background: k % 3 === 0 ? "#3a55b4" : "#b4b0a2", marginTop: 16 * s }} />)}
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

/* ------------------------------ 1. Problem ------------------------------ */
const HEAD1: [string, number, boolean?][] = [["Is", 0.05], ["your", 0.2], ["website", 0.38], ["losing", 0.8, true], ["you", 1.08], ["customers?", 1.22]];
const S1: React.FC = () => {
  const fr = useCurrentFrame();
  const enter = rise(fr, 0, 17);
  const glitch = fr > f(1.25) ? (random(`g${Math.floor(fr / 2)}`) - 0.5) * 26 : 0;
  const ry = interpolate(fr, [0, f(1.8)], [26, -12]);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 292, ...H, fontSize: 82, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px" }}>
        {HEAD1.map(([w, t, key]) => {
          const p = rise(fr, f(t), 13);
          return (
            <span key={w} style={{ display: "inline-block", overflow: "hidden", padding: "0 4px 10px" }}>
              <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 110}%) rotate(${(1 - p) * 6}deg)`, color: key ? RED : brand.white, textShadow: key ? "0 0 40px rgba(240,70,81,.7)" : "0 6px 30px rgba(0,0,0,.5)" }}>{w}</span>
            </span>
          );
        })}
      </div>
      <AbsoluteFill style={P3D}>
        <div style={{ position: "absolute", left: (1080 - 450) / 2, top: 610, transform: `translateY(${(1 - enter) * 700}px) rotateY(${ry}deg) rotateX(${8 - enter * 2}deg) rotateZ(-3deg) translateX(${glitch}px)`, transformStyle: "preserve-3d" }}>
          <PhoneFrame w={450} glow="rgba(240,70,81,.45)">
            <OldSite s={450 / 520} />
            {fr > f(1.25) && <AbsoluteFill style={{ background: "rgba(240,70,81,.28)", mixBlendMode: "multiply", zIndex: 6 }} />}
          </PhoneFrame>
        </div>
      </AbsoluteFill>
      {/* warning chip */}
      {(() => {
        const p = slam(fr, f(0.8));
        return (
          <div style={{ position: "absolute", left: 640, top: 760, transform: `scale(${sc(p, 0)}) rotate(8deg)`, opacity: p > 0.01 ? 1 : 0, width: 170, height: 170, borderRadius: 44, background: brand.gradient, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 80px rgba(236,37,99,.6), inset 0 0 0 3px rgba(255,255,255,.3)" }}>
            <svg width={104} height={104} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M3 7l6 6 4-4 8 8" /><path d="M15 17h6v-6" /></svg>
          </div>
        );
      })()}
      <Sfx name="whooshA" at={0} volume={0.7} />
      <Sfx name="click" at={f(0.2)} volume={0.6} />
      <Sfx name="hit2" at={f(0.8)} volume={0.55} />
      <Sfx name="riser2" at={f(0.2)} volume={0.5} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 2. Shatter + red swipe ------------------------------ */
const S2: React.FC = () => {
  const fr = useCurrentFrame();
  const cols = 5;
  const rows = 9;
  const W = 480;
  const HH = W * 2.05;
  const swipe = ip(fr, 6, 20);
  const t1 = rise(fr, 14, 13);
  const t2 = slam(fr, 4);
  const t3 = rise(fr, 22, 13);
  const sh = shakeOf(fr, 0, 40, 10) + shakeOf(fr, 4, 26, 9);
  const shine = ip(fr, 26, 52);
  return (
    <AbsoluteFill style={{ transform: `translate(${sh}px, ${sh / 2}px)` }}>
      <AbsoluteFill style={P3D}>
        <div style={{ position: "absolute", left: (1080 - W) / 2, top: 520, width: W, height: HH, transformStyle: "preserve-3d" }}>
          {Array.from({ length: cols * rows }).map((_, i) => {
            const cx = i % cols;
            const cy = Math.floor(i / cols);
            const p = ip(fr, 0, 22) ** 0.6;
            const dx = (cx - 2) * 300 * p + (random(`x${i}`) - 0.5) * 420 * p;
            const dy = (cy - 4) * 170 * p + p * p * 420 + (random(`y${i}`) - 0.5) * 260 * p;
            const dz = (random(`z${i}`) - 0.25) * 900 * p;
            return (
              <div key={i} style={{ position: "absolute", left: (cx * W) / cols, top: (cy * HH) / rows, width: W / cols, height: HH / rows, overflow: "hidden", transform: `translate3d(${dx}px, ${dy}px, ${dz}px) rotateX(${(random(`a${i}`) - 0.5) * 540 * p}deg) rotateY(${(random(`b${i}`) - 0.5) * 540 * p}deg) rotateZ(${(random(`r${i}`) - 0.5) * 200 * p}deg)`, opacity: 1 - ip(fr, 12, 24), clipPath: i % 3 === 0 ? "polygon(0 0,100% 18%,80% 100%,8% 80%)" : i % 3 === 1 ? "polygon(14% 0,100% 0,90% 86%,0 100%)" : "polygon(0 10%,86% 0,100% 100%,20% 90%)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.7)" }}>
                <div style={{ position: "absolute", left: -(cx * W) / cols, top: -(cy * HH) / rows, width: W, height: HH, background: "#E9E6DC" }}>
                  <div style={{ height: 150, background: "linear-gradient(#35507c,#1d2f52)" }} />
                  <div style={{ margin: 22, height: 220, background: "#d3cfc2" }} />
                  <div style={{ margin: 22, height: 300, background: "#c9c5b7" }} />
                </div>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,.75), transparent 60%)" }} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {/* shock ring + red swipe */}
      <div style={{ position: "absolute", left: 540 - 600, top: 880 - 600, width: 1200, height: 1200, borderRadius: "50%", border: `${22 * (1 - ip(fr, 0, 16))}px solid #fff`, transform: `scale(${0.1 + ip(fr, 0, 16) * 1.2})`, opacity: 1 - ip(fr, 0, 16) }} />
      <div style={{ position: "absolute", top: -200, bottom: -200, width: 1000, left: -1200 + swipe * 2700, background: `linear-gradient(90deg, transparent, ${brand.flame} 30%, ${brand.pink} 70%, transparent)`, transform: "skewX(-16deg)", opacity: 0.95, filter: "blur(10px)" }} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 400, ...H }}>
        <div style={{ fontSize: 86, opacity: Math.min(1, t1 * 1.5), transform: `translateY(${(1 - t1) * 60}px)`, textShadow: "0 8px 40px rgba(0,0,0,.6)" }}>Your website =</div>
        <div style={{ position: "relative", display: "inline-block", marginTop: 6, opacity: t2 > 0.01 ? 1 : 0, transform: `scale(${sc(t2, 3)})` }}>
          <div style={{ fontSize: 290, fontWeight: 900, lineHeight: 1.02, background: `linear-gradient(${100 + shine * 60}deg, ${brand.flame}, ${brand.pink} 45%, #fff ${40 + shine * 40}%, ${brand.pink} ${58 + shine * 40}%)`, WebkitBackgroundClip: "text", color: "transparent", letterSpacing: -8, filter: "drop-shadow(0 24px 70px rgba(236,37,99,.65))" }}>24/7</div>
        </div>
        <div style={{ fontSize: 100, marginTop: 0, opacity: Math.min(1, t3 * 1.5), transform: `translateY(${(1 - t3) * 60}px)`, textShadow: "0 8px 40px rgba(0,0,0,.6)" }}>
          <span style={{ fontSize: 64, opacity: 0.8 }}>your </span>salesperson
        </div>
      </div>
      {/* sparks */}
      {Array.from({ length: 22 }).map((_, i) => {
        const p = ip(fr, 4, 30);
        const ang = random(`s${i}`) * Math.PI * 2;
        const d = (200 + random(`d${i}`) * 700) * p ** 0.5;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * d, top: 760 + Math.sin(ang) * d + p * p * 240, width: 10, height: 10, borderRadius: "50%", background: i % 2 ? "#fff" : brand.flame, boxShadow: `0 0 18px ${brand.flame}`, opacity: p > 0 ? 1 - p : 0 }} />;
      })}
      <Sfx name="glass" at={0} volume={0.9} />
      <Sfx name="boom" at={3} volume={0.9} />
      <Sfx name="whooshB" at={5} volume={0.55} />
      <Sfx name="click" at={14} volume={0.6} />
      <Sfx name="shimmer" at={26} volume={0.8} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 3. The real site: Souq Online Store ------------------------------ */
const Gauge: React.FC<{ at: number; size: number }> = ({ at, size }) => {
  const fr = useCurrentFrame();
  const p = spring({ frame: fr - at, fps: FPS, config: { damping: 13, stiffness: 60 } });
  const v = Math.min(99, Math.round(Math.min(1, p) * 99));
  const R = 42;
  const C = 2 * Math.PI * R;
  const pop = slam(fr, at - 6);
  return (
    <div style={{ width: size, height: size, transform: `scale(${sc(pop, 0)})`, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #18233a, #070b14)", boxShadow: "0 30px 90px rgba(0,0,0,.8), 0 0 90px rgba(31,191,91,.5), inset 0 0 0 2px rgba(255,255,255,.14)", position: "relative" }}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={50} cy={50} r={R} fill="rgba(31,191,91,.12)" stroke="rgba(255,255,255,.1)" strokeWidth={7} />
        <circle cx={50} cy={50} r={R} fill="none" stroke={TICK} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${C * 0.99 * Math.min(1, p)} ${C}`} style={{ filter: "drop-shadow(0 0 4px rgba(31,191,91,.9))" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: mont, color: TICK }}>
        <div style={{ fontWeight: 800, fontSize: size * 0.4, lineHeight: 1 }}>{v}</div>
        <div style={{ fontWeight: 700, fontSize: size * 0.085, color: "rgba(255,255,255,.8)", marginTop: 6, letterSpacing: 1 }}>PageSpeed</div>
        <div style={{ fontWeight: 600, fontSize: size * 0.066, color: "rgba(255,255,255,.55)", marginTop: 2 }}>a1rank.com</div>
      </div>
    </div>
  );
};
const S3: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s3);
  const words: [string, number][] = [["Premium.", 5.35], ["Fast.", 6.0], ["Mobile-first.", 6.35]];
  const phoneIn = rise(fr, 0, 18);
  const shift = io(fr, at(6.9), at(7.6));
  const lap = ease(fr, at(6.95), at(7.8));
  const PW = 500;
  const scroll = io(fr, 10, at(6.9), 0, 560) + io(fr, at(7.7), at(10.0), 0, 400);
  const dScroll = io(fr, at(7.7), at(10.05), 0, 430);
  const ry = interpolate(fr, [0, at(6.9), at(7.6), at(10.08)], [-30, 12, 22, 14], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 30, right: 30, top: 304, ...H, fontSize: 64, display: "flex", justifyContent: "center", gap: 18, whiteSpace: "nowrap" }}>
        {words.map(([w, t], k) => {
          const p = slam(fr, at(t));
          return <span key={w} style={{ display: "inline-block", opacity: p > 0.01 ? 1 : 0, transform: `scale(${sc(p, 2.2)})`, color: k === 1 ? RED : brand.white, textShadow: k === 1 ? "0 0 40px rgba(240,70,81,.7)" : "0 8px 40px rgba(0,0,0,.6)" }}>{w}</span>;
        })}
      </div>
      <AbsoluteFill style={P3D}>
        {/* laptop */}
        <div style={{ position: "absolute", left: 250, top: 560, opacity: Math.min(1, lap * 2), transform: `translateX(${(1 - lap) * 900}px) translateZ(${-200 + lap * 60}px) rotateY(${-34 + lap * 16}deg) rotateX(4deg)`, transformStyle: "preserve-3d" }}>
          <Laptop w={800}>
            <SouqDesktop scroll={dScroll * (800 / 720)} />
            <Glare at={at(7.9)} />
          </Laptop>
        </div>
        {/* phone */}
        <div style={{ position: "absolute", top: 470 + shift * 250, left: (1080 - PW) / 2 - shift * 250, transform: `translateY(${(1 - phoneIn) * 900}px) translateZ(${shift * 120}px) scale(${1 - shift * 0.3}) rotateY(${ry}deg) rotateX(${6 - shift * 3}deg)`, transformStyle: "preserve-3d" }}>
          <PhoneFrame w={PW} glow="rgba(255,214,0,.3)">
            <SouqMobile s={PW / 520} scroll={scroll} />
            <Glare at={8} />
            <Glare at={at(6.4)} />
          </PhoneFrame>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 742, top: 960 }}>
        <Gauge at={at(8.2)} size={290} />
      </div>
      <Sfx name="whooshA" at={0} volume={0.7} />
      {words.map(([w, t], k) => (
        <Sfx key={w} name={k === 2 ? "hit2" : "click"} at={at(t)} volume={k === 2 ? 0.5 : 0.8} />
      ))}
      <Sfx name="whooshB" at={at(6.9)} volume={0.6} />
      <Sfx name="riser2" at={at(7.2)} volume={0.55} />
      <Sfx name="win" at={at(8.9)} volume={0.9} />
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
    <AbsoluteFill style={P3D}>
      <div style={{ position: "absolute", left: 64, right: 64, top: 372, display: "flex", flexDirection: "column", gap: 42, transform: `rotateY(${interpolate(fr, [0, 122], [7, -6])}deg) rotateX(3deg)`, transformStyle: "preserve-3d" }}>
        {ROWS.map(([txt, t], k) => {
          const row = rise(fr, at(t) - 5, 14);
          const tick = slam(fr, at(t));
          const draw = ip(fr, at(t) + 1, at(t) + 8);
          const sweep = ip(fr, at(t) + 2, at(t) + 20);
          return (
            <div key={k} style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", gap: 34, opacity: Math.min(1, row * 1.5), transform: `translateX(${(1 - row) * 500}px) translateZ(${(1 - row) * -400 + k * 14}px) rotateY(${(1 - row) * -50}deg)`, background: "linear-gradient(135deg, rgba(255,255,255,.14), rgba(255,255,255,.04))", border: "2px solid rgba(255,255,255,.2)", borderRadius: 38, padding: "40px 40px", boxShadow: `0 30px 80px rgba(0,0,0,.55), 0 0 ${60 * Math.min(1, tick)}px rgba(31,191,91,.22)` }}>
              <div style={{ width: 108, height: 108, borderRadius: 28, background: `linear-gradient(145deg, #3ee07f, ${TICK})`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc(tick, 0)}) rotate(${(1 - Math.min(1, tick)) * -90}deg)`, boxShadow: "0 0 60px rgba(31,191,91,.75), inset 0 0 0 2px rgba(255,255,255,.4)" }}>
                <svg width={72} height={72} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round"><path d="M4.500 12.500l5 5L19.500 7" strokeDasharray={24} strokeDashoffset={24 * (1 - draw)} /></svg>
              </div>
              <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 49, color: brand.white, lineHeight: 1.1, letterSpacing: -1, whiteSpace: "nowrap" }}>{txt}</div>
              {sweep > 0 && sweep < 1 && <div style={{ position: "absolute", top: -40, bottom: -40, width: 260, left: -300 + sweep * 1400, transform: "skewX(-20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent)" }} />}
            </div>
          );
        })}
      </div>
      <Sfx name="whooshA" at={0} volume={0.65} />
      {ROWS.map(([, t], k) => (
        <React.Fragment key={k}>
          <Sfx name="whooshC" at={at(t) - 6} volume={0.35} />
          <Sfx name="click" at={at(t)} volume={1} />
          <Sfx name="shimmer" at={at(t) + 2} volume={0.8} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

/* ------------------------------ 5. Price ------------------------------ */
const S5: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s5);
  const tag = slam(fr, at(14.42));
  const price = slam(fr, at(15.3));
  const sh = shakeOf(fr, at(14.42), 18) + shakeOf(fr, at(15.3), 44, 12);
  const burst = ip(fr, at(15.3), at(15.3) + 16);
  const shine = ip(fr, at(15.5), at(16.4));
  return (
    <AbsoluteFill style={{ transform: `translate(${sh}px, ${sh / 2}px)`, ...P3D }}>
      <div style={{ position: "absolute", left: 540 - 560, top: 770 - 560, width: 1120, height: 1120, borderRadius: "50%", border: `${18 * (1 - burst)}px solid ${RED}`, transform: `scale(${0.3 + burst * 0.95})`, opacity: burst > 0 ? 1 - burst : 0 }} />
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 540, top: 770, width: 8, height: 110, marginLeft: -4, background: i % 2 ? RED : "#fff", borderRadius: 4, boxShadow: `0 0 20px ${RED}`, transform: `rotate(${i * 20}deg) translateY(${-300 - burst * 380}px) scaleY(${1 - burst})`, opacity: burst > 0 && burst < 1 ? 1 : 0 }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", opacity: tag > 0.01 ? 1 : 0, transformStyle: "preserve-3d" }}>
        <div style={{ transform: `translateZ(${(1 - Math.min(1, tag)) * 900}px) rotateY(${(1 - Math.min(1, tag)) * 70 + Math.sin(fr / 16) * 2.5}deg) rotateZ(${-5 + Math.sin(fr / 14) * 0.8}deg) scale(${sc(tag, 1.4)})`, width: 920, background: `linear-gradient(135deg, ${brand.flame}, ${brand.pink})`, borderRadius: 64, padding: "80px 40px 70px", boxSizing: "border-box", boxShadow: "0 60px 150px rgba(236,37,99,.65), inset 0 0 0 4px rgba(255,255,255,.3), inset 0 -30px 60px rgba(0,0,0,.18)", position: "relative", textAlign: "center", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 60, top: 54, width: 56, height: 56, borderRadius: "50%", background: NAVY, boxShadow: "inset 0 4px 10px rgba(0,0,0,.6)" }} />
          <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 70, color: brand.white, letterSpacing: -1 }}>Websites from</div>
          <div style={{ fontFamily: mont, fontWeight: 900, fontSize: 176, lineHeight: 1.06, color: brand.white, letterSpacing: -6, marginTop: 6, whiteSpace: "nowrap", opacity: price > 0.01 ? 1 : 0, transform: `scale(${sc(price, 2.6)})`, textShadow: "0 16px 50px rgba(0,0,0,.4)" }}>AED 799</div>
          {shine > 0 && shine < 1 && <div style={{ position: "absolute", top: -60, bottom: -60, width: 300, left: -340 + shine * 1500, transform: "skewX(-20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent)" }} />}
        </div>
      </div>
      <Sfx name="riser2" at={0} volume={0.6} />
      <Sfx name="whooshB" at={at(14.38)} volume={0.6} />
      <Sfx name="boom" at={at(15.3) - 1} volume={1} />
      <Sfx name="hit2" at={at(15.3)} volume={0.8} />
      <Sfx name="cash" at={at(15.4)} volume={1} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 6. What we build: tabs + real sites ------------------------------ */
const TABS: [string, number][] = [["E-commerce", 16.62], ["Corporate", 17.55], ["& more", 18.32]];
const BrowserCard: React.FC<{ src: string; w: number; pos?: string }> = ({ src, w, pos = "left top" }) => (
  <div style={{ width: w, borderRadius: 22, overflow: "hidden", background: "#12151d", boxShadow: "0 50px 120px rgba(0,0,0,.75), inset 0 0 0 2px rgba(255,255,255,.16)" }}>
    <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 18px", background: "#1b1f2a" }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: "50%", background: c }} />)}
      <div style={{ flex: 1, height: 22, borderRadius: 11, background: "rgba(255,255,255,.1)", marginLeft: 14 }} />
    </div>
    <Img src={staticFile(src)} style={{ width: "100%", height: w * 0.5, objectFit: "cover", objectPosition: pos, display: "block" }} />
  </div>
);
const S6: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.s6);
  const active = TABS.reduce((a, [, t], k) => (fr >= at(t) ? k : a), 0);
  const stage = (k: number) => {
    const a = at(TABS[k][1]);
    const b = k < 2 ? at(TABS[k + 1][1]) : 9999;
    const inn = ease(fr, a, a + 10);
    const out = ip(fr, b - 3, b + 2);
    return { inn, out, vis: fr >= a - 1 && fr < b + 2, st: { opacity: Math.min(1, inn * 2) * (1 - out), filter: `blur(${(1 - inn) * 16 + out * 16}px)` } as React.CSSProperties };
  };
  const e = stage(0);
  const c = stage(1);
  const m = stage(2);
  const lf = fr - at(TABS[0][1]);
  return (
    <AbsoluteFill>
      {/* tabs */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 292, display: "flex", justifyContent: "center", gap: 16, padding: 12, borderRadius: 60, background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.14)", boxShadow: "0 24px 70px rgba(0,0,0,.5)", transform: `translateY(${(1 - rise(fr, 0, 15)) * -120}px)` }}>
        {TABS.map(([label, t], k) => {
          const on = slam(fr, at(t));
          const isOn = active === k && fr >= at(t);
          return (
            <div key={label} style={{ flex: k === 2 ? 0.8 : 1.15, textAlign: "center", padding: "24px 0", borderRadius: 46, fontFamily: mont, fontWeight: 800, fontSize: 43, letterSpacing: -1, whiteSpace: "nowrap", color: isOn ? "#fff" : "rgba(255,255,255,.5)", background: isOn ? `linear-gradient(135deg, ${brand.flame}, ${brand.pink})` : "transparent", boxShadow: isOn ? "0 14px 50px rgba(236,37,99,.6), inset 0 0 0 2px rgba(255,255,255,.3)" : undefined, transform: `scale(${isOn ? sc(on, 0.82) : 1})` }}>{label}</div>
          );
        })}
      </div>
      <AbsoluteFill style={P3D}>
        {/* E-commerce: Souq Online Store, desktop + mobile */}
        {e.vis && (
          <AbsoluteFill style={{ ...e.st, transformStyle: "preserve-3d" }}>
            <div style={{ position: "absolute", left: 60, top: 560, transform: `translateX(${(1 - e.inn) * -500}px) rotateY(${22 - e.inn * 8}deg) rotateX(4deg) scale(${1 + lf * 0.0016})`, transformStyle: "preserve-3d" }}>
              <Laptop w={860}>
                <SouqDesktop scroll={io(fr, at(16.7), at(17.6), 0, 300)} />
                <Glare at={at(16.75)} len={16} />
              </Laptop>
            </div>
            <div style={{ position: "absolute", left: 640, top: 690, transform: `translateY(${(1 - e.inn) * 700}px) translateZ(160px) rotateY(${-24 + e.inn * 8}deg) rotateX(4deg)`, transformStyle: "preserve-3d" }}>
              <PhoneFrame w={330} glow="rgba(255,214,0,.4)">
                <SouqMobile s={330 / 520} scroll={io(fr, at(16.7), at(17.6), 120, 520)} />
              </PhoneFrame>
            </div>
          </AbsoluteFill>
        )}
        {/* Corporate */}
        {c.vis && (
          <AbsoluteFill style={{ ...c.st, transformStyle: "preserve-3d" }}>
            <div style={{ position: "absolute", left: 60, top: 520, transform: `translateX(${(1 - c.inn) * 600}px) rotateY(${-20 + c.inn * 8}deg) rotateX(5deg)` }}>
              <BrowserCard src="images/alrawabidairy.jpg" w={880} />
            </div>
            <div style={{ position: "absolute", left: 210, top: 900, transform: `translateX(${(1 - c.inn) * -600}px) translateZ(140px) rotateY(${18 - c.inn * 8}deg) rotateX(5deg)` }}>
              <BrowserCard src="images/regalskygold.jpg" w={820} />
            </div>
          </AbsoluteFill>
        )}
        {/* & more: fan of real client sites */}
        {m.vis && (
          <AbsoluteFill style={{ ...m.st, transformStyle: "preserve-3d" }}>
            {["images/souq/desktop.jpg", "images/alrawabidairy.jpg", "images/regalskygold.jpg", "images/rogersdenim.jpg"].map((src, k) => {
              const p = ease(fr, at(TABS[2][1]) + k * 2, at(TABS[2][1]) + 14 + k * 2);
              return (
                <div key={src} style={{ position: "absolute", left: 190, top: 500 + k * 190 * p, transform: `translateZ(${k * 70}px) rotateZ(${(k - 1.5) * 5 * p}deg) rotateX(${14 - p * 4}deg) scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 2) }}>
                  <BrowserCard src={src} w={700} />
                </div>
              );
            })}
          </AbsoluteFill>
        )}
      </AbsoluteFill>
      {TABS.map(([label, t], k) => (
        <React.Fragment key={label}>
          <Sfx name={k === 0 ? "whooshA" : "whooshC"} at={Math.max(0, at(t) - 2)} volume={0.6} />
          <Sfx name="click" at={at(t)} volume={1} />
        </React.Fragment>
      ))}
      <Sfx name="riser2" at={at(18.3)} volume={0.6} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 7. CTA ------------------------------ */
const S7: React.FC = () => {
  const fr = useCurrentFrame();
  const logo = rise(fr, 2, 13);
  const bub = slam(fr, 6);
  const txt = rise(fr, 12, 14);
  const pulse = 1 + Math.sin(fr / 4.2) * 0.055;
  const bob = Math.abs(Math.sin(fr / 6)) * 34;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 540 - 520, top: 600 - 520, width: 1040, height: 1040, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,211,102,.34), transparent 62%)", opacity: Math.min(1, bub) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 274, display: "flex", justifyContent: "center", opacity: Math.min(1, logo * 1.5), transform: `scale(${0.7 + logo * 0.3})` }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 130, filter: "drop-shadow(0 10px 40px rgba(240,70,81,.6))" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 490, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 260, height: 260, transform: `scale(${sc(bub, 0) * pulse})` }}>
          {[0, 1].map((k) => {
            const ring = ((fr + k * 17) % 34) / 34;
            return <div key={k} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `6px solid ${GREEN}`, transform: `scale(${1 + ring * 0.8})`, opacity: 1 - ring }} />;
          })}
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle at 32% 26%, #6dff9f, ${GREEN} 55%, #109c45)`, boxShadow: "0 30px 100px rgba(37,211,102,.7), inset 0 -14px 30px rgba(0,0,0,.2)" }} />
          <svg viewBox="0 0 100 100" width={260} height={260} style={{ position: "absolute", inset: 0 }}>
            <path d="M50 22c-15.500 0-28 12-28 26.800 0 5.200 1.600 10 4.300 14.100L22 78l15.800-4.100c3.700 1.800 7.800 2.800 12.200 2.800 15.500 0 28-12 28-26.800S65.500 22 50 22z" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
            <path d="M40.500 37.500c-1.500 0-3.500 2-3.500 5 0 9 11.500 20.500 20.500 20.500 3 0 5-2 5-3.500l-5.500-3.500-2.500 2.500c-3-1-8.500-6.500-9.500-9.500l2.500-2.500z" fill="#fff" />
          </svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 800, ...H, fontSize: 86, opacity: Math.min(1, txt * 1.5), transform: `translateY(${(1 - txt) * 50}px)`, textShadow: "0 8px 40px rgba(0,0,0,.6)" }}>
        Tap <span style={{ color: GREEN, textShadow: "0 0 40px rgba(37,211,102,.6)" }}>WhatsApp</span>
        <br />
        for a <span style={{ color: RED }}>FREE</span> quote
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1036 + bob, display: "flex", justifyContent: "center", opacity: txt }}>
        <svg width={150} height={200} viewBox="0 0 60 80" fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 24px rgba(37,211,102,.8))" }}><path d="M30 6v64M8 48l22 24 22-24" /></svg>
      </div>
      <Sfx name="riserhit" at={0} volume={0.5} />
      <Sfx name="whooshB" at={0} volume={0.5} />
      <Sfx name="notify" at={8} volume={0.8} />
      <Sfx name="sparkle" at={12} volume={0.7} />
    </AbsoluteFill>
  );
};

/* ------------------------------ Ad ------------------------------ */
export const Ad799V2: React.FC = () => {
  const total = ad799V2Duration;
  // music sits under the voice and lifts in the gaps and on the outro
  const duck = (fr: number) => {
    const t = fr / FPS;
    const speaking = L.some(([a, b]) => t >= a - 0.08 && t <= b + 0.05);
    return speaking ? 0.1 : 0.26;
  };
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Bg />
      <Scene from={T.s1} to={T.s2}><S1 /></Scene>
      <Scene from={T.s2} to={T.s3}><S2 /></Scene>
      <Scene from={T.s3} to={T.s4}><S3 /></Scene>
      <Scene from={T.s4} to={T.s5}><S4 /></Scene>
      <Scene from={T.s5} to={T.s6}><S5 /></Scene>
      <Scene from={T.s6} to={T.s7}><S6 /></Scene>
      <Scene from={T.s7} to={T.end} hold><S7 /></Scene>
      <Captions />
      <Finish />
      <Audio src={staticFile("vo/ad799-v2.mp3")} volume={1.15} />
      <Audio src={staticFile("music/ad799-future-bounce.mp3")} volume={(fr) => {
        const smooth = (duck(fr - 2) + duck(fr - 1) + duck(fr) + duck(fr + 1) + duck(fr + 2)) / 5;
        return smooth * interpolate(fr, [0, 4, total - 20, total], [0, 1, 1, 0], clamp);
      }} />
    </AbsoluteFill>
  );
};
