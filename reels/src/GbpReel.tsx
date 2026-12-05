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
import { brand } from "./brand";
import { body, display } from "./fonts";

/*
 * Google Business Profile reel, built with the motion-showreel grammar:
 * one motif (a map pin) transformed through chapters, every cut on a 128 BPM grid,
 * value flips at each chapter, a held-back colour only in the flurry, and a logo lockup.
 * No HUD (A1 Rank rule).
 */

const FPS = 30;
const BEAT = (60 / 128) * FPS; // 14.06 frames
export const b = (n: number) => Math.round(n * BEAT);
export const GBP_BEATS = 48;
export const gbpDuration = b(GBP_BEATS) + 6;

const INK = brand.black;
const PAPER = "#F6F1EC";
const GOLD = "#FFC83D"; // held back for the flurry only
const MUSIC_PHASE_FRAMES = 10; // kick-band phase 0.349 s from music-grid

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.8 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={volume} />
  </Sequence>
);

/* The motif: a map pin drawn in SVG so it can squash, stretch and morph */
const Pin: React.FC<{ size: number; color: string; dot?: string; sx?: number; sy?: number; rot?: number }> = ({
  size,
  color,
  dot = PAPER,
  sx = 1,
  sy = 1,
  rot = 0,
}) => (
  <svg
    width={size}
    height={size * 1.3}
    viewBox="0 0 100 130"
    style={{ transform: `rotate(${rot}deg) scale(${sx}, ${sy})`, transformOrigin: "50% 100%", overflow: "visible" }}
  >
    <path d="M50 128 C50 128 8 76 8 46 A42 42 0 1 1 92 46 C92 76 50 128 50 128 Z" fill={color} />
    <circle cx="50" cy="45" r="16" fill={dot} />
  </svg>
);

/* Film finish: grain + vignette, so it looks photographed, not exported */
const Finish: React.FC<{ dark: boolean }> = ({ dark }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 45%, transparent 55%, ${dark ? "rgba(0,0,0,0.55)" : "rgba(60,20,20,0.14)"} 100%)`,
        }}
      />
      <svg width="100%" height="100%" style={{ position: "absolute", opacity: dark ? 0.09 : 0.06, mixBlendMode: "overlay" }}>
        <filter id={`g${frame % 4}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 4} />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${frame % 4})`} />
      </svg>
    </AbsoluteFill>
  );
};

const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", textAlign: "center", padding: "0 110px", ...style }}>
    {children}
  </AbsoluteFill>
);

const useSpring = (delay: number, damping = 13, stiffness = 190) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness } });
};

/* ---------- Chapter 0: hook (beats 0-4) ---------- */
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = interpolate(frame, [0, 7], [-900, 0], { ...clamp, easing: (t) => t * t });
  const squash = frame >= 7 && frame < 14 ? interpolate(frame, [7, 9, 14], [1, 0.6, 1], clamp) : 1;
  const stretch = frame < 7 ? 1.25 : 1;
  const words = ["You're", "losing", "customers", "on"];
  const slamAt = b(3);
  const slam = useSpring(slamAt, 10, 240);
  const flash = frame < slamAt ? 0 : interpolate(frame, [slamAt, slamAt + 4], [1, 0], clamp);
  const shake = frame >= slamAt && frame < slamAt + 7 ? (random(frame) - 0.5) * 26 : 0;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Center style={{ justifyContent: "flex-start", paddingTop: 430 }}>
        <div style={{ transform: `translateY(${drop}px)` }}>
          <Pin size={170} color={brand.coral} dot={INK} sx={1 / Math.sqrt(squash)} sy={squash * stretch} />
        </div>
        <div style={{ marginTop: 60, display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", fontFamily: body, fontWeight: 700, fontSize: 76, color: PAPER }}>
          {words.map((w, i) => {
            const at = 8 + i * 6;
            const p = interpolate(frame, [at, at + 5], [0, 1], clamp);
            return (
              <span key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 8}px)` }}>
                {w}
              </span>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: display,
            fontSize: 232,
            lineHeight: 0.95,
            color: brand.coral,
            transform: `translate(${shake}px, ${shake * 0.4}px) scale(${interpolate(slam, [0, 1], [2.4, 1])})`,
            opacity: frame >= slamAt ? 1 : 0,
          }}
        >
          GOOGLE MAPS
        </div>
      </Center>
      <AbsoluteFill style={{ background: PAPER, opacity: flash * 0.9 }} />
      <Sfx name="impact" at={7} volume={0.7} />
      {words.map((_, i) => (
        <Sfx key={i} name="type" at={8 + i * 6} volume={0.45} />
      ))}
      <Sfx name="impact" at={slamAt} volume={0.9} />
    </AbsoluteFill>
  );
};

/* ---------- Chapter 1: why it matters (beats 4-12), paper ---------- */
const Why: React.FC = () => {
  const frame = useCurrentFrame();
  const q = "dentist near me";
  const typed = Math.floor(interpolate(frame, [4, 4 + q.length * 1.6], [0, q.length], clamp));
  const cardsAt = b(3);
  const names = ["Competitor A", "Competitor B", "Competitor C"];
  const lineAt = b(5);
  const line = useSpring(lineAt, 14);
  const bar = useSpring(0, 16);
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Center style={{ justifyContent: "flex-start", paddingTop: 330 }}>
        <div
          style={{
            width: 820,
            padding: "30px 40px",
            borderRadius: 999,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,0.10)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${bar})`,
            fontFamily: body,
            fontSize: 46,
            color: INK,
            textAlign: "left",
          }}
        >
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2.4">
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="M16 16 L22 22" />
          </svg>
          {q.slice(0, typed)}
          <span style={{ opacity: Math.floor(frame / 7) % 2 ? 0 : 1, color: brand.coral }}>|</span>
        </div>
        <div style={{ marginTop: 50, width: 820, display: "flex", flexDirection: "column", gap: 22 }}>
          {names.map((n, i) => {
            const p = spring({ frame: frame - (cardsAt + i * 5), fps: FPS, config: { damping: 13, stiffness: 200 } });
            return (
              <div
                key={i}
                style={{
                  transform: `translateX(${(1 - p) * 700}px)`,
                  opacity: p,
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  padding: "26px 32px",
                  borderRadius: 28,
                  background: "#fff",
                  boxShadow: "0 14px 40px rgba(0,0,0,0.08)",
                  textAlign: "left",
                }}
              >
                <Pin size={46} color={brand.coral} />
                <div>
                  <div style={{ fontFamily: body, fontWeight: 700, fontSize: 40, color: INK }}>{n}</div>
                  <div style={{ fontFamily: body, fontSize: 30, color: "#777" }}>★★★★★ · Open now</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 60, fontFamily: display, fontSize: 112, lineHeight: 1, color: INK, transform: `translateY(${(1 - line) * 60}px)`, opacity: line }}>
          ONLY 3 GET <span style={{ color: brand.coral }}>THE CALL.</span>
        </div>
        <div style={{ marginTop: 18, fontFamily: body, fontSize: 40, color: "#555", opacity: line }}>
          Is your business one of them?
        </div>
      </Center>
      <Sfx name="whoosh" at={0} volume={0.7} />
      {Array.from({ length: Math.ceil(q.length / 2) }).map((_, i) => (
        <Sfx key={i} name="type" at={4 + Math.round(i * 3.2)} volume={0.4} />
      ))}
      {names.map((_, i) => (
        <Sfx key={i} name="pop" at={cardsAt + i * 5} volume={0.6} />
      ))}
      <Sfx name="impact" at={lineAt} volume={0.6} />
    </AbsoluteFill>
  );
};

/* ---------- Fix chapters (8 beats each) ---------- */
type FixProps = { n: string; title: string; line: string; bg: string; ink: string; accent: string; children: React.ReactNode };
const Fix: React.FC<FixProps> = ({ n, title, line, bg, ink, accent, children }) => {
  const frame = useCurrentFrame();
  const num = useSpring(0, 11, 230);
  const t = useSpring(5, 14);
  const l = useSpring(b(1.5), 15);
  const wipe = interpolate(frame, [0, 8], [100, 0], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <AbsoluteFill style={{ background: bg, clipPath: `inset(${wipe}% 0 0 0)` }}>
      <AbsoluteFill style={{ padding: "330px 110px 0", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ fontFamily: display, fontSize: 150, lineHeight: 1, color: accent, transform: `scale(${num})`, transformOrigin: "left center" }}>{n}</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: ink, opacity: 0.6 }}>
            MOST PEOPLE
            <br />
            FORGET THIS
          </div>
        </div>
        <div style={{ marginTop: 22, fontFamily: display, fontSize: 124, lineHeight: 1.0, color: ink, textTransform: "uppercase", transform: `translateY(${(1 - t) * 50}px)`, opacity: t }}>
          {title}
        </div>
        <div style={{ marginTop: 24, fontFamily: body, fontWeight: 500, fontSize: 44, lineHeight: 1.3, color: ink, opacity: l * 0.85, transform: `translateY(${(1 - l) * 30}px)` }}>
          {line}
        </div>
        <div style={{ marginTop: 56 }}>{children}</div>
      </AbsoluteFill>
      <Sfx name="whoosh" at={0} volume={0.7} />
      <Sfx name="impact" at={2} volume={0.45} />
      <Sfx name="swoosh" at={b(1.5)} volume={0.4} />
    </AbsoluteFill>
  );
};

/* Fix 1 tool overlay: category dropdown that swaps to the right category */
const CategoryUI: React.FC<{ ink: string }> = ({ ink }) => {
  const frame = useCurrentFrame();
  const open = useSpring(b(3), 14);
  const pickAt = b(5);
  const picked = frame >= pickAt;
  const opts = ["Business", "Dentist", "Dental clinic", "Cosmetic dentist"];
  const hi = Math.min(2, Math.floor(interpolate(frame, [b(3.5), pickAt], [0, 2.99], clamp)));
  return (
    <div style={{ width: 760, fontFamily: body, color: INK }}>
      <div style={{ padding: "26px 34px", borderRadius: 22, background: "#fff", display: "flex", justifyContent: "space-between", fontSize: 40, fontWeight: 700 }}>
        <span>
          <span style={{ color: "#888", fontWeight: 500, fontSize: 28, display: "block" }}>Primary category</span>
          <span style={{ color: picked ? brand.coral : INK }}>{picked ? "Dental clinic ✓" : "Business"}</span>
        </span>
        <span style={{ alignSelf: "center" }}>▾</span>
      </div>
      <div style={{ marginTop: 10, borderRadius: 22, background: "#fff", overflow: "hidden", transform: `scaleY(${picked ? 0 : open})`, transformOrigin: "top", opacity: picked ? 0 : 1 }}>
        {opts.map((o, i) => (
          <div key={o} style={{ padding: "18px 34px", fontSize: 36, background: i === hi ? "#FCE4EA" : "#fff", color: ink === PAPER ? INK : INK }}>
            {o}
          </div>
        ))}
      </div>
      {[0, 1, 2].map((i) => (
        <Sfx key={i} name="tick" at={b(3.5) + i * 8} volume={0.5} />
      ))}
      <Sfx name="notify" at={pickAt} volume={0.7} />
    </div>
  );
};

/* Fix 2 tool overlay: weekly photo + post grid filling up */
const PhotoGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const start = b(3);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 230px)", gap: 18 }}>
      {Array.from({ length: 6 }).map((_, i) => {
        const p = spring({ frame: frame - (start + i * 4), fps: FPS, config: { damping: 12, stiffness: 210 } });
        return (
          <div
            key={i}
            style={{
              width: 230,
              height: 230,
              borderRadius: 26,
              background: i % 2 ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.75)",
              transform: `scale(${p}) rotate(${(1 - p) * (i % 2 ? 8 : -8)}deg)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: body,
              fontWeight: 700,
              fontSize: 30,
              color: brand.coral,
            }}
          >
            {i % 3 === 2 ? "POST" : (
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke={brand.coral} strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <circle cx="9" cy="10" r="2" />
                <path d="M21 16 L15 11 L6 19" />
              </svg>
            )}
          </div>
        );
      })}
      {Array.from({ length: 6 }).map((_, i) => (
        <Sfx key={i} name="pop" at={start + i * 4} volume={0.55} />
      ))}
    </div>
  );
};

/* Fix 3 tool overlay: stars fill, then a reply bubble types in */
const ReviewUI: React.FC = () => {
  const frame = useCurrentFrame();
  const starAt = b(3);
  const reply = "Thank you Sara! See you at your next visit.";
  const replyAt = b(4.5);
  const typed = Math.floor(interpolate(frame, [replyAt, replyAt + reply.length * 0.9], [0, reply.length], clamp));
  const bubble = useSpring(replyAt - 3, 14);
  return (
    <div style={{ width: 800, fontFamily: body }}>
      <div style={{ padding: "26px 32px", borderRadius: 26, background: "#fff", boxShadow: "0 14px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ fontSize: 56, letterSpacing: 6 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ color: frame >= starAt + i * 3 ? "#F4B400" : "#ddd" }}>
              ★
            </span>
          ))}
        </div>
        <div style={{ fontSize: 34, color: "#444", marginTop: 6 }}>"Great service, very friendly team."</div>
      </div>
      <div
        style={{
          marginTop: 20,
          marginLeft: 80,
          padding: "24px 30px",
          borderRadius: "26px 26px 8px 26px",
          background: brand.gradient,
          color: "#fff",
          fontSize: 34,
          fontWeight: 600,
          minHeight: 48,
          transform: `scale(${bubble})`,
          transformOrigin: "right bottom",
        }}
      >
        <span style={{ fontSize: 24, opacity: 0.85, display: "block" }}>Reply from the owner</span>
        {reply.slice(0, typed)}
      </div>
      {[0, 1, 2, 3, 4].map((i) => (
        <Sfx key={i} name="tick" at={starAt + i * 3} volume={0.45} />
      ))}
      <Sfx name="notify" at={replyAt + Math.round(reply.length * 0.9)} volume={0.7} />
    </div>
  );
};

/* ---------- Flurry (beats 36-40): hard cuts, held-back gold ---------- */
const FLURRY = ["CATEGORY", "PHOTOS", "POSTS", "REVIEWS", "REPLIES", "RANK #1"];
const flurryCuts = [0, 1, 2, 3, 3.5, 3.75].map((x) => b(x)); // one beat each, then half beats
const Flurry: React.FC = () => {
  const frame = useCurrentFrame();
  let idx = 0;
  flurryCuts.forEach((c, i) => {
    if (frame >= c) idx = i;
  });
  const local = frame - flurryCuts[idx];
  const bgs = [GOLD, INK, brand.coral, PAPER, INK, GOLD];
  const fgs = [INK, GOLD, PAPER, brand.coral, PAPER, INK];
  const s = interpolate(local, [0, 4], [1.25, 1], clamp);
  return (
    <AbsoluteFill style={{ background: bgs[idx] }}>
      <Center>
        <div style={{ fontFamily: display, fontSize: 210, color: fgs[idx], transform: `scale(${s})`, lineHeight: 1 }}>{FLURRY[idx]}</div>
      </Center>
      {flurryCuts.map((c, i) => (
        <Sfx key={i} name={i === 0 ? "impact" : "tick"} at={c} volume={i === 0 ? 0.8 : 0.6} />
      ))}
    </AbsoluteFill>
  );
};

/* ---------- CTA + lockup (beats 40-48) ---------- */
const Lockup: React.FC = () => {
  const frame = useCurrentFrame();
  const head = useSpring(0, 14);
  const kw = "GUIDE";
  const kwAt = b(1.2);
  const typed = Math.floor(interpolate(frame, [kwAt, kwAt + kw.length * 3], [0, kw.length], clamp));
  const logoAt = b(4);
  const fall = interpolate(frame, [logoAt, logoAt + 7], [-600, 0], { ...clamp, easing: (t) => t * t });
  const sq = frame >= logoAt + 7 && frame < logoAt + 14 ? interpolate(frame, [logoAt + 7, logoAt + 9, logoAt + 14], [1, 0.7, 1], clamp) : 1;
  const tag = useSpring(logoAt + 14, 15);
  const ctaOut = interpolate(frame, [logoAt - 6, logoAt], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Center style={{ opacity: ctaOut }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 62, color: PAPER, lineHeight: 1.2, opacity: head, transform: `translateY(${(1 - head) * 40}px)` }}>
          Get our <span style={{ color: brand.coral }}>free</span> Google
          <br />
          Business Profile guide
        </div>
        <div style={{ marginTop: 46, display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontFamily: body, fontSize: 50, color: PAPER }}>Comment</span>
          <span style={{ padding: "16px 44px", borderRadius: 999, background: brand.gradient, color: "#fff", fontFamily: display, fontSize: 88, letterSpacing: 4 }}>
            “{kw.slice(0, typed)}
            <span style={{ opacity: Math.floor(frame / 7) % 2 ? 0 : 1 }}>|</span>”
          </span>
        </div>
      </Center>
      {frame >= logoAt ? (
        <Center>
          <div style={{ transform: `translateY(${fall}px) scale(${1 / Math.sqrt(sq)}, ${sq})`, transformOrigin: "50% 100%" }}>
            <Img src={staticFile("logo-mark.svg")} style={{ width: 230 }} />
          </div>
          <div style={{ marginTop: 34, fontFamily: body, fontWeight: 800, fontSize: 56, color: PAPER, opacity: tag }}>@A1RANK.CO</div>
          <div style={{ marginTop: 10, fontFamily: body, fontSize: 36, color: PAPER, opacity: tag * 0.7 }}>Grow smarter. Rank higher.</div>
        </Center>
      ) : null}
      <Sfx name="whoosh" at={0} volume={0.6} />
      {kw.split("").map((_, i) => (
        <Sfx key={i} name="type" at={kwAt + i * 3} volume={0.45} />
      ))}
      <Sfx name="notify" at={kwAt + kw.length * 3 + 2} volume={0.75} />
      <Sfx name="logo" at={logoAt + 2} volume={0.85} />
    </AbsoluteFill>
  );
};

export const GbpReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const ch = (from: number, to: number) => ({ from: b(from), durationInFrames: b(to) - b(from) });
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Sequence {...ch(0, 4)}>
        <Hook />
        <Finish dark />
      </Sequence>
      <Sequence {...ch(4, 12)}>
        <Why />
        <Finish dark={false} />
      </Sequence>
      <Sequence {...ch(12, 20)}>
        <Fix n="01" title="Wrong main category" line="Your primary category decides which searches you show up in." bg={INK} ink={PAPER} accent={brand.coral}>
          <CategoryUI ink={PAPER} />
        </Fix>
        <Finish dark />
      </Sequence>
      <Sequence {...ch(20, 28)}>
        <Fix n="02" title="A profile that looks closed" line="No new photos or posts for months. Add fresh ones every week." bg={brand.coral} ink={PAPER} accent={INK}>
          <PhotoGrid />
        </Fix>
        <Finish dark={false} />
      </Sequence>
      <Sequence {...ch(28, 36)}>
        <Fix n="03" title="Silent on reviews" line="Reply to every review, good or bad. People read your replies." bg={PAPER} ink={INK} accent={brand.coral}>
          <ReviewUI />
        </Fix>
        <Finish dark={false} />
        <Sfx name="riser" at={b(8) - 50} volume={0.5} />
      </Sequence>
      <Sequence {...ch(36, 40)}>
        <Flurry />
        <Finish dark />
      </Sequence>
      <Sequence from={b(40)} durationInFrames={durationInFrames - b(40)}>
        <Lockup />
        <Finish dark />
      </Sequence>
      <Audio
        src={staticFile("music/a1-upbeat-corporate.mp3")}
        startFrom={MUSIC_PHASE_FRAMES}
        volume={(f) =>
          interpolate(f, [0, 6, b(36) - 4, b(36), b(37), durationInFrames - 24, durationInFrames], [0, 0.42, 0.42, 0.12, 0.42, 0.42, 0], clamp)
        }
      />
    </AbsoluteFill>
  );
};
