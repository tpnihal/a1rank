import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "./brand";
import { body, display } from "./fonts";
import { InstaProfile, Phone, Stars, uiFont } from "./ui/PlatformUI";
import { Outro, Sfx } from "./PromoReel";

/* Voice-over led reel for Dubai owners who run only Instagram and have no website.
   Every cut is locked to the word timings of public/vo/no-website.mp3 (ElevenLabs, voice Liam).
   Prices are the real a1rank.com website plans. "Luna Café" and the search results are fictional. */

const FPS = 30;
const f = (sec: number) => Math.round(sec * FPS);
const P = "images/stock/";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ip = (fr: number, a: number, b: number, from = 0, to = 1) => interpolate(fr, [a, b], [from, to], clamp);

// Scene boundaries (seconds) from the transcript
const T = { hook: 0, risk: 2.26, google: 8.5, yours: 13.76, plans: 17.6, cta: 23.94, loop: 26.3, outro: 28.95, end: 30.75 };
export const noWebsiteV2Duration = f(T.end);

/* ------------------------------ Captions ------------------------------ */
// [text, start second]; grouped in short chunks, the spoken word lights up
const CAPS: [string, number][][] = [
  [["One", 2.32], ["ban,", 2.64]],
  [["or", 3.12], ["one", 3.36], ["stolen", 3.6], ["password,", 3.92]],
  [["and", 4.76], ["the", 4.88], ["business", 5.16]],
  [["you", 5.4], ["spent", 5.52], ["years", 5.92], ["building", 6.32]],
  [["can", 6.8], ["vanish", 7.12], ["overnight.", 7.6]],
  [["And", 8.56], ["Google?", 8.8]],
  [["When", 9.52], ["customers", 9.88], ["search", 10.24], ["there,", 10.56]],
  [["the", 11.0], ["shop", 11.12], ["with", 11.4], ["a", 11.52], ["website", 11.68]],
  [["shows", 12.28], ["up.", 12.48]],
  [["Not", 12.96], ["you.", 13.2]],
  [["A", 13.92], ["website", 14.08], ["is", 14.64], ["the", 14.84], ["one", 15.04], ["place", 15.2]],
  [["online", 15.52], ["that's", 16.0], ["really", 16.32], ["yours.", 16.72]],
  [["At", 17.68], ["A1", 17.84], ["Rank,", 18.16]],
  [["a", 18.6], ["landing", 18.72], ["page", 19.04], ["starts", 19.44], ["at", 19.72]],
  [["AED", 19.96], ["699,", 20.16]],
  [["and", 21.24], ["a", 21.36], ["full", 21.52], ["business", 21.76], ["website", 22.08]],
  [["is", 22.56], ["AED", 22.72], ["1,299.", 22.96]],
];
const CAP_END = 23.9;

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let idx = -1;
  for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0][1] - 0.04) idx = i;
  if (idx < 0 || t > CAP_END) return null;
  const chunk = CAPS[idx];
  const start = f(chunk[0][1]);
  const pop = spring({ frame: frame - start + 1, fps: FPS, config: { damping: 14, stiffness: 260 } });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1318, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.88 + pop * 0.12})`, background: "rgba(11,11,13,.9)", borderRadius: 26, padding: "18px 34px", display: "flex", gap: 16, fontFamily: body, fontWeight: 800, fontSize: 56, boxShadow: "0 18px 50px rgba(0,0,0,.35)" }}>
        {chunk.map(([w, s], i) => {
          const on = t >= s - 0.04;
          const active = on && (i === chunk.length - 1 || t < chunk[i + 1][1] - 0.04);
          return (
            <span key={i} style={{ color: active ? brand.coral : on ? brand.white : "rgba(255,255,255,.38)", transform: `translateY(${active ? -4 : 0}px)`, display: "inline-block" }}>
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ------------------------------ Helpers ------------------------------ */
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const frame = useCurrentFrame();
  const a = f(from);
  const b = f(to);
  const local = frame - a;
  const dur = b - a;
  const inn = ip(local, 0, 6);
  const out = ip(local, dur - 5, dur);
  if (frame < a || frame >= b) return null;
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, inn * 1.5) * (1 - out * 0.7), transform: `translateY(${(1 - inn) * 90 - out * 150}px) scale(${1 + out * 0.06})`, filter: `blur(${(1 - inn) * 14 + out * 16}px)` }}>
      <Sequence from={a} durationInFrames={dur} layout="none">
        {children}
      </Sequence>
    </AbsoluteFill>
  );
};

const Glow: React.FC<{ bg: string; glow: string }> = ({ bg, glow }) => {
  const frame = useCurrentFrame();
  const x = 50 + Math.sin(frame / 40) * 22;
  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}% 26%, ${glow} 0%, transparent 58%)` }} />
    </AbsoluteFill>
  );
};

const slam = (frame: number, at: number) => spring({ frame: frame - at, fps: FPS, config: { damping: 11, stiffness: 230 } });
const sc = (p: number, from: number) => interpolate(p, [0, 1, 1.4], [from, 1, 0.9], clamp);
const rise = (frame: number, at: number) => spring({ frame: frame - at, fps: FPS, config: { damping: 15, stiffness: 190 } });
const shakeOf = (frame: number, at: number, amp = 24, len = 9) => (frame >= at && frame < at + len ? (random(frame) - 0.5) * amp * (1 - (frame - at) / len) : 0);

/* ------------------------------ 1. Hook ------------------------------ */
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = 1.02 + frame * 0.0022;
  const own = slam(frame, f(0.5));
  const sh = shakeOf(frame, f(0.5));
  const w = (at: number) => {
    const p = rise(frame, at);
    return { opacity: p, transform: `translateY(${(1 - p) * 50}px)`, display: "inline-block" } as React.CSSProperties;
  };
  const strike = ip(frame, f(0.5) + 8, f(0.5) + 16, 0, 100);
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      <Img src={staticFile("images/gen/owner-worried.jpg")} style={{ position: "absolute", left: "50%", bottom: -40, height: 1340, marginLeft: -1191, transform: `scale(${zoom}) translate(${sh}px, ${sh / 2}px)`, transformOrigin: "50% 40%" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,11,13,1) 0%, rgba(11,11,13,1) 30%, rgba(11,11,13,.5) 46%, rgba(11,11,13,0) 60%, rgba(11,11,13,.8) 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 24%, rgba(236,37,99,.3) 0%, transparent 55%)", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 215, textAlign: "center", color: brand.white }}>
        <div style={{ fontFamily: body, fontWeight: 800, fontSize: 92, ...w(0) }}>You don’t</div>
        <div style={{ position: "relative", display: "inline-block", fontFamily: display, fontSize: 340, lineHeight: 0.98, color: brand.coral, letterSpacing: 4, opacity: own > 0.01 ? 1 : 0, transform: `scale(${sc(own, 2.6)}) rotate(${(1 - own) * -6}deg)`, textShadow: "0 20px 80px rgba(236,37,99,.55)" }}>
          OWN
          <div style={{ position: "absolute", left: "-4%", bottom: 22, height: 18, width: `${strike * 1.08}%`, background: brand.white, borderRadius: 9 }} />
        </div>
        <div style={{ fontFamily: body, fontWeight: 800, fontSize: 84, lineHeight: 1.1, marginTop: 14 }}>
          <span style={w(f(0.86))}>your&nbsp;</span>
          <span style={{ ...w(f(1.16)), background: brand.gradient, padding: "2px 22px", borderRadius: 18 }}>Instagram</span>
          <span style={w(f(1.5))}>&nbsp;page.</span>
        </div>
      </div>
      <Sfx name="type" at={0} volume={0.4} />
      <Sfx name="impact" at={f(0.5)} volume={0.75} />
      <Sfx name="swoosh" at={f(0.5) + 8} volume={0.45} />
      <Sfx name="pop" at={f(1.16)} volume={0.45} />
    </AbsoluteFill>
  );
};

/* ------------------------- 2. Risk: ban, hack, vanish ------------------------- */
const GRID = [P + "restaurant-dining.jpg", P + "restaurant-interior.jpg", P + "beauty-hair.jpg", P + "restaurant-interior.jpg", P + "restaurant-dining.jpg", P + "retail-store.jpg"];
const RiskScene: React.FC = () => {
  const frame = useCurrentFrame(); // local, scene starts at 2.26 s
  const at = (sec: number) => f(sec - T.risk);
  const enter = rise(frame, 0);
  const ban = slam(frame, at(2.64));
  const banOut = ip(frame, at(3.5), at(3.7));
  const alert = rise(frame, at(3.6));
  const alertOut = ip(frame, at(4.95), at(5.15));
  const spot = ip(frame, at(5.16), at(5.4)) * (1 - ip(frame, at(6.9), at(7.1)));
  const vanish = ip(frame, at(7.12), at(7.75));
  const dead = ip(frame, at(7.55), at(7.85));
  const sh = shakeOf(frame, at(2.64), 30) + shakeOf(frame, at(3.6), 16) + shakeOf(frame, at(7.12), 26, 14);
  const followers = Math.round(12400 * (1 - vanish));
  const fmt = followers >= 1000 ? `${(followers / 1000).toFixed(1)}K` : `${followers}`;
  const redFlash = ip(frame, at(2.64), at(2.64) + 3) * (1 - ip(frame, at(2.64) + 3, at(2.64) + 12));
  return (
    <AbsoluteFill>
      <Glow bg={brand.black} glow="rgba(236,37,99,.3)" />
      <AbsoluteFill style={{ background: "#ff1f3d", opacity: redFlash * 0.35 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", transform: `translate(${sh}px, ${(1 - enter) * 500 + sh / 2}px) rotate(${(1 - enter) * 5 + Math.sin(frame / 30) * 0.6}deg) scale(${1 + frame * 0.0004})` }}>
        <Phone width={560}>
          <div style={{ filter: `grayscale(${Math.max(ban * (1 - banOut), vanish)}) blur(${vanish * 5}px)`, opacity: 1 - dead }}>
            <InstaProfile width={516} handle="luna.cafe.dubai" name="Luna Café · Dubai" bio={"Coffee, brunch & desserts ☕\nDM to order · Dubai, UAE"} avatar={P + "restaurant-interior.jpg"} posts={Math.round(248 * (1 - vanish))} followers={fmt} following={310} grid={GRID} />
          </div>
          {/* grid tiles falling away */}
          {vanish > 0 && dead < 1
            ? GRID.map((g, i) => {
                const d = ip(frame, at(7.12) + i * 2, at(7.12) + i * 2 + 14);
                return <div key={i} style={{ position: "absolute", left: 22 + (i % 3) * 172, top: 640 + Math.floor(i / 3) * 215 + d * 500, width: 170, height: 213, background: "#111", opacity: d * (1 - d) * 3, transform: `rotate(${d * (i % 2 ? 40 : -40)}deg)` }} />;
              })
            : null}
          {/* dead account screen */}
          <AbsoluteFill style={{ opacity: dead, background: "#fff", justifyContent: "center", alignItems: "center", fontFamily: uiFont, color: "#262626", textAlign: "center", padding: 50 }}>
            <div style={{ width: 150, height: 150, borderRadius: "50%", border: "8px solid #c7c7c7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, color: "#c7c7c7", fontWeight: 300 }}>?</div>
            <div style={{ fontSize: 40, fontWeight: 700, marginTop: 34 }}>User not found</div>
            <div style={{ fontSize: 26, color: "#8e8e8e", marginTop: 12, lineHeight: 1.35 }}>This account may have been removed.</div>
          </AbsoluteFill>
          {/* spotlight on followers while "business you spent years building" */}
          <div style={{ position: "absolute", left: 256, top: 158, width: 138, height: 108, borderRadius: 24, border: `6px solid ${brand.coral}`, opacity: spot, transform: `scale(${1.25 - spot * 0.25})`, boxShadow: "0 0 50px rgba(240,70,81,.7)" }} />
        </Phone>
      </div>
      {/* ACCOUNT DISABLED stamp */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", opacity: (ban > 0.01 ? 1 : 0) * (1 - banOut) }}>
        <div style={{ transform: `scale(${sc(ban, 3)}) rotate(-9deg)`, border: "12px solid #ff2d46", color: "#ff2d46", background: "rgba(11,11,13,.86)", fontFamily: display, fontSize: 118, letterSpacing: 5, padding: "8px 40px", borderRadius: 22, lineHeight: 1.1, textAlign: "center" }}>
          ACCOUNT
          <br />
          DISABLED
        </div>
      </div>
      {/* security alert */}
      <div style={{ position: "absolute", left: 110, right: 110, top: 270, opacity: Math.min(1, alert * 1.4) * (1 - alertOut), transform: `translateY(${(1 - alert) * -260 - alertOut * 200}px)` }}>
        <div style={{ background: "rgba(250,250,250,.97)", borderRadius: 40, padding: "30px 36px", display: "flex", gap: 26, alignItems: "center", fontFamily: uiFont, boxShadow: "0 30px 80px rgba(0,0,0,.55)" }}>
          <div style={{ width: 96, height: 96, borderRadius: 24, background: "#ff2d46", color: "#fff", fontSize: 64, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>!</div>
          <div>
            <div style={{ fontSize: 26, color: "#8e8e8e", fontWeight: 600, letterSpacing: 1 }}>SECURITY ALERT · now</div>
            <div style={{ fontSize: 40, fontWeight: 700, color: "#111", marginTop: 4 }}>Your password was changed</div>
            <div style={{ fontSize: 30, color: "#555", marginTop: 4 }}>New login from an unknown device</div>
          </div>
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="impact" at={at(2.64)} volume={0.7} />
      <Sfx name="notify" at={at(3.6)} volume={0.55} />
      <Sfx name="tick" at={at(5.16)} volume={0.4} />
      <Sfx name="riser" at={at(6.0)} volume={0.35} />
      <Sfx name="swoosh" at={at(7.12)} volume={0.55} />
      <Sfx name="impact" at={at(7.6)} volume={0.55} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 3. Google ------------------------------ */
const QUERY = "cafe near me";
const RESULTS = [
  { name: "Bean & Brew Café", rating: 4.8, reviews: 412, cat: "Café · Business Bay", photo: P + "restaurant-dining.jpg", site: "beanandbrew.example" },
  { name: "Marina Roast House", rating: 4.6, reviews: 268, cat: "Coffee shop · Dubai Marina", photo: P + "restaurant-interior.jpg", site: "marinaroast.example" },
  { name: "Souk Coffee Co.", rating: 4.5, reviews: 190, cat: "Café · Deira", photo: P + "retail-store.jpg", site: "soukcoffee.example" },
];
const GoogleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const at = (sec: number) => f(sec - T.google);
  const typed = Math.floor(ip(frame, at(8.6), at(9.3), 0, QUERY.length));
  const bar = rise(frame, 0);
  const hi = ip(frame, at(11.1), at(11.35));
  const notYou = slam(frame, at(12.96));
  const sh = shakeOf(frame, at(12.96), 26);
  const luna = rise(frame, at(12.3));
  return (
    <AbsoluteFill>
      <Glow bg="#F8F9FA" glow="rgba(66,133,244,.14)" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 200, fontFamily: uiFont, transform: `translate(${sh}px, ${sh / 2}px)` }}>
        <div style={{ textAlign: "center", fontSize: 104, fontWeight: 600, letterSpacing: -3, opacity: bar, transform: `scale(${0.8 + bar * 0.2})`, marginBottom: 26 }}>
          {"Google".split("").map((c, i) => (
            <span key={i} style={{ color: ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"][i] }}>{c}</span>
          ))}
        </div>
        <div style={{ background: "#fff", borderRadius: 60, height: 112, display: "flex", alignItems: "center", gap: 22, padding: "0 40px", boxShadow: "0 10px 34px rgba(0,0,0,.16)", fontSize: 44, color: "#202124", transform: `translateY(${(1 - bar) * 60}px)`, opacity: bar }}>
          <svg width={46} height={46} viewBox="0 0 24 24" fill="none" stroke="#9aa0a6" strokeWidth={2.4}><circle cx={11} cy={11} r={7} /><path d="M16.5 16.5 21 21" strokeLinecap="round" /></svg>
          <span>{QUERY.slice(0, typed)}</span>
          <span style={{ width: 3, height: 50, background: "#4285F4", opacity: Math.floor(frame / 8) % 2 ? 0 : 1 }} />
        </div>
        <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 20 }}>
          {RESULTS.map((r, i) => {
            const p = rise(frame, at(9.52) + i * 6);
            const top = i === 0 ? hi : 0;
            return (
              <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 70}px) scale(${1 + top * 0.045})`, background: "#fff", borderRadius: 30, padding: 26, display: "flex", gap: 24, alignItems: "center", boxShadow: top ? `0 0 0 ${6 * top}px ${brand.coral}, 0 30px 70px rgba(240,70,81,.35)` : "0 8px 26px rgba(0,0,0,.09)", position: "relative", zIndex: i === 0 ? 2 : 1 }}>
                <Img src={staticFile(r.photo)} style={{ width: 150, height: 150, borderRadius: 20, objectFit: "cover" }} />
                <div style={{ flex: 1, color: "#202124" }}>
                  <div style={{ fontSize: 38, fontWeight: 600 }}>{r.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 27, color: "#70757a", marginTop: 4 }}>
                    {r.rating.toFixed(1)} <Stars value={r.rating} size={25} /> ({r.reviews})
                  </div>
                  <div style={{ fontSize: 27, color: "#70757a", marginTop: 2 }}>{r.cat}</div>
                </div>
                <div style={{ background: top ? brand.gradient : "#E8F0FE", color: top ? "#fff" : "#1a73e8", borderRadius: 999, padding: "14px 26px", fontSize: 28, fontWeight: 700, display: "flex", gap: 10, alignItems: "center", transform: `scale(${1 + top * 0.12})` }}>
                  <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={12} r={9} /><path d="M3 12h18M12 3c3 3.5 3 14.500 0 18M12 3c-3 3.5-3 14.500 0 18" /></svg>
                  Website
                </div>
              </div>
            );
          })}
          {/* the Instagram-only shop: not in the list */}
          <div style={{ opacity: luna * 0.95, transform: `translateY(${(1 - luna) * 60}px)`, background: "#fff", borderRadius: 30, padding: 26, display: "flex", gap: 24, alignItems: "center", border: "4px dashed #c9cdd2", position: "relative" }}>
            <div style={{ width: 150, height: 150, borderRadius: 20, background: "#eceff1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, color: "#b0b6bc" }}>?</div>
            <div style={{ flex: 1, color: "#9aa0a6" }}>
              <div style={{ fontSize: 38, fontWeight: 600 }}>Luna Café · Dubai</div>
              <div style={{ fontSize: 27, marginTop: 6 }}>Instagram only · no website</div>
            </div>
            <div style={{ position: "absolute", left: 20, right: 20, top: "50%", height: 8, background: "#ff2d46", borderRadius: 4, transformOrigin: "left", transform: `scaleX(${ip(frame, at(12.96), at(12.96) + 7)})` }} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", right: 70, top: 1128, opacity: notYou > 0.01 ? 1 : 0 }}>
        <div style={{ transform: `scale(${sc(notYou, 3)}) rotate(-6deg)`, transformOrigin: "right center", background: "#ff2d46", color: "#fff", fontFamily: display, fontSize: 112, padding: "0 36px", borderRadius: 22, letterSpacing: 4, boxShadow: "0 30px 80px rgba(255,45,70,.5)" }}>NOT YOU.</div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      {Array.from({ length: QUERY.length }).map((_, i) => (
        <Sfx key={i} name="type" at={at(8.6) + Math.round((i * (at(9.3) - at(8.6))) / QUERY.length)} volume={0.3} />
      ))}
      {RESULTS.map((_, i) => (
        <Sfx key={i} name="pop" at={at(9.52) + i * 6} volume={0.4} />
      ))}
      <Sfx name="notify" at={at(11.1)} volume={0.4} />
      <Sfx name="impact" at={at(12.96)} volume={0.7} />
    </AbsoluteFill>
  );
};

/* --------------------- 4. Yours: real A1 Rank client websites --------------------- */
const SITES = [
  { img: "images/alrawabidairy.jpg", url: "alrawabidairy.com" },
  { img: "images/regalskygold.jpg", url: "regalskygold.com" },
  { img: "images/rogersdenim.jpg", url: "rogersdenim.com" },
];
const YoursScene: React.FC = () => {
  const frame = useCurrentFrame();
  const at = (sec: number) => f(sec - T.yours);
  const yours = slam(frame, at(16.72));
  const sh = shakeOf(frame, at(16.72), 22);
  const head = rise(frame, at(13.92));
  return (
    <AbsoluteFill>
      <Glow bg={brand.paper} glow="rgba(240,70,81,.22)" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 210, textAlign: "center", fontFamily: body, fontWeight: 800, fontSize: 70, color: brand.black, lineHeight: 1.12, opacity: head, transform: `translateY(${(1 - head) * 50}px)` }}>
        The one place online
        <br />
        that’s really
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: yours > 0.01 ? 1 : 0 }}>
        <span style={{ display: "inline-block", fontFamily: display, fontSize: 250, lineHeight: 1, letterSpacing: 4, background: brand.gradient, WebkitBackgroundClip: "text", color: "transparent", transform: `scale(${sc(yours, 2.4)}) translate(${sh}px, 0)` }}>YOURS.</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, height: 640, perspective: 1600 }}>
        {SITES.map((s, i) => {
          const p = rise(frame, at(14.08) + i * 9);
          const drift = Math.sin((frame + i * 20) / 26) * 6;
          return (
            <div key={i} style={{ position: "absolute", left: 110 + i * 26, top: i * 180 + drift, width: 860 - i * 52, opacity: p, transform: `translateX(${(1 - p) * (i % 2 ? -700 : 700)}px) rotateY(${(i % 2 ? 1 : -1) * (10 - p * 4)}deg) rotateX(4deg)`, borderRadius: 22, overflow: "hidden", background: "#fff", boxShadow: "0 34px 80px rgba(11,11,13,.3)", zIndex: i }}>
              <div style={{ height: 50, background: "#ECECEE", display: "flex", alignItems: "center", gap: 9, padding: "0 20px" }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <div key={c} style={{ width: 15, height: 15, borderRadius: "50%", background: c }} />
                ))}
                <div style={{ marginLeft: 16, flex: 1, height: 30, borderRadius: 15, background: "#fff", fontFamily: uiFont, fontSize: 19, color: "#555", display: "flex", alignItems: "center", padding: "0 16px" }}>🔒 {s.url}</div>
              </div>
              <Img src={staticFile(s.img)} style={{ width: "100%", display: "block" }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 628, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: brand.black, opacity: 0.55 * rise(frame, at(15.2)) }}>WEBSITES BUILT BY A1 RANK</div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      {SITES.map((_, i) => (
        <Sfx key={i} name="swoosh" at={at(14.08) + i * 9} volume={0.4} />
      ))}
      <Sfx name="impact" at={at(16.72)} volume={0.7} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 5. Plans ------------------------------ */
const Count: React.FC<{ to: number; start: number; end: number }> = ({ to, start, end }) => {
  const frame = useCurrentFrame();
  const v = Math.round(ip(frame, start, end) ** 0.6 * to);
  return <>{v.toLocaleString("en-US")}</>;
};
const PlansScene: React.FC = () => {
  const frame = useCurrentFrame();
  const at = (sec: number) => f(sec - T.plans);
  const logo = rise(frame, at(17.68));
  const c1 = rise(frame, at(18.6));
  const p1 = slam(frame, at(19.96));
  const c2 = rise(frame, at(21.3));
  const p2 = slam(frame, at(22.72));
  const rest = rise(frame, at(23.2));
  const sh = shakeOf(frame, at(19.96), 14) + shakeOf(frame, at(22.72), 22);
  const dim1 = ip(frame, at(21.3), at(21.6));
  return (
    <AbsoluteFill>
      <Glow bg={brand.black} glow="rgba(236,37,99,.34)" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 210, transform: `translate(${sh}px, ${sh / 2}px)` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, opacity: logo, transform: `translateY(${(1 - logo) * 40}px)` }}>
          <Img src={staticFile("logo-mark.svg")} style={{ width: 96 }} />
          <div style={{ fontFamily: body, fontWeight: 800, fontSize: 64, color: brand.white }}>
            A1 Rank <span style={{ color: brand.coral }}>website plans</span>
          </div>
        </div>
        {/* Landing page */}
        <div style={{ marginTop: 56, opacity: c1 * (1 - dim1 * 0.45), transform: `translateX(${(1 - c1) * -500}px) scale(${1 - dim1 * 0.05})`, background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.16)", borderRadius: 44, padding: "40px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", color: brand.white }}>
          <div>
            <div style={{ fontFamily: body, fontWeight: 800, fontSize: 56 }}>Landing page</div>
            <div style={{ fontFamily: body, fontSize: 32, opacity: 0.7, marginTop: 4 }}>Perfect for startups</div>
          </div>
          <div style={{ fontFamily: display, fontSize: 140, lineHeight: 1, transform: `scale(${sc(p1, 1.5)})`, transformOrigin: "right center", opacity: frame >= at(19.4) ? 1 : 0 }}>
            <span style={{ fontFamily: body, fontWeight: 700, fontSize: 38, marginRight: 12, opacity: 0.75 }}>AED</span>
            <Count to={699} start={at(19.4)} end={at(19.96)} />
          </div>
        </div>
        {/* Business website */}
        <div style={{ marginTop: 44, position: "relative", opacity: c2, transform: `translateX(${(1 - c2) * 500}px) scale(${1 + p2 * 0.03})`, background: brand.gradient, borderRadius: 48, padding: "56px 48px 48px", color: brand.white, boxShadow: `0 40px 110px rgba(236,37,99,${0.3 + p2 * 0.3})` }}>
          <div style={{ position: "absolute", top: -26, left: 46, background: brand.white, color: brand.pink, fontFamily: body, fontWeight: 800, fontSize: 28, letterSpacing: 4, padding: "10px 28px", borderRadius: 999, transform: `scale(${slam(frame, at(22.0))})` }}>★ RECOMMENDED</div>
          <div style={{ fontFamily: body, fontWeight: 800, fontSize: 62 }}>Business website</div>
          <div style={{ fontFamily: body, fontSize: 34, opacity: 0.88, marginTop: 4 }}>3 to 5 pages</div>
          <div style={{ fontFamily: display, fontSize: 230, lineHeight: 1, marginTop: 16, transform: `scale(${sc(p2, 1.4)})`, transformOrigin: "left center", opacity: frame >= at(22.3) ? 1 : 0 }}>
            <span style={{ fontFamily: body, fontWeight: 700, fontSize: 48, marginRight: 16, opacity: 0.85 }}>AED</span>
            <Count to={1299} start={at(22.3)} end={at(22.72)} />
          </div>
        </div>
        {/* the other two plans */}
        <div style={{ marginTop: 34, display: "flex", gap: 22, opacity: rest, transform: `translateY(${(1 - rest) * 50}px)` }}>
          {[["SEO website · 20 pages", "1,999"], ["Online store", "2,999"]].map(([n, p]) => (
            <div key={n} style={{ flex: 1, background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.16)", borderRadius: 30, padding: "22px 28px", color: brand.white, fontFamily: body }}>
              <div style={{ fontSize: 28, opacity: 0.75, fontWeight: 600 }}>{n}</div>
              <div style={{ fontFamily: display, fontSize: 62, marginTop: 2 }}>
                <span style={{ fontFamily: body, fontWeight: 700, fontSize: 24, marginRight: 8, opacity: 0.7 }}>AED</span>
                {p}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="swoosh" at={at(18.6)} volume={0.4} />
      <Sfx name="tick" at={at(19.4)} volume={0.35} />
      <Sfx name="tick" at={at(19.4) + 5} volume={0.35} />
      <Sfx name="tick" at={at(19.4) + 10} volume={0.35} />
      <Sfx name="impact" at={at(19.96)} volume={0.6} />
      <Sfx name="swoosh" at={at(21.3)} volume={0.4} />
      <Sfx name="pop" at={at(22.0)} volume={0.45} />
      <Sfx name="tick" at={at(22.3)} volume={0.35} />
      <Sfx name="tick" at={at(22.3) + 5} volume={0.35} />
      <Sfx name="impact" at={at(22.72)} volume={0.75} />
      <Sfx name="pop" at={at(23.2)} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ------------------------------ 6. CTA ------------------------------ */
const KEY = "WEBSITE";
const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const at = (sec: number) => f(sec - T.cta);
  const head = rise(frame, 0);
  const box = rise(frame, 4);
  const typed = Math.floor(ip(frame, at(24.24), at(24.8), 0, KEY.length));
  const sent = slam(frame, at(25.0));
  const wa = rise(frame, at(25.2));
  return (
    <AbsoluteFill>
      <Glow bg={brand.gradient} glow="rgba(255,255,255,.26)" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 330, textAlign: "center", color: brand.white }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 80, opacity: head, transform: `translateY(${(1 - head) * 50}px)` }}>Comment</div>
        <div style={{ fontFamily: display, fontSize: 250, lineHeight: 1.05, letterSpacing: 6, textShadow: "0 24px 70px rgba(0,0,0,.25)" }}>
          {KEY.slice(0, typed)}
          <span style={{ opacity: typed < KEY.length && Math.floor(frame / 5) % 2 ? 1 : 0 }}>|</span>
        </div>
        {/* Instagram-style comment bar */}
        <div style={{ marginTop: 36, opacity: box, transform: `translateY(${(1 - box) * 60}px)`, background: brand.white, borderRadius: 999, padding: "20px 24px 20px 28px", display: "flex", alignItems: "center", gap: 22, fontFamily: uiFont, boxShadow: "0 30px 80px rgba(0,0,0,.25)" }}>
          <Img src={staticFile("logo-mark.svg")} style={{ width: 78, height: 78, borderRadius: "50%", background: brand.black, padding: 16, boxSizing: "border-box" }} />
          <div style={{ flex: 1, textAlign: "left", fontSize: 44, fontWeight: 600, color: "#111" }}>{KEY.slice(0, typed) || <span style={{ color: "#9a9a9a", fontWeight: 400 }}>Add a comment…</span>}</div>
          <div style={{ background: sent > 0.01 ? brand.gradient : "#e6e6e6", color: "#fff", borderRadius: 999, padding: "16px 34px", fontSize: 36, fontWeight: 700, transform: `scale(${1 + (sent > 0.01 ? (1 - sent) * 0.3 : 0)})` }}>Post</div>
        </div>
        <div style={{ marginTop: 46, fontFamily: body, fontWeight: 600, fontSize: 46, opacity: wa, transform: `translateY(${(1 - wa) * 40}px)` }}>and we’ll send you the plans</div>
        <div style={{ marginTop: 60, opacity: wa, transform: `scale(${0.8 + wa * 0.2})`, display: "inline-flex", alignItems: "center", gap: 20, background: brand.black, borderRadius: 999, padding: "20px 44px", fontFamily: body }}>
          <span style={{ fontSize: 30, opacity: 0.7, fontWeight: 600 }}>WhatsApp</span>
          <span style={{ fontSize: 50, fontWeight: 800, letterSpacing: 1 }}>+971 50 330 7246</span>
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      {Array.from({ length: KEY.length }).map((_, i) => (
        <Sfx key={i} name="type" at={at(24.24) + Math.round((i * (at(24.8) - at(24.24))) / KEY.length)} volume={0.35} />
      ))}
      <Sfx name="notify" at={at(25.0)} volume={0.55} />
      <Sfx name="pop" at={at(25.2)} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ------------------------- 7. Loop line: rent vs own ------------------------- */
const LoopScene: React.FC = () => {
  const frame = useCurrentFrame();
  const at = (sec: number) => f(sec - T.loop);
  const rent = rise(frame, at(26.4));
  const own = slam(frame, at(27.6));
  const dim = ip(frame, at(27.6), at(27.8));
  const sh = shakeOf(frame, at(27.6), 26);
  return (
    <AbsoluteFill>
      <Glow bg={brand.black} glow="rgba(236,37,99,.3)" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 380, textAlign: "center", transform: `translate(${sh}px, ${sh / 2}px)` }}>
        <div style={{ opacity: rent * (1 - dim * 0.6), transform: `translateY(${(1 - rent) * 60}px) scale(${1 - dim * 0.08})`, color: brand.white }}>
          <div style={{ fontFamily: display, fontSize: 190, lineHeight: 1, letterSpacing: 4, opacity: 0.9 }}>RENT</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 76, marginTop: 6, opacity: 0.85 }}>Instagram.</div>
        </div>
        <div style={{ marginTop: 70, opacity: own > 0.01 ? 1 : 0, transform: `scale(${sc(own, 2.4)})` }}>
          <div style={{ fontFamily: display, fontSize: 330, lineHeight: 1, letterSpacing: 6, color: brand.coral, textShadow: "0 20px 90px rgba(236,37,99,.6)" }}>OWN</div>
          <div style={{ fontFamily: body, fontWeight: 800, fontSize: 88, color: brand.white, marginTop: 6 }}>your website.</div>
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="pop" at={at(26.4)} volume={0.4} />
      <Sfx name="impact" at={at(27.6)} volume={0.8} />
    </AbsoluteFill>
  );
};

/* ------------------------------ Reel ------------------------------ */
export const NoWebsiteReelV2: React.FC = () => {
  const total = noWebsiteV2Duration;
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      <Scene from={T.hook} to={T.risk}><HookScene /></Scene>
      <Scene from={T.risk} to={T.google}><RiskScene /></Scene>
      <Scene from={T.google} to={T.yours}><GoogleScene /></Scene>
      <Scene from={T.yours} to={T.plans}><YoursScene /></Scene>
      <Scene from={T.plans} to={T.cta}><PlansScene /></Scene>
      <Scene from={T.cta} to={T.loop}><CtaScene /></Scene>
      <Scene from={T.loop} to={T.outro}><LoopScene /></Scene>
      <Captions />
      <Sequence from={f(T.outro)} durationInFrames={total - f(T.outro)}>
        <Outro handle={brand.handle} website={brand.website} />
      </Sequence>
      <Audio src={staticFile("vo/no-website.mp3")} volume={1} />
      <Audio src={staticFile("music/no-website-bed.mp3")} volume={(fr) => interpolate(fr, [0, 8, f(28.6), f(29.9)], [0, 0.17, 0.17, 0], clamp)} />
    </AbsoluteFill>
  );
};
