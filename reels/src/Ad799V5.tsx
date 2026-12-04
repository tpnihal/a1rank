import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";
import { Ad799V3, ad799V3Duration } from "./Ad799V3";

/* Website ad, motion-video version (Dec 4 2026): long UGC hook that names the three problems,
   "Here's the fix", then the approved reel from its second scene with real footage behind the scenes. */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const HOOK = 6.3; // the reel's 1.8 s mark lands here
const S1 = 1.8;
const hookFrames = f(HOOK);
export const ad799V5Duration = ad799V3Duration + f(HOOK - S1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const WORDS: [string, number, boolean?][] = [["Is", 3], ["your", 6], ["website", 9], ["losing", 20, true], ["you", 26], ["customers?", 30]];
const PROBLEMS: [string, number][] = [["Slow to load", 2.0], ["Hard to understand", 3.0], ["Invisible on Google", 4.12]];
const FIX = 5.4;

const Sfx: React.FC<{ name: string; at: number; volume: number }> = ({ name, at, volume }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.3} /></Sequence>
);

const Hook: React.FC = () => {
  const fr = useCurrentFrame();
  const out = interpolate(fr, [hookFrames - 5, hookFrames], [0, 1], clamp);
  const headUp = spring({ frame: fr - f(1.9), fps: FPS, config: { damping: 18, stiffness: 160 } });
  const toFix = spring({ frame: fr - f(FIX), fps: FPS, config: { damping: 16, stiffness: 190 } });
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 + out * 0.08})`, filter: `blur(${out * 14}px)`, background: "#000" }}>
      <OffthreadVideo src={staticFile("video/hook-website.mp4")} playbackRate={0.8} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 100%", transform: `scale(${1.26 + fr * 0.0005}) translateY(9%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.3) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,.12) 48%, rgba(0,0,0,.66) 66%, rgba(0,0,0,.78) 100%)" }} />
      {/* headline: big first, then moves up into a small label when the problems arrive */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1120 - headUp * 150, opacity: 1 - toFix, transform: `scale(${1 - headUp * 0.42})`, transformOrigin: "50% 0%", fontFamily: mont, fontWeight: 800, fontSize: 86, lineHeight: 1.08, letterSpacing: -1, textAlign: "center", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px" }}>
        {WORDS.map(([w, t, key]) => {
          const p = spring({ frame: fr - t, fps: FPS, config: { damping: 14, stiffness: 220 } });
          return <span key={w} style={{ display: "inline-block", opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 40}px)`, color: key ? brand.coral : "#fff", textShadow: "0 6px 30px rgba(0,0,0,.75)" }}>{w}</span>;
        })}
      </div>
      {/* the three problems */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: 1 - toFix, transform: `translateY(${-toFix * 80}px)` }}>
        {PROBLEMS.map(([label, t], k) => {
          const p = spring({ frame: fr - f(t), fps: FPS, config: { damping: 13, stiffness: 200 } });
          return (
            <div key={label} style={{ opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * (k % 2 ? 260 : -260)}px) rotate(${(k - 1) * -1.6}deg) scale(${0.9 + p * 0.1})`, display: "flex", alignItems: "center", gap: 24, background: "#fff", borderRadius: 30, padding: "24px 40px 24px 26px", boxShadow: "0 22px 60px rgba(0,0,0,.55)" }}>
              <div style={{ width: 68, height: 68, borderRadius: "50%", background: brand.coral, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
              </div>
              <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 60, letterSpacing: -1.5, color: "#0B0F1A", whiteSpace: "nowrap" }}>{label}</div>
            </div>
          );
        })}
      </div>
      {/* the turn */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1210, textAlign: "center", fontFamily: mont, fontWeight: 900, fontSize: 124, letterSpacing: -3, lineHeight: 1, color: "#fff", opacity: Math.min(1, toFix * 1.5), transform: `translateY(${(1 - toFix) * 70}px) scale(${0.86 + toFix * 0.14})`, textShadow: "0 8px 40px rgba(0,0,0,.8)" }}>
        Here&rsquo;s the <span style={{ color: brand.coral }}>fix.</span>
      </div>
      <Sfx name="whoosh" at={0.05} volume={0.4} />
      {PROBLEMS.map(([l, t]) => <Sfx key={l} name="pop" at={t} volume={0.4} />)}
      <Sfx name="swoosh" at={FIX} volume={0.4} />
    </AbsoluteFill>
  );
};

export const Ad799V5: React.FC = () => {
  const fr = useCurrentFrame();
  const total = ad799V5Duration;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={hookFrames - f(S1)}>
        <Ad799V3 noMusic noVo skipS1 ctaVideo broll />
      </Sequence>
      {fr < hookFrames ? <Hook /> : null}
      <Audio src={staticFile("vo/ad799-v5.mp3")} volume={1.25} />
      <Audio src={staticFile("music/ad799-techhouse-soft.mp3")} volume={(x) => interpolate(x, [0, 6, total - 16, total], [0, 0.05, 0.05, 0], clamp)} />
    </AbsoluteFill>
  );
};
