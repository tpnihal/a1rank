import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";
import { Ad799V3, ad799V3Duration } from "./Ad799V3";
import { SearchBuried } from "./SearchPage";

/* Website ad, motion version 2 (person's notes, Dec 4 2026): intro is four quick beats instead of one long face shot:
   table slam, endless loading, buried on page 20, "good design alone is not enough" -> "Here's the fix".
   Then the approved reel from its second scene, with a search-ranking background on the SEO scene. */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const H = { a: 0, b: 2.03, c: 3.06, d: 4.74, fix: 6.58, end: 7.51 }; // from out/ad799/gen6.py
const S1 = 1.8;
const hookFrames = f(H.end);
export const ad799V6Duration = ad799V3Duration + f(H.end - S1);

const Sfx: React.FC<{ name: string; at: number; volume: number }> = ({ name, at, volume }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.3} /></Sequence>
);
const up = (fr: number, at: number, damping = 14) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 210 } });

const Beat: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const fr = useCurrentFrame();
  const a = f(from);
  const b = f(to);
  if (fr < a || fr >= b) return null;
  const inn = interpolate(fr - a, [0, 4], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: from === 0 ? 1 : 0.4 + inn * 0.6, transform: `scale(${1.06 - inn * 0.06})` }}>
      <Sequence from={a} durationInFrames={b - a} layout="none">{children}</Sequence>
    </AbsoluteFill>
  );
};

const Label: React.FC<{ children: React.ReactNode; top: number; at?: number }> = ({ children, top, at = 2 }) => {
  const fr = useCurrentFrame();
  const p = up(fr, at, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <div style={{ opacity: Math.min(1, p * 1.6), transform: `scale(${0.8 + p * 0.2}) rotate(-1.5deg)`, display: "flex", alignItems: "center", gap: 24, background: "#fff", borderRadius: 32, padding: "26px 44px 26px 28px", boxShadow: "0 24px 70px rgba(0,0,0,.6)" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: brand.coral, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </div>
        <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 64, letterSpacing: -1.5, color: "#0B0F1A", whiteSpace: "nowrap" }}>{children}</div>
      </div>
    </div>
  );
};

/* 1. The owner slams the table */
const WORDS: [string, number, boolean?][] = [["Is", 3], ["your", 6], ["website", 9], ["losing", 20, true], ["you", 26], ["customers?", 30]];
const Slam: React.FC = () => {
  const fr = useCurrentFrame();
  const hit = f(1.02);
  const shake = fr >= hit && fr < hit + 8 ? Math.sin(fr * 2.4) * 14 * (1 - (fr - hit) / 8) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("video/hook-slam.mp4")} startFrom={f(1.4)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 46%", transform: `scale(${1.5 + fr * 0.0012}) translate(${shake * 0.3}px, ${shake}px)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,.1) 52%, rgba(0,0,0,.72) 72%, rgba(0,0,0,.8) 100%)" }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1160, fontFamily: mont, fontWeight: 800, fontSize: 88, lineHeight: 1.08, letterSpacing: -1, textAlign: "center", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px", transform: `translateY(${shake}px)` }}>
        {WORDS.map(([w, t, key]) => {
          const p = up(fr, t);
          return <span key={w} style={{ display: "inline-block", opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 40}px)`, color: key ? brand.coral : "#fff", textShadow: "0 6px 30px rgba(0,0,0,.8)" }}>{w}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* 2. A page that never loads */
const Loading: React.FC = () => {
  const fr = useCurrentFrame();
  const bar = interpolate(fr, [0, 10, 31], [0.04, 0.3, 0.36], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #1a2136 0%, #070B16 70%)" }}>
      <div style={{ position: "absolute", left: 250, top: 250, width: 580, height: 1010, borderRadius: 78, background: "linear-gradient(145deg,#2a2d36,#0d0e12)", padding: 16, boxSizing: "border-box", boxShadow: "0 50px 120px rgba(0,0,0,.7), inset 0 0 0 2px #3b3f4a", transform: `rotate(${-2 + Math.sin(fr / 9) * 0.5}deg)` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 62, background: "#fff", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", top: 18, left: "50%", marginLeft: -66, width: 132, height: 36, borderRadius: 20, background: "#000" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 78, height: 8, background: "#e6e8ee" }}>
            <div style={{ width: `${bar * 100}%`, height: "100%", background: brand.coral }} />
          </div>
          {[130, 330, 420, 480].map((t, k) => <div key={t} style={{ position: "absolute", left: 36, top: t, width: [476, 380, 300, 420][k], height: k === 0 ? 170 : 34, borderRadius: 16, background: "#eef0f4" }} />)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
            <svg width={120} height={120} viewBox="0 0 50 50" style={{ transform: `rotate(${fr * 14}deg)` }}><circle cx={25} cy={25} r={20} fill="none" stroke="#d6d9e0" strokeWidth={5} /><path d="M25 5a20 20 0 0 1 20 20" fill="none" stroke="#7b8394" strokeWidth={5} strokeLinecap="round" /></svg>
            <div style={{ fontFamily: mont, fontWeight: 700, fontSize: 40, color: "#7b8394" }}>Loading{".".repeat(1 + (Math.floor(fr / 6) % 3))}</div>
          </div>
        </div>
      </div>
      <Label top={1180}>Slow to load</Label>
    </AbsoluteFill>
  );
};

/* 3. Buried on page 20 */
const Buried: React.FC = () => (
  <AbsoluteFill>
    <SearchBuried />
    <Label top={1290} at={18}>Buried on Google</Label>
  </AbsoluteFill>
);

/* 4. Good design alone is not enough -> Here's the fix */
const Turn: React.FC = () => {
  const fr = useCurrentFrame();
  const fixAt = f(H.fix - H.d);
  const toFix = up(fr, fixAt, 16);
  const p = up(fr, 2, 15);
  const out = interpolate(fr, [f(H.end - H.d) - 5, f(H.end - H.d)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000", opacity: 1 - out, filter: `blur(${out * 14}px)`, transform: `scale(${1 + out * 0.08})` }}>
      <OffthreadVideo src={staticFile("video/hook-website.mp4")} startFrom={f(2.4)} playbackRate={0.95} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 100%", transform: `scale(${1.26 + fr * 0.0006}) translateY(9%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.3) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,.12) 48%, rgba(0,0,0,.68) 66%, rgba(0,0,0,.8) 100%)" }} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 1140, textAlign: "center", fontFamily: mont, fontWeight: 800, fontSize: 92, lineHeight: 1.06, letterSpacing: -2, color: "#fff", opacity: Math.min(1, p * 1.5) * (1 - toFix), transform: `translateY(${(1 - p) * 50 - toFix * 70}px)`, textShadow: "0 8px 40px rgba(0,0,0,.8)" }}>
        Good design alone
        <br />
        is <span style={{ color: brand.coral }}>not enough.</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1200, textAlign: "center", fontFamily: mont, fontWeight: 900, fontSize: 124, letterSpacing: -3, lineHeight: 1, color: "#fff", opacity: Math.min(1, toFix * 1.5), transform: `translateY(${(1 - toFix) * 70}px) scale(${0.86 + toFix * 0.14})`, textShadow: "0 8px 40px rgba(0,0,0,.8)" }}>
        Here&rsquo;s the <span style={{ color: brand.coral }}>fix.</span>
      </div>
    </AbsoluteFill>
  );
};

export const Ad799V6: React.FC = () => {
  const fr = useCurrentFrame();
  const total = ad799V6Duration;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={hookFrames - f(S1)}>
        <Ad799V3 noMusic noVo skipS1 ctaVideo broll seoSearch />
      </Sequence>
      {fr < hookFrames ? (
        <AbsoluteFill style={{ background: "#000" }}>
          <Beat from={H.a} to={H.b}><Slam /></Beat>
          <Beat from={H.b} to={H.c}><Loading /></Beat>
          <Beat from={H.c} to={H.d}><Buried /></Beat>
          <Beat from={H.d} to={H.end}><Turn /></Beat>
        </AbsoluteFill>
      ) : null}
      <Sfx name="impact" at={1.02} volume={0.5} />
      <Sfx name="whoosh" at={H.b - 0.05} volume={0.35} />
      <Sfx name="pop" at={H.b + 0.1} volume={0.35} />
      <Sfx name="swoosh" at={H.c - 0.05} volume={0.35} />
      <Sfx name="pop" at={H.c + 0.6} volume={0.35} />
      <Sfx name="whoosh" at={H.d - 0.05} volume={0.35} />
      <Sfx name="swoosh" at={H.fix} volume={0.4} />
      <Audio src={staticFile("vo/ad799-v6.mp3")} volume={1.25} />
      <Audio src={staticFile("music/ad799-techhouse-soft.mp3")} volume={(x) => interpolate(x, [0, 6, total - 16, total], [0, 0.05, 0.05, 0], clamp)} />
    </AbsoluteFill>
  );
};
