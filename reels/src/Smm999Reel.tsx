import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";

/* "Social media packages from AED 999" WhatsApp ad (person's brief, Dec 4 2026).
   Black and white editorial type, A1 red as the only accent, no icon clutter.
   Voice: Kokoro af_heart (Apache 2.0). Music: Freesound 756440 (CC0), kept very low.
   Text stays between y=269 and y=1248. */

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ip = (fr: number, a: number, b: number, from = 0, to = 1) => interpolate(fr, [a, b], [from, to], clamp);
const rise = (fr: number, at: number, damping = 16) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 200 } });
const slam = (fr: number, at: number) => spring({ frame: fr - at, fps: FPS, config: { damping: 12, stiffness: 230 } });
const sc = (p: number, from: number) => interpolate(p, [0, 1, 1.4], [from, 1, 0.94], clamp);

const RED = brand.coral;
const BLACK = "#0A0A0B";
const WHITE = "#FAFAF7";
const GREEN = "#25D366";

// voice-over timings (seconds), from out/smm/timing.json
const V = { hook: 0.08, still: 1.15, plan: 2.66, notJust: 3.4, startup: 4.53, corporate: 5.08, study: 5.74, comp: 6.84, we: 8.03, reels: 9.03, car: 9.67, sto: 10.47, posts: 11.26, designed: 12.04, written: 12.69, managed: 13.21, forYou: 13.61, o1: 14.25, logo: 14.95, gbp: 15.94, worth: 17.6, o3: 19.06, pro: 20.5, price: 22.04, aed: 23.15, month: 24.1, cta: 25.0 };
const T = { a: 0, b: 2.58, s: 4.45, c: 7.95, d: 11.97, o: 14.17, e: 21.96, g: 24.92, end: 29.2 };
export const smm999Duration = f(T.end);

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.12 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume} />
  </Sequence>
);

const TX: React.CSSProperties = { fontFamily: mont, fontWeight: 800, letterSpacing: -2, lineHeight: 1.04, textAlign: "center" };

// A line that rises out of a mask, word by word
const Line: React.FC<{ words: [string, number, string?][]; size: number; color: string; top: number }> = ({ words, size, color, top }) => {
  const fr = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, ...TX, fontSize: size, color, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `0 ${size * 0.26}px` }}>
      {words.map(([w, t, c], k) => {
        const p = rise(fr, t, 15);
        return (
          <span key={k} style={{ display: "inline-block", overflow: "hidden", padding: `0 4px ${size * 0.14}px` }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 112}%)`, color: c ?? color }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

const Scene: React.FC<{ from: number; to: number; bg: string; children: React.ReactNode }> = ({ from, to, bg, children }) => {
  const fr = useCurrentFrame();
  const a = f(from);
  const b = f(to);
  if (fr < a || fr >= b) return null;
  // the new scene wipes up over the old one
  const w = from === 0 ? 1 : interpolate(fr - a, [0, 7], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const zoom = 1 + ((fr - a) / (b - a)) * 0.03;
  return (
    <AbsoluteFill style={{ background: bg, clipPath: `inset(${(1 - w) * 100}% 0 0 0)` }}>
      <AbsoluteFill style={{ transform: `scale(${zoom}) translateY(${(1 - w) * 120}px)` }}>
        <Sequence from={a} durationInFrames={b - a} layout="none">
          {children}
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SOCIAL_CLIP_FROM = 72; // frames into the Kling clip (she gives up and puts the phone down)
const SAMPLES = ["reel", "carousel", "story", "post"]; // Kling sample content for each format
/* 1. Hook: a feed of posts going nowhere */
const A: React.FC<{ video?: boolean }> = ({ video }) => {
  const fr = useCurrentFrame();
  const stop = ip(fr, f(V.still), f(V.still) + 14);
  const y = fr * 26 - stop * stop * 0 - (fr > f(V.still) ? (fr - f(V.still)) * 26 * Math.min(1, (fr - f(V.still)) / 14) : 0);
  return (
    <AbsoluteFill>
      {video ? (
        <AbsoluteFill>
          <OffthreadVideo src={staticFile("video/hook-social.mp4")} startFrom={SOCIAL_CLIP_FROM} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 0%", transform: `scale(${1.2 + fr * 0.0006}) translateY(-7%)` }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.1) 30%, rgba(0,0,0,.72) 52%, rgba(0,0,0,.8) 100%)" }} />
        </AbsoluteFill>
      ) : (
        <>
      <AbsoluteFill style={{ opacity: 0.5 - stop * 0.32 }}>
        {Array.from({ length: 36 }).map((_, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const top = ((row * 420 + col * 130 - y) % 5040 + 5040) % 5040 - 500;
          return <div key={i} style={{ position: "absolute", left: 60 + col * 330, top, width: 300, height: 380, borderRadius: 26, border: "3px solid rgba(255,255,255,.5)", background: `rgba(255,255,255,${0.04 + random(`t${i}`) * 0.1})` }} />;
        })}
      </AbsoluteFill>
        </>
      )}
      {video ? null : <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 34% at 50% 26%, ${BLACK} 30%, transparent 100%)` }} />}
      <AbsoluteFill style={{ transform: `translateY(${video ? 390 : 0}px)` }}>
      <Line top={330} size={86} color={WHITE} words={[["Posting", f(V.hook)], ["every", f(V.hook) + 6], ["day,", f(V.hook) + 11]]} />
      <Line top={440} size={86} color={WHITE} words={[["but", f(V.still) - 4], ["still", f(V.still) + 2]]} />
      <Line top={560} size={128} color={RED} words={[["no", f(V.still) + 10], ["enquiries?", f(V.still) + 15]]} />
      </AbsoluteFill>
      {(() => {
        const p = slam(fr, f(1.75));
        return (
          <div style={{ position: "absolute", left: 0, right: 0, top: video ? 1070 : 800, display: "flex", justifyContent: "center", opacity: p > 0.01 ? 1 : 0, transform: `scale(${sc(p, 1.6) * (video ? 0.88 : 1)}) rotate(-3deg)` }}>
            <div style={{ background: WHITE, borderRadius: 34, padding: "26px 44px 32px", textAlign: "center", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}>
              <div style={{ ...TX, fontSize: 40, letterSpacing: 3, textTransform: "uppercase", color: WHITE, background: RED, borderRadius: 14, padding: "8px 22px 10px", display: "inline-block" }}>Startup launch offer</div>
              <div style={{ ...TX, fontSize: 66, color: BLACK, marginTop: 16 }}><span style={{ color: RED }}>FREE</span> Google Business setup</div>
              <div style={{ ...TX, fontSize: 42, color: "rgba(10,10,11,.6)", marginTop: 10 }}>worth AED 400</div>
            </div>
          </div>
        );
      })()}
      <Sfx name="pop" at={f(1.75)} volume={0.12} />
      <Sfx name="whoosh" at={0} volume={0.12} />
      <Sfx name="tick" at={f(V.still) + 10} volume={0.14} />
    </AbsoluteFill>
  );
};

/* 2. The idea */
const B: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.b);
  const plan = slam(fr, at(V.plan) + 16);
  const strike = ip(fr, at(V.notJust) + 16, at(V.notJust) + 24);
  return (
    <AbsoluteFill>
      <Line top={330} size={92} color={BLACK} words={[["You", at(V.plan) + 2], ["need", at(V.plan) + 6], ["a", at(V.plan) + 10]]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, ...TX, fontWeight: 900, fontSize: 330, color: RED, letterSpacing: -12, opacity: plan > 0.01 ? 1 : 0, transform: `scale(${sc(plan, 1.7)})` }}>plan.</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 850, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", ...TX, fontSize: 92, color: BLACK, opacity: ip(fr, at(V.notJust), at(V.notJust) + 6), transform: `translateY(${(1 - rise(fr, at(V.notJust))) * 40}px)` }}>
          Not just posts.
          <div style={{ position: "absolute", left: "58%", right: "-2%", top: "52%", height: 10, background: BLACK, borderRadius: 5, transformOrigin: "left center", transform: `scaleX(${strike})` }} />
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.1} />
      <Sfx name="pop" at={at(V.plan) + 16} volume={0.14} />
      <Sfx name="tick" at={at(V.notJust) + 16} volume={0.12} />
    </AbsoluteFill>
  );
};

/* 2b. Who it is for, and how we start */
const S: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (x: number) => f(x - T.s);
  const st = slam(fr, at(V.startup));
  const co = slam(fr, at(V.corporate) + 4);
  const dim = ip(fr, at(V.study) - 2, at(V.study) + 6);
  const under = ip(fr, at(V.comp) + 8, at(V.comp) + 18) ** 0.5;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, ...TX, fontWeight: 900, fontSize: 150, letterSpacing: -6, color: WHITE, opacity: (st > 0.01 ? 1 : 0) * (1 - dim * 0.62), transform: `scale(${sc(st, 1.5)})` }}>Startup</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 462, ...TX, fontWeight: 900, fontSize: 150, letterSpacing: -6, color: WHITE, opacity: (co > 0.01 ? 1 : 0) * (1 - dim * 0.62), transform: `scale(${sc(co, 1.5)})` }}>Corporate</div>
      <Line top={730} size={68} color={WHITE} words={[["We", at(V.study)], ["study", at(V.study) + 5], ["your", at(V.study) + 10], ["business", at(V.study) + 14]]} />
      <Line top={826} size={68} color={WHITE} words={[["and", at(V.comp)], ["your", at(V.comp) + 4], ["competitors.", at(V.comp) + 8, RED]]} />
      <Sfx name="whoosh" at={0} volume={0.1} />
      <Sfx name="pop" at={at(V.startup)} volume={0.12} />
      <Sfx name="pop" at={at(V.corporate) + 4} volume={0.12} />
      <Sfx name="tick" at={at(V.comp) + 8} volume={0.12} />
    </AbsoluteFill>
  );
};

/* 3. What we create: one white shape that becomes each format */
const FORMATS: { word: string; t: number; w: number; h: number }[] = [
  { word: "Reels", t: V.reels, w: 430, h: 764 },
  { word: "Carousels", t: V.car, w: 540, h: 675 },
  { word: "Stories", t: V.sto, w: 430, h: 764 },
  { word: "Posts", t: V.posts, w: 600, h: 600 },
];
const C: React.FC<{ rich?: boolean }> = ({ rich }) => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.c);
  const idx = FORMATS.reduce((a, ft, k) => (fr >= at(ft.t) ? k : a), -1);
  let w = 430;
  let h = 764;
  FORMATS.forEach((ft, k) => {
    if (k === 0) return;
    const p = rise(fr, at(ft.t), 15);
    w += (ft.w - FORMATS[k - 1].w) * p;
    h += (ft.h - FORMATS[k - 1].h) * p;
  });
  const shapeIn = rise(fr, at(V.reels) - 3, 14);
  const carP = rise(fr, at(V.car), 15) * (1 - ip(fr, at(V.sto) - 2, at(V.sto) + 4));
  const stoP = ip(fr, at(V.sto), at(V.sto) + 5) * (1 - ip(fr, at(V.posts) - 2, at(V.posts) + 3));
  const cy = rich ? 985 : 800;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: WHITE }} />
      <Line top={290} size={62} color={BLACK} words={[["Then", at(V.we)], ["we", at(V.we) + 4], ["create", at(V.we) + 8], ["your", at(V.we) + 14]]} />
      {/* carousel: slides peeking from behind */}
      {[2, 1].map((k) => (
        <div key={k} style={{ position: "absolute", left: 540 - w / 2 + carP * k * 74, top: cy - h / 2 + carP * k * 26, width: w, height: h - carP * k * 52, borderRadius: 44, background: `rgba(10,10,11,${0.22 / k})`, border: "3px solid rgba(10,10,11,.45)", opacity: carP }} />
      ))}
      <div style={{ position: "absolute", left: 540 - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: 44, background: BLACK, transform: `scale(${sc(shapeIn, 0)})`, overflow: "hidden", boxShadow: rich ? "0 40px 90px rgba(10,10,11,.35)" : undefined }}>
        {rich && SAMPLES.map((n, k) => (
          <Img key={n} src={staticFile(`images/smm/${n}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: k === 0 ? 1 : ip(fr, at(FORMATS[k].t), at(FORMATS[k].t) + 5), transform: `scale(${1.12 - Math.min(1, Math.max(0, (fr - at(FORMATS[k].t)) / 30)) * 0.1})` }} />
        ))}
        {rich && <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 120, background: "linear-gradient(180deg, rgba(0,0,0,.45), transparent)" }} />}
        {/* story progress bars */}
        <div style={{ position: "absolute", left: 26, right: 26, top: 28, display: "flex", gap: 10, opacity: stoP }}>
          {[0, 1, 2, 3].map((k) => (
            <div key={k} style={{ flex: 1, height: 8, borderRadius: 4, background: "rgba(250,250,247,.25)", overflow: "hidden" }}>
              <div style={{ width: `${ip(fr, at(V.sto) + k * 5, at(V.sto) + k * 5 + 6) * 100}%`, height: "100%", background: WHITE }} />
            </div>
          ))}
        </div>
      </div>
      {FORMATS.map((ft, k) => {
        if (k !== idx) return null;
        const p = slam(fr, at(ft.t));
        return (
          <div key={ft.word} style={{ position: "absolute", left: 0, right: 0, top: rich ? 378 : cy - 100, ...TX, fontWeight: 900, fontSize: rich ? (ft.word.length > 7 ? 150 : 170) : ft.word.length > 7 ? 168 : 200, letterSpacing: -6, color: rich ? BLACK : "#fff", mixBlendMode: rich ? "normal" : "difference", transform: `scale(${sc(p, 1.5)})`, opacity: p > 0.01 ? 1 : 0 }}>{ft.word}</div>
        );
      })}
      <Sfx name="whoosh" at={0} volume={0.1} />
      {FORMATS.map((ft) => <Sfx key={ft.word} name="pop" at={at(ft.t)} volume={0.13} />)}
    </AbsoluteFill>
  );
};

/* 4. How: done for you */
const D: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.d);
  const rows: [string, number, string][] = [["Designed.", V.designed, BLACK], ["Written.", V.written, BLACK], ["Managed.", V.managed, BLACK]];
  const fy = rise(fr, at(V.forYou), 14);
  return (
    <AbsoluteFill>
      {rows.map(([w, t, c], k) => {
        const p = slam(fr, at(t));
        return <div key={w} style={{ position: "absolute", left: 0, right: 0, top: 400 + k * 190, ...TX, fontWeight: 900, fontSize: 164, letterSpacing: -6, color: c, opacity: p > 0.01 ? 1 : 0, transform: `scale(${sc(p, 1.5)})` }}>{w}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center", opacity: Math.min(1, fy * 1.5), transform: `translateY(${(1 - fy) * 40}px)` }}>
        <div style={{ ...TX, fontSize: 84, color: WHITE, background: RED, borderRadius: 26, padding: "18px 46px 24px" }}>for you</div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.1} />
      {rows.map(([w, t]) => <Sfx key={w} name="tick" at={at(t)} volume={0.14} />)}
      <Sfx name="pop" at={at(V.forYou)} volume={0.12} />
    </AbsoluteFill>
  );
};

/* 4b. Free offers */
const Free: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: RED }}>{children}</span>;
const O: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (x: number) => f(x - T.o);
  const row = (t: number) => {
    const p = rise(fr, at(t), 15);
    return { opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 50}px)` } as React.CSSProperties;
  };
  const lab: React.CSSProperties = { ...TX, textAlign: "left", fontSize: 44, letterSpacing: 2, textTransform: "uppercase", color: BLACK, background: WHITE, borderRadius: 16, padding: "10px 24px 12px", display: "inline-block" };
  const big: React.CSSProperties = { ...TX, textAlign: "left", fontSize: 74, color: WHITE, marginTop: 20 };
  const fade = 1 - ip(fr, at(V.o3) - 3, at(V.o3) + 5) * 0.65;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 80, right: 60, top: 290, opacity: fade }}>
        <div style={row(V.o1)}><div style={lab}>Startups</div></div>
        <div style={{ ...big, ...row(V.logo) }}><Free>FREE</Free> logo design</div>
        <div style={{ ...big, ...row(V.gbp) }}><Free>FREE</Free> Google Business setup</div>
        <div style={{ ...TX, textAlign: "left", fontSize: 50, color: "rgba(250,250,247,.7)", marginTop: 18, ...row(V.worth) }}>worth AED 400</div>
      </div>
      <div style={{ position: "absolute", left: 80, right: 60, top: 850 }}>
        <div style={row(V.o3)}><div style={{ ...lab, background: RED, color: WHITE }}>Growing business · Pro</div></div>
        <div style={{ ...big, ...row(V.pro) }}>Google Business <Free>managed FREE</Free></div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.1} />
      <Sfx name="tick" at={at(V.logo)} volume={0.13} />
      <Sfx name="tick" at={at(V.gbp)} volume={0.13} />
      <Sfx name="pop" at={at(V.o3)} volume={0.12} />
      <Sfx name="tick" at={at(V.pro)} volume={0.13} />
    </AbsoluteFill>
  );
};

/* 5. Price */
const E: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (s: number) => f(s - T.e);
  const price = slam(fr, at(V.aed));
  const under = ip(fr, at(V.aed) + 6, at(V.aed) + 18) ** 0.5;
  const mo = rise(fr, at(V.month), 15);
  return (
    <AbsoluteFill>
      <Line top={430} size={78} color={BLACK} words={[["Social", at(V.price) + 2], ["media", at(V.price) + 6], ["packages", at(V.price) + 10]]} />
      <Line top={550} size={78} color={BLACK} words={[["from", at(V.aed) - 12]]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 670, ...TX, fontWeight: 900, fontSize: 236, letterSpacing: -9, color: BLACK, whiteSpace: "nowrap", opacity: price > 0.01 ? 1 : 0, transform: `scale(${sc(price, 1.8)})` }}>AED 999</div>
      <div style={{ position: "absolute", left: 96, right: 96, top: 930, height: 22, borderRadius: 11, background: RED, transformOrigin: "left center", transform: `scaleX(${under})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 990, ...TX, fontSize: 78, color: BLACK, opacity: Math.min(1, mo * 1.5), transform: `translateY(${(1 - mo) * 40}px)` }}>a month</div>
      <Sfx name="whoosh" at={0} volume={0.1} />
      <Sfx name="impact" at={at(V.aed)} volume={0.2} />
      <Sfx name="tick" at={at(V.month)} volume={0.12} />
    </AbsoluteFill>
  );
};

/* 6. CTA */
const G: React.FC<{ rich?: boolean }> = ({ rich }) => {
  const fr = useCurrentFrame();
  const logo = rise(fr, 3, 14);
  const bub = slam(fr, 8);
  const txt = rise(fr, 14, 15);
  const pulse = 1 + Math.sin(fr / 4.6) * 0.045;
  const bob = Math.abs(Math.sin(fr / 6.5)) * 30;
  return (
    <AbsoluteFill>
      {rich && (
        <AbsoluteFill>
          <OffthreadVideo src={staticFile("video/happy-social.mp4")} startFrom={66} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.04 + fr * 0.0004})` }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.66) 60%, rgba(0,0,0,.5) 100%)" }} />
        </AbsoluteFill>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 276, display: "flex", justifyContent: "center", opacity: Math.min(1, logo * 1.5), transform: `scale(${0.7 + logo * 0.3})` }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 108 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 250, height: 250, transform: `scale(${sc(bub, 0) * pulse})` }}>
          {[0, 1].map((k) => {
            const ring = ((fr + k * 18) % 36) / 36;
            return <div key={k} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `5px solid ${GREEN}`, transform: `scale(${1 + ring * 0.7})`, opacity: 1 - ring }} />;
          })}
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: GREEN }} />
          <svg viewBox="0 0 100 100" width={250} height={250} style={{ position: "absolute", inset: 0 }}>
            <path d="M50 22c-15.500 0-28 12-28 26.800 0 5.200 1.600 10 4.300 14.100L22 78l15.800-4.100c3.700 1.800 7.800 2.800 12.200 2.800 15.500 0 28-12 28-26.800S65.500 22 50 22z" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
            <path d="M40.500 37.500c-1.500 0-3.500 2-3.500 5 0 9 11.500 20.500 20.500 20.500 3 0 5-2 5-3.500l-5.500-3.500-2.500 2.500c-3-1-8.500-6.500-9.500-9.500l2.500-2.500z" fill="#fff" />
          </svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 706, ...TX, fontSize: 84, color: WHITE, opacity: Math.min(1, txt * 1.5), transform: `translateY(${(1 - txt) * 50}px)` }}>
        Tap <span style={{ color: GREEN }}>WhatsApp</span>
        <br />
        for a <span style={{ color: RED }}>FREE</span> quote
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 916, display: "flex", justifyContent: "center", opacity: Math.min(1, rise(fr, 22, 15) * 1.5), transform: `translateY(${(1 - rise(fr, 22, 15)) * 30}px)` }}>
        <div style={{ ...TX, fontSize: 60, letterSpacing: 0, color: BLACK, background: WHITE, borderRadius: 50, padding: "14px 44px 18px" }}>a1rank.com</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1046 + bob, display: "flex", justifyContent: "center", opacity: txt }}>
        <svg width={112} height={150} viewBox="0 0 60 80" fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M30 6v64M8 48l22 24 22-24" /></svg>
      </div>
      <Sfx name="whoosh" at={0} volume={0.1} />
      <Sfx name="notify" at={8} volume={0.14} />
    </AbsoluteFill>
  );
};

export const Smm999Reel: React.FC<{ hookVideo?: boolean }> = ({ hookVideo }) => {
  const total = smm999Duration;
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Scene from={T.a} to={T.b + 0.3} bg={BLACK}><A video={hookVideo} /></Scene>
      <Scene from={T.b} to={T.s + 0.3} bg={WHITE}><B /></Scene>
      <Scene from={T.s} to={T.c + 0.3} bg={BLACK}><S /></Scene>
      <Scene from={T.c} to={T.d + 0.3} bg={WHITE}><C rich={hookVideo} /></Scene>
      <Scene from={T.d} to={T.o + 0.3} bg={WHITE}><D /></Scene>
      <Scene from={T.o} to={T.e + 0.3} bg={BLACK}><O /></Scene>
      <Scene from={T.e} to={T.g + 0.3} bg={WHITE}><E /></Scene>
      <Scene from={T.g} to={T.end} bg={BLACK}><G rich={hookVideo} /></Scene>
      <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "overlay", pointerEvents: "none" }}>
        <svg width="100%" height="100%">
          <filter id="g2"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={3} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="100%" height="100%" filter="url(#g2)" />
        </svg>
      </AbsoluteFill>
      <Audio src={staticFile("vo/smm999.mp3")} volume={1.2} />
      <Audio src={staticFile("music/smm999-chill-tech.mp3")} volume={(fr) => interpolate(fr, [0, 10, total - 24, total], [0, 0.06, 0.06, 0], clamp)} />
    </AbsoluteFill>
  );
};
