import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { display, mont } from "./fonts";

/* PageSpeed proof reel (Dec 5 2026): the person's own screen recording of PageSpeed Insights for a1rank.com
   (report 6 Dec 2026, mobile 99, desktop 100, FCP 0.3 s) shown in a phone, cut on the score reveals,
   Kokoro voice-over in front, calm music and soft SFX. No price, no phone number, no "guaranteed". */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const up = (fr: number, at: number, damping = 14) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 190 } });

const T = { hook: 0, mob: 3.4, desk: 5.3, speed: 7.6, seo: 9.7, slow: 12.8, fresh: 15.5, day1: 18.0, ninety: 20.4, cta: 23.1, end: 27.4 };
const VO: [number, number][] = [[1, 0.1], [2, 3.5], [3, 5.4], [4, 7.7], [5, 9.8], [6, 12.9], [7, 15.6], [8, 20.5], [9, 23.2]];
const BEAT = 0.6, PHASE = 0.43; // music grid (measured)
const OffCtx = React.createContext(0);
const useBeat = () => { const fr = useCurrentFrame(); const off = React.useContext(OffCtx); const t = (fr + off) / FPS; const ph = ((t - PHASE) % BEAT + BEAT) % BEAT; return Math.exp(-ph * 9); };
export const pageSpeedV4Duration = f(T.end);

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.4 }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.3} /></Sequence>
);
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => (
  <Sequence from={f(from)} durationInFrames={f(to) - f(from)}><OffCtx.Provider value={f(from)}>{children}<Wipe /></OffCtx.Provider></Sequence>
);

const Wipe: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr > 8) return null;
  const x = interpolate(fr, [0, 8], [-110, 110], clamp);
  return <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}><div style={{ position: "absolute", top: -100, bottom: -100, width: "70%", left: `${x}%`, background: brand.gradient, transform: "skewX(-14deg)", opacity: 0.95 }} /></AbsoluteFill>;
};

const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const fr = useCurrentFrame();
  const off = React.useContext(OffCtx);
  const t = (fr + off) / FPS;
  const b = useBeat();
  const blob = (cx: number, cy: number, r: number, c: string, sp: number, ph: number) => (
    <div style={{ position: "absolute", left: cx + Math.sin(t * sp + ph) * 90 - r, top: cy + Math.cos(t * sp * 0.8 + ph) * 110 - r, width: r * 2, height: r * 2, borderRadius: "50%", background: c, filter: "blur(90px)" }} />
  );
  return (
    <AbsoluteFill style={{ background: "#FFF7F8", overflow: "hidden" }}>
      {blob(180, 380, 360, "rgba(240,70,81,.34)", 0.9, 0)}
      {blob(920, 1350, 420, `rgba(236,37,99,${0.26 + b * 0.12})`, 0.7, 2)}
      {blob(880, 520, 280, "rgba(255,170,120,.30)", 1.1, 4)}
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(22,22,26,.09) 2px, transparent 2.5px)", backgroundSize: "54px 54px", opacity: 0.55 }} />
      {children}
    </AbsoluteFill>
  );
};

/* clip segments: [source start s, length s on screen, playback rate] */
type Seg = { src: number; len: number; rate?: number };
const Rec: React.FC<{ segs: Seg[]; zoom?: [number, number]; origin?: string }> = ({ segs, zoom = [1, 1], origin = "50% 50%" }) => {
  const fr = useCurrentFrame();
  const total = segs.reduce((a, s) => a + s.len, 0);
  const z = interpolate(fr, [0, f(total)], zoom, clamp);
  let at = 0;
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: origin, transform: `scale(${z})` }}>
      {segs.map((s, k) => {
        const from = at;
        at += s.len;
        return (
          <Sequence key={k} from={f(from)} durationInFrames={f(s.len)} layout="none">
            <OffthreadVideo src={staticFile("video/pagespeed-live.mp4")} startFrom={f(s.src)} playbackRate={s.rate ?? 1} muted style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          </Sequence>
        );
      })}
    </div>
  );
};

/* phone around the screen recording; 480x800 source -> 780x1300 screen */
const Phone: React.FC<{ children: React.ReactNode; top?: number; enter?: boolean }> = ({ children, top = 470, enter }) => {
  const fr = useCurrentFrame();
  const p = enter ? up(fr, 0, 16) : 1;
  const bt = useBeat();
  return (
    <div style={{ position: "absolute", left: 130, top, width: 820, height: 1340, borderRadius: 78, background: "#0B0B0D", padding: 20, boxShadow: "0 50px 120px rgba(22,22,26,.35)", transform: `translateY(${(1 - p) * 500}px) rotate(${(1 - p) * 6}deg) scale(${1 + bt * 0.014})` }}>
      <div style={{ position: "relative", width: 780, height: 1300, borderRadius: 60, overflow: "hidden", background: "#fff" }}>{children}</div>
    </div>
  );
};

/* ---------- kinetic type kit (flat, no 3D) ---------- */
const GRAD = "linear-gradient(180deg, #FF7A62 0%, #EC2563 100%)";
const gradFill = (fill: string): React.CSSProperties => fill.includes("gradient") ? { backgroundImage: fill, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", color: "transparent" } : { color: fill };

/* per-character spring rise, blur-to-sharp, slight rotate, overshoot */
const Chars: React.FC<{ text: string; at: number; size: number; font?: string; weight?: number; fill?: string; stagger?: number; upper?: boolean }> = ({ text, at, size, font = display, weight = 400, fill = GRAD, stagger = 1.6, upper = true }) => {
  const fr = useCurrentFrame();
  let idx = 0;
  return (
    <div style={{ fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1.04, textTransform: upper ? "uppercase" : "none", letterSpacing: font === display ? 1 : -2 }}>
      {text.split(" ").map((w, wi) => (
        <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap", marginRight: size * 0.22 }}>
          {w.split("").map((ch, ci) => {
            const i = idx++;
            const p = spring({ frame: fr - at - i * stagger, fps: FPS, config: { damping: 9, stiffness: 210, mass: 0.7 } });
            const k = Math.min(1, Math.max(0, p));
            return <span key={ci} style={{ display: "inline-block", opacity: Math.min(1, k * 3), transform: `translateY(${(1 - p) * size * 1.1}px) rotate(${(1 - p) * -12}deg) scale(${0.7 + p * 0.3})`, filter: `blur(${(1 - k) * 14}px)`, ...gradFill(fill) }}>{ch}</span>;
          })}
        </span>
      ))}
    </div>
  );
};

/* word-by-word mask reveal (text slides up out of a clip) */
const Line: React.FC<{ text: string; at: number; size: number; weight?: number; color?: string; stagger?: number; shadow?: string; font?: string }> = ({ text, at, size, weight = 700, color = brand.ink, stagger = 3, shadow, font = mont }) => {
  const fr = useCurrentFrame();
  return (
    <div style={{ fontFamily: font, fontWeight: weight, fontSize: size, letterSpacing: -0.5, lineHeight: 1.18 }}>
      {text.split(" ").map((w, i) => {
        const p = spring({ frame: fr - at - i * stagger, fps: FPS, config: { damping: 15, stiffness: 170 } });
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", marginRight: size * 0.26, paddingBottom: size * 0.12 }}>
            <span style={{ display: "inline-block", color, textShadow: shadow, transform: `translateY(${(1 - p) * 120}%)`, opacity: Math.min(1, p * 2.4) }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

/* underline that draws itself, then a light sweep runs over it */
const Draw: React.FC<{ at: number; width: number; dark?: boolean }> = ({ at, width, dark }) => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [at, at + 14], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const sw = interpolate(fr, [at + 16, at + 30], [-20, 120], clamp);
  return (
    <div style={{ margin: "10px auto 0", width, height: 12, borderRadius: 8, background: dark ? "rgba(255,255,255,.2)" : "rgba(22,22,26,.08)", overflow: "hidden", transform: `scaleX(${p})` }}>
      <div style={{ width: "100%", height: "100%", background: brand.gradient }} />
      <div style={{ position: "relative", top: -12, left: `${sw}%`, width: "22%", height: 12, background: "rgba(255,255,255,.75)", filter: "blur(4px)" }} />
    </div>
  );
};

/* top headline: small mask-revealed line + big kinetic word */
const Head: React.FC<{ small: string; big: string; bigAt?: number; color?: string; dark?: boolean; top?: number }> = ({ small, big, bigAt = 6, dark, top = 160 }) => {
  const bt = useBeat();
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, textAlign: "center", filter: `drop-shadow(0 10px 28px ${dark ? "rgba(0,0,0,.55)" : `rgba(240,70,81,${0.18 + bt * 0.2})`})` }}>
      <div style={{ display: "flex", justifyContent: "center" }}><Line text={small} at={0} size={52} color={dark ? "#fff" : brand.ink} /></div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}><Chars text={big} at={bigAt} size={big.length > 14 ? 104 : 128} fill={dark ? "linear-gradient(180deg, #FFFFFF 0%, #FFD0D5 100%)" : GRAD} /></div>
      <Draw at={bigAt + 14} width={Math.min(760, big.length * 52 + 120)} dark={dark} />
    </div>
  );
};

/* flat score card: count-up digits, ring burst on landing */
const Score: React.FC<{ label: string; value: string; at?: number; x: number; y: number; tilt?: number }> = ({ label, value, at = 4, x, y }) => {
  const fr = useCurrentFrame();
  const p = spring({ frame: fr - at, fps: FPS, config: { damping: 11, stiffness: 190 } });
  const n = Math.round(interpolate(fr, [at, at + 14], [0, Number(value)], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) }));
  const ring = interpolate(fr, [at + 6, at + 22], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, p * 3), transform: `scale(${0.5 + p * 0.5})`, transformOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", inset: -10, borderRadius: 46, border: "4px solid #EC2563", opacity: 1 - ring, transform: `scale(${1 + ring * 0.5})` }} />
      <div style={{ background: brand.ink, borderRadius: 38, padding: "16px 46px 20px", textAlign: "center", boxShadow: "0 18px 50px rgba(11,11,13,.35)" }}>
        <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 30, letterSpacing: 7, color: brand.coral }}>{label}</div>
        <div style={{ fontFamily: display, fontSize: 170, lineHeight: 1, color: "#fff" }}>{n}</div>
      </div>
    </div>
  );
};

const Chip: React.FC<{ text: string; at: number; dark?: boolean }> = ({ text, at, dark }) => {
  const fr = useCurrentFrame();
  const p = up(fr, at, 12);
  return (
    <div style={{ opacity: Math.min(1, p * 1.8), transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + p * 0.15})`, background: dark ? "#fff" : brand.ink, color: dark ? brand.ink : "#fff", fontFamily: mont, fontWeight: 800, fontSize: 44, padding: "18px 34px", borderRadius: 60, whiteSpace: "nowrap", boxShadow: "0 16px 40px rgba(0,0,0,.25)" }}>{text}</div>
  );
};

/* 1. Hook: live test, fast-forward to the score reveal */
const Hook: React.FC = () => {
  const fr = useCurrentFrame();
  const dot = 0.5 + 0.5 * Math.sin(fr / 3);
  return (
    <Paper>
      <Phone>
        <Rec segs={[{ src: 13.0, len: 1.4, rate: 4 }, { src: 19.4, len: 2.0 }]} zoom={[1, 1.35]} origin="50% 70%" />
      </Phone>
      <Head small="We put our website on" big="Google's test" bigAt={f(0.55)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 418, display: "flex", justifyContent: "center", opacity: Math.min(1, up(fr, f(1.4)) * 2) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, background: brand.ink, color: "#fff", fontFamily: mont, fontWeight: 800, fontSize: 34, letterSpacing: 4, padding: "12px 28px", borderRadius: 40 }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#ff3b3b", opacity: 0.4 + dot * 0.6 }} /> LIVE · PAGESPEED INSIGHTS
        </div>
      </div>
    </Paper>
  );
};

/* 2. Mobile 99 */
const Mobile: React.FC = () => (
  <Paper>
    <Phone><Rec segs={[{ src: 21.4, len: 1.9 }]} zoom={[1.5, 1.75]} origin="35% 68%" /></Phone>
    <Head small="On a phone" big="Mobile" bigAt={2} />
    <Score label="SCORE" value="99" at={5} x={640} y={1330} />
  </Paper>
);

/* 3. Desktop 100 */
const Desktop: React.FC = () => (
  <Paper>
    <Phone><Rec segs={[{ src: 23.2, len: 1.0 }, { src: 29.9, len: 1.3 }]} zoom={[1.15, 1.6]} origin="55% 32%" /></Phone>
    <Head small="On a laptop" big="Desktop" bigAt={2} />
    <Score label="SCORE" value="100" at={f(0.6)} x={70} y={1330} tilt={5} />
  </Paper>
);

/* 4. Speed: 0.3 s first paint */
const Speed: React.FC = () => {
  const fr = useCurrentFrame();
  const n = interpolate(fr, [f(0.3), f(1.1)], [3.0, 0.3], clamp);
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      <div style={{ position: "absolute", left: 60, top: 560, width: 960, height: 700, borderRadius: 40, overflow: "hidden", background: "#fff", boxShadow: "0 40px 100px rgba(0,0,0,.6)" }}>
        <div style={{ position: "absolute", left: 0, top: -930, width: 960, height: 1600, transformOrigin: "85% 85%", transform: `scale(${interpolate(fr, [0, f(2.1)], [1, 1.08], clamp)})` }}>
          <Rec segs={[{ src: 32.5, len: 2.1, rate: 0.35 }]} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Line text="On desktop, it shows up in" at={0} size={50} color="#fff" /></div>
        <div style={{ fontFamily: display, fontSize: 250, lineHeight: 1, backgroundImage: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", transform: `scale(${1 + (fr >= f(1.1) && fr < f(1.1) + 6 ? 0.07 : 0)})`, filter: "drop-shadow(0 0 40px rgba(236,37,99,.55))" }}>{n.toFixed(1)}s</div>
      </div>
    </AbsoluteFill>
  );
};

/* 5. SEO / Best Practices / Accessibility 100 */
const Seo: React.FC = () => (
  <Paper>
    <Phone><Rec segs={[{ src: 25.0, len: 3.1, rate: 0.9 }]} zoom={[1.25, 1.35]} origin="50% 72%" /></Phone>
    <Head small="Google-friendly, all green" big="100 · 100 · 100" bigAt={2} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1290, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <Chip text="SEO  100" at={f(0.3)} />
      <Chip text="Best Practices  100" at={f(1.3)} />
      <Chip text="Accessibility  100" at={f(2.1)} />
    </div>
  </Paper>
);

/* 6-7. Two audiences over existing Kling b-roll (no new credits) */
const Broll: React.FC<{ src: string; small: string; big: string; tail: string; tailAt: number }> = ({ src, small, big, tail, tailAt }) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile(`video/${src}`)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + fr * 0.0015})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.25) 38%, rgba(0,0,0,.1) 60%, rgba(0,0,0,.55) 100%)" }} />
      <Head small={small} big={big} bigAt={f(0.9)} dark />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1280, display: "flex", justifyContent: "center" }}><Chip text={tail} at={f(tailAt)} dark /></div>
    </AbsoluteFill>
  );
};

const DayOne: React.FC = () => {
  const fr = useCurrentFrame();
  const bt = useBeat();
  return (
    <AbsoluteFill style={{ background: brand.gradient, alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${0.1 + bt * 0.12}) 0%, rgba(255,255,255,0) 60%)` }} />
      <div style={{ textAlign: "center", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        {["Google friendly", "SEO friendly", "Lightning fast"].map((w, k) => (
          <div key={w} style={{ marginLeft: k === 1 ? 70 : k === 2 ? -50 : 0 }}><Chars text={w} at={2 + k * 9} size={140} fill="#fff" stagger={1.2} /></div>
        ))}
        <div style={{ marginTop: 26 }}><Line text="from day one" at={34} size={58} color="#fff" weight={800} /></div>
      </div>
    </AbsoluteFill>
  );
};

/* 8. Built for 90+, we show the score */
const Ninety: React.FC = () => {
  const fr = useCurrentFrame();
  const v = Math.round(interpolate(fr, [4, f(1.1)], [0, 90], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) }));
  const ring = v / 100;
  const s = up(fr, f(1.7), 14);
  return (
    <Paper>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Line text="Every A1 Rank website is" at={0} size={52} />
        <Chars text="built for" at={6} size={150} />
      </div>
      <svg width={620} height={620} viewBox="0 0 100 100" style={{ position: "absolute", left: 230, top: 470 }}>
        <circle cx={50} cy={50} r={44} fill="#E9F8EE" stroke="#D5EFDD" strokeWidth={6} />
        <circle cx={50} cy={50} r={44} fill="none" stroke="#0CCE6B" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${ring * 276.5} 276.5`} transform="rotate(-90 50 50)" />
        <text x={50} y={60} textAnchor="middle" fontFamily={display} fontSize={30} fill="#08883F">{v}+</text>
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1120, display: "flex", justifyContent: "center" }}><Line text="Google PageSpeed" at={f(0.9)} size={64} weight={800} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1230, display: "flex", justifyContent: "center", opacity: Math.min(1, s * 1.6), transform: `scale(${0.85 + s * 0.15})` }}>
        <div style={{ background: brand.gradient, color: "#fff", fontFamily: mont, fontWeight: 800, fontSize: 56, padding: "22px 46px", borderRadius: 70 }}>&amp; we show you the score</div>
      </div>
    </Paper>
  );
};

/* 9. CTA + logo */
const Cta: React.FC = () => {
  const fr = useCurrentFrame();
  const c = up(fr, 3, 15);
  const l = up(fr, f(1.9), 13);
  return (
    <AbsoluteFill style={{ background: brand.black, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}><Line text="Want your website" at={0} size={64} color="#fff" weight={800} /><Chars text="this fast?" at={8} size={150} /></div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 560, opacity: Math.min(1, c * 1.5), transform: `translateY(${(1 - c) * 80}px)`, background: "#fff", borderRadius: 44, padding: "44px 40px", textAlign: "center", fontFamily: mont }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Line text="DM us or tap the" at={14} size={60} weight={800} /></div>
        <div style={{ display: "flex", justifyContent: "center" }}><Chars text="WhatsApp link" at={22} size={92} font={mont} weight={900} fill="#1FAF54" upper={false} stagger={1.2} /></div>
      </div>
      <div style={{ position: "absolute", top: 1000, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, l * 1.6), transform: `scale(${0.8 + l * 0.2})` }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 220 }} />
        <div style={{ marginTop: 26, fontFamily: mont, fontWeight: 900, fontSize: 84, letterSpacing: -2, color: "#fff" }}>a1rank<span style={{ color: brand.coral }}>.com</span></div>
        <div style={{ marginTop: 8, fontFamily: mont, fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,.7)" }}>@a1rank.co</div>
      </div>
    </AbsoluteFill>
  );
};

export const PageSpeedReelV4: React.FC = () => {
  const total = pageSpeedV4Duration;
  return (
    <AbsoluteFill style={{ background: brand.paper }}>
      <Scene from={T.hook} to={T.mob}><Hook /></Scene>
      <Scene from={T.mob} to={T.desk}><Mobile /></Scene>
      <Scene from={T.desk} to={T.speed}><Desktop /></Scene>
      <Scene from={T.speed} to={T.seo}><Speed /></Scene>
      <Scene from={T.seo} to={T.slow}><Seo /></Scene>
      <Scene from={T.slow} to={T.fresh}><Broll src="hook-slam.mp4" small="Got a slow website?" big="We speed it up" tail="Lightning fast" tailAt={1.6} /></Scene>
      <Scene from={T.fresh} to={T.day1}><Broll src="happy-website.mp4" small="Planning a new one?" big="We build it right" tail="Google friendly" tailAt={1.4} /></Scene>
      <Scene from={T.day1} to={T.ninety}><DayOne /></Scene>
      <Scene from={T.ninety} to={T.cta}><Ninety /></Scene>
      <Scene from={T.cta} to={T.end}><Cta /></Scene>
      {/* sound: one soft cue per visual event */}
      <Sfx name="impact" at={0.55} volume={0.5} />
      <Sfx name="riser" at={1.5} volume={0.35} />
      <Sfx name="whoosh" at={T.mob - 0.05} />
      <Sfx name="impact" at={T.mob + 0.17} volume={0.55} />
      <Sfx name="whoosh" at={T.desk - 0.05} />
      <Sfx name="impact" at={T.desk + 0.6} volume={0.6} />
      <Sfx name="swoosh" at={T.speed - 0.05} />
      <Sfx name="tick" at={T.speed + 1.1} volume={0.5} />
      <Sfx name="whoosh" at={T.seo - 0.05} />
      {[0.3, 1.3, 2.1].map((t) => <Sfx key={t} name="pop" at={T.seo + t} />)}
      <Sfx name="swoosh" at={T.slow - 0.05} />
      <Sfx name="impact" at={T.slow + 0.9} volume={0.45} />
      <Sfx name="pop" at={T.slow + 1.6} />
      <Sfx name="swoosh" at={T.fresh - 0.05} />
      <Sfx name="pop" at={T.fresh + 1.4} />
      <Sfx name="whoosh" at={T.day1 - 0.05} />
      {[0.1, 0.43, 0.77].map((t) => <Sfx key={t} name="tick" at={T.day1 + t} volume={0.5} />)}
      <Sfx name="swoosh" at={T.ninety - 0.05} />
      <Sfx name="pop" at={T.ninety + 1.7} />
      <Sfx name="whoosh" at={T.cta - 0.05} />
      <Sfx name="logo" at={T.cta + 1.6} volume={0.6} />
      {VO.map(([n, at]) => (
        <Sequence key={n} from={f(at)} layout="none"><Audio src={staticFile(`vo/ps2-l${n}.mp3`)} volume={1.2} /></Sequence>
      ))}
      <Audio src={staticFile("music/pagespeed-dnb.mp3")} volume={(x) => interpolate(x, [0, 12, total - 30, total], [0, 0.07, 0.07, 0], clamp)} />
    </AbsoluteFill>
  );
};
