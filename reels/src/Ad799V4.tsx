import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";
import { Ad799V3, ad799V3Duration } from "./Ad799V3";

/* Website ad with a realistic UGC hook (Kling clip, Dec 4 2026) in front of the approved reel.
   The reel starts HOOK seconds late; the clip covers its first scene, so voice and cuts stay the same. */
const FPS = 30;
const HOOK = 1.0; // seconds of clip before the voice starts
const S1 = 1.8; // length of the reel's first scene, which the clip replaces
const CLIP_FROM = 2.2; // where to start inside the Kling clip
const hookFrames = Math.round((HOOK + S1) * FPS);
export const ad799V4Duration = ad799V3Duration + Math.round(HOOK * FPS);

const WORDS: [string, number, boolean?][] = [["Is", 0], ["your", 2], ["website", 4], ["losing", 8, true], ["you", 11], ["customers?", 13]];

export const Ad799V4: React.FC = () => {
  const fr = useCurrentFrame();
  const total = ad799V4Duration;
  const out = interpolate(fr, [hookFrames - 5, hookFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={Math.round(HOOK * FPS)}>
        <Ad799V3 noMusic ctaVideo />
      </Sequence>
      {fr < hookFrames && (
        <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1.04 + fr * 0.0006 + out * 0.08})`, filter: `blur(${out * 14}px)` }}>
          <OffthreadVideo src={staticFile("video/hook-website.mp4")} startFrom={Math.round(CLIP_FROM * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 100%", transform: "scale(1.3) translateY(9%)" }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.3) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,.1) 52%, rgba(0,0,0,.62) 72%, rgba(0,0,0,.7) 100%)" }} />
          <div style={{ position: "absolute", left: 60, right: 60, top: 1130, fontFamily: mont, fontWeight: 800, fontSize: 86, lineHeight: 1.08, letterSpacing: -1, textAlign: "center", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px" }}>
            {WORDS.map(([w, t, key]) => {
              const p = spring({ frame: fr - t, fps: FPS, config: { damping: 14, stiffness: 220 } });
              return <span key={w} style={{ display: "inline-block", opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 40}px)`, color: key ? brand.coral : "#fff", textShadow: "0 6px 30px rgba(0,0,0,.75)" }}>{w}</span>;
            })}
          </div>
        </AbsoluteFill>
      )}
      <Audio src={staticFile("music/ad799-techhouse-soft.mp3")} volume={(f) => interpolate(f, [0, 6, total - 16, total], [0, 0.05, 0.05, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};
