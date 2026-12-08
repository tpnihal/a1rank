import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { display, mont } from "./fonts";

/* PageSpeed AD reel v5 (Dec 7 2026): pure white, one centred iPhone showing the person's live PageSpeed recording
   (a1rank.com, report 6 Dec 2026: mobile 99, desktop 100, FCP 0.3 s), red kinetic text, result first,
   CTA = DM or WhatsApp button on profile. No price, no phone number, no "guaranteed". */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const up = (fr: number, at: number, damping = 14) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 190 } });

const T = { s1: 0, s2: 3.15, s3: 5.3, s4: 9.1, s5: 11.5, s6: 16.3, s7: 20.7, end: 26.6 };
const VO: [number, number][] = [[1, 0.1], [2, 3.25], [3, 5.4], [4, 9.2], [5, 11.6], [6, 16.4], [7, 20.8]];
const BEAT = 0.6, PHASE = 0.43;
const OffCtx = React.createContext(0);
const useBeat = () => { const fr = useCurrentFrame(); const off = React.useContext(OffCtx); const t = (fr + off) / FPS; const ph = ((t - PHASE) % BEAT + BEAT) % BEAT; return Math.exp(-ph * 9); };
export const pageSpeedV5Duration = f(T.end);
const RED = "#EE3A46";
const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.4 }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.3} /></Sequence>
);
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => (
  <Sequence from={f(from)} durationInFrames={f(to) - f(from)}><OffCtx.Provider value={f(from)}>{children}<Wipe /></OffCtx.Provider></Sequence>
);

const Wipe: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr > 7) return null;
  const x = interpolate(fr, [0, 7], [-110, 110], clamp);
  return <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}><div style={{ position: "absolute", top: -100, bottom: -100, width: "55%", left: `${x}%`, background: RED, transform: "skewX(-14deg)" }} /></AbsoluteFill>;
};

const White: React.FC<{ children?: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#FFFFFF" }}>{children}</AbsoluteFill>;

/* flat modern iPhone, centred; screen 540x1120 */
const IPhone: React.FC<{ children: React.ReactNode; top?: number; pop?: boolean }> = ({ children, top = 500, pop }) => {
  const fr = useCurrentFrame();
  const bt = useBeat();
  const p = pop ? spring({ frame: fr, fps: FPS, config: { damping: 15, stiffness: 220 } }) : 1;
  return (
    <div style={{ position: "absolute", left: 250, top, width: 580, height: 1180, transform: `translateY(${(1 - p) * 120}px) scale(${(0.94 + p * 0.06) * (1 + bt * 0.01)})`, opacity: Math.min(1, 0.4 + p) }}>
      <div style={{ position: "absolute", left: -5, top: 190, width: 6, height: 70, borderRadius: 3, background: "#2a2a2e" }} />
      <div style={{ position: "absolute", left: -5, top: 290, width: 6, height: 110, borderRadius: 3, background: "#2a2a2e" }} />
      <div style={{ position: "absolute", right: -5, top: 260, width: 6, height: 150, borderRadius: 3, background: "#2a2a2e" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 98, background: "#111114", boxShadow: "0 40px 90px rgba(17,17,20,.22), 0 0 0 3px #2c2c30 inset" }} />
      <div style={{ position: "absolute", left: 20, top: 20, width: 540, height: 1140, borderRadius: 80, overflow: "hidden", background: "#fff" }}>
        {children}
        <div style={{ position: "absolute", left: 175, top: 20, width: 190, height: 52, borderRadius: 30, background: "#000" }} />
      </div>
    </div>
  );
};

/* headline block above the phone: small line, big red word, draw underline */
const Top: React.FC<{ small: string; big: string; at?: number; size?: number; top?: number }> = ({ small, big, at = 6, size = 150, top = 120 }) => {
  const bt = useBeat();
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, textAlign: "center", filter: `drop-shadow(0 10px 26px rgba(238,58,70,${0.14 + bt * 0.14}))` }}>
      <div style={{ display: "flex", justifyContent: "center" }}><Line text={small} at={0} size={54} color="#16161A" weight={800} /></div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}><Chars text={big} at={at} size={size} fill={RED} /></div>
      <Draw at={at + 14} width={Math.min(740, big.length * 60 + 140)} />
    </div>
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


const S1: React.FC = () => (
  <White>
    <Top small="Our website on Google PageSpeed" big="99/100" at={4} size={190} top={110} />
    <IPhone pop><Rec segs={[{ src: 21.9, len: 3.15 }]} zoom={[1.35, 1.6]} origin="35% 68%" /></IPhone>
  </White>
);

const S2: React.FC = () => {
  const fr = useCurrentFrame();
  const p = spring({ frame: fr - 6, fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <White>
      <Top small="That's our own website" big="Tested live" at={5} size={150} />
      <IPhone><Rec segs={[{ src: 17.4, len: 2.15 }]} zoom={[1.15, 1.3]} origin="50% 30%" /></IPhone>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 2), transform: `scale(${0.8 + p * 0.2})` }}>
        <div style={{ background: "#16161A", color: "#fff", fontFamily: mont, fontWeight: 800, fontSize: 34, letterSpacing: 4, padding: "14px 30px", borderRadius: 40, display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 16, height: 16, borderRadius: "50%", background: RED }} />PAGESPEED INSIGHTS · LIVE</div>
      </div>
    </White>
  );
};

const S3: React.FC = () => {
  const fr = useCurrentFrame();
  const n = interpolate(fr, [f(1.6), f(2.5)], [3.0, 0.3], clamp);
  const second = fr >= f(1.6);
  return (
    <White>
      {second ? <Top small="It loads in" big={`${n.toFixed(1)} sec`} at={0} size={170} /> : <Top small="Desktop? A perfect" big="100" at={4} size={200} />}
      <IPhone><Rec segs={[{ src: 29.9, len: 1.6 }, { src: 32.5, len: 2.2, rate: 0.35 }]} zoom={[1.2, 1.5]} origin="50% 40%" /></IPhone>
    </White>
  );
};

const S4: React.FC = () => (
  <White>
    <Top small="Slow website?" big="We speed it up" at={5} size={128} />
    <IPhone><Rec segs={[{ src: 25.0, len: 2.4, rate: 0.9 }]} zoom={[1.2, 1.35]} origin="50% 70%" /></IPhone>
  </White>
);

const S5: React.FC = () => {
  const fr = useCurrentFrame();
  const chip = (t: string, at: number, y: number, x: number) => {
    const p = spring({ frame: fr - at, fps: FPS, config: { damping: 12, stiffness: 190 } });
    return <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 60}px) scale(${0.85 + p * 0.15})`, background: "#fff", color: RED, fontFamily: mont, fontWeight: 900, fontSize: 52, padding: "20px 40px", borderRadius: 70, boxShadow: "0 20px 55px rgba(17,17,20,.22)", border: `4px solid ${RED}`, whiteSpace: "nowrap" }}>{t}</div>;
  };
  return (
    <White>
      <Top small="Planning a new one?" big="Built right" at={5} size={150} />
      <IPhone><Rec segs={[{ src: 25.4, len: 4.8, rate: 0.9 }]} zoom={[1.15, 1.3]} origin="50% 70%" /></IPhone>
      {chip("Google friendly", f(1.4), 1180, 120)}
      {chip("SEO friendly", f(2.4), 1330, 300)}
      {chip("Lightning fast", f(3.4), 1480, 150)}
    </White>
  );
};

const S6: React.FC = () => {
  const fr = useCurrentFrame();
  const s = spring({ frame: fr - f(2.2), fps: FPS, config: { damping: 14, stiffness: 190 } });
  return (
    <White>
      <Top small="Every A1 Rank website is built for" big="90+" at={4} size={230} />
      <IPhone><Rec segs={[{ src: 26.0, len: 4.4, rate: 0.8 }]} zoom={[1.1, 1.25]} origin="50% 72%" /></IPhone>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center", opacity: Math.min(1, s * 1.8), transform: `scale(${0.85 + s * 0.15})` }}>
        <div style={{ background: RED, color: "#fff", fontFamily: mont, fontWeight: 800, fontSize: 54, padding: "20px 46px", borderRadius: 70, boxShadow: "0 22px 60px rgba(238,58,70,.4)" }}>&amp; we show you the score</div>
      </div>
    </White>
  );
};

const S7: React.FC = () => {
  const fr = useCurrentFrame();
  const c = spring({ frame: fr - 24, fps: FPS, config: { damping: 13, stiffness: 190 } });
  const l = spring({ frame: fr - f(3.6), fps: FPS, config: { damping: 13, stiffness: 190 } });
  return (
    <White>
      <div style={{ position: "absolute", left: 30, right: 30, top: 250, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Line text="Want yours" at={0} size={78} color="#16161A" weight={800} />
        <Chars text="this fast?" at={7} size={210} fill={RED} />
        <Draw at={22} width={640} />
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 880, textAlign: "center", opacity: Math.min(1, c * 1.6), transform: `translateY(${(1 - c) * 70}px)` }}>
        <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 64, color: "#16161A", letterSpacing: -1 }}>DM us, or tap the</div>
        <div style={{ margin: "22px auto 0", display: "inline-block", background: "#1FAF54", color: "#fff", fontFamily: mont, fontWeight: 900, fontSize: 70, padding: "22px 56px", borderRadius: 80, boxShadow: "0 24px 60px rgba(31,175,84,.35)" }}>WhatsApp button</div>
        <div style={{ fontFamily: mont, fontWeight: 700, fontSize: 48, color: "#6b7280", marginTop: 26 }}>on our profile</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1380, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, l * 1.6), transform: `scale(${0.85 + l * 0.15})` }}>
        <Img src={staticFile("logo-mark.svg")} style={{ width: 150 }} />
        <div style={{ marginTop: 14, fontFamily: mont, fontWeight: 900, fontSize: 70, letterSpacing: -2, color: "#16161A" }}>a1rank<span style={{ color: RED }}>.com</span></div>
        <div style={{ fontFamily: mont, fontWeight: 600, fontSize: 38, color: "#6b7280" }}>@a1rank.co</div>
      </div>
    </White>
  );
};

export const PageSpeedReelV5: React.FC = () => {
  const total = pageSpeedV5Duration;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Scene from={T.s1} to={T.s2}><S1 /></Scene>
      <Scene from={T.s2} to={T.s3}><S2 /></Scene>
      <Scene from={T.s3} to={T.s4}><S3 /></Scene>
      <Scene from={T.s4} to={T.s5}><S4 /></Scene>
      <Scene from={T.s5} to={T.s6}><S5 /></Scene>
      <Scene from={T.s6} to={T.s7}><S6 /></Scene>
      <Scene from={T.s7} to={T.end}><S7 /></Scene>
      <Sfx name="impact" at={0.45} volume={0.55} />
      <Sfx name="riser" at={T.s1 + 0.0} volume={0.25} />
      <Sfx name="whoosh" at={T.s2 - 0.05} />
      <Sfx name="pop" at={T.s2 + 0.2} />
      <Sfx name="whoosh" at={T.s3 - 0.05} />
      <Sfx name="impact" at={T.s3 + 0.6} volume={0.6} />
      <Sfx name="tick" at={T.s3 + 2.5} volume={0.5} />
      <Sfx name="swoosh" at={T.s4 - 0.05} />
      <Sfx name="impact" at={T.s4 + 0.9} volume={0.45} />
      <Sfx name="whoosh" at={T.s5 - 0.05} />
      {[1.4, 2.4, 3.4].map((t) => <Sfx key={t} name="pop" at={T.s5 + t} />)}
      <Sfx name="swoosh" at={T.s6 - 0.05} />
      <Sfx name="impact" at={T.s6 + 0.7} volume={0.55} />
      <Sfx name="pop" at={T.s6 + 2.2} />
      <Sfx name="whoosh" at={T.s7 - 0.05} />
      <Sfx name="pop" at={T.s7 + 0.8} />
      <Sfx name="logo" at={T.s7 + 3.6} volume={0.6} />
      {VO.map(([n, at]) => (<Sequence key={n} from={f(at)} layout="none"><Audio src={staticFile(`vo/ps5-l${n}.mp3`)} volume={1.2} /></Sequence>))}
      <Audio src={staticFile("music/pagespeed-dnb.mp3")} volume={(x) => interpolate(x, [0, 12, total - 30, total], [0, 0.07, 0.07, 0], clamp)} />
    </AbsoluteFill>
  );
};
