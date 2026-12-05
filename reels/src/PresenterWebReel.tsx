import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { mont } from "./fonts";

/* Presenter reel, website topic (person's reference, Dec 5 2026): AI presenter (Kling clips), calm voice-over,
   small italic caption with one big coral keyword, real client sites floating in 3D, no prices, no phone number. */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const up = (fr: number, at: number, damping = 16) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 180 } });

// scene starts (s); voice lines sit about 0.15 s after each
const T = { hook: 0, card: 2.9, walk: 4.3, logo: 6.7, sites: 7.75, sofa: 10.6, close: 14.9, end: 20.6 };
export const presenterWebDuration = f(T.end);

const Sfx: React.FC<{ name: string; at: number; volume: number }> = ({ name, at, volume }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.3} /></Sequence>
);

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => (
  <Sequence from={f(from)} durationInFrames={f(to) - f(from)}>{children}</Sequence>
);

const Clip: React.FC<{ src: string; startFrom?: number; rate?: number; scale?: number; origin?: string; blur?: number; drift?: number }> = ({ src, startFrom = 0, rate = 1, scale = 1, origin = "50% 40%", blur = 0, drift = 0.0006 }) => {
  const fr = useCurrentFrame();
  return (
    <OffthreadVideo src={staticFile(`video/${src}`)} startFrom={f(startFrom)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: origin, transform: `scale(${scale + fr * drift})`, filter: blur ? `blur(${blur}px)` : undefined }} />
  );
};

const Shade: React.FC<{ strength?: number }> = ({ strength = 0.72 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,.28) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,${strength}) 76%, rgba(0,0,0,${strength + 0.1}) 100%)` }} />
);

/* small italic line + big keyword, like the reference captions */
const Caption: React.FC<{ small?: string; big?: string; tail?: string; at?: number; bigAt?: number; top?: number; dark?: boolean }> = ({ small, big, tail, at = 4, bigAt, top = 1130, dark }) => {
  const fr = useCurrentFrame();
  const a = up(fr, at);
  const b = up(fr, bigAt ?? at + 8, 13);
  const color = dark ? "#16161A" : "#fff";
  const shadow = dark ? "none" : "0 4px 26px rgba(0,0,0,.75)";
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, textAlign: "center", fontFamily: mont }}>
      {small ? <div style={{ fontStyle: "italic", fontWeight: 600, fontSize: 50, color, textShadow: shadow, opacity: Math.min(1, a * 1.5), transform: `translateY(${(1 - a) * 24}px)` }}>{small}</div> : null}
      {big ? <div style={{ marginTop: 6, fontStyle: "italic", fontWeight: 900, fontSize: 112, lineHeight: 1.02, letterSpacing: -2, textTransform: "uppercase", color: brand.coral, textShadow: dark ? "none" : "0 6px 30px rgba(0,0,0,.6)", opacity: Math.min(1, b * 1.5), transform: `translateY(${(1 - b) * 40}px) scale(${0.9 + b * 0.1})` }}>{big}</div> : null}
      {tail ? <div style={{ marginTop: 10, fontStyle: "italic", fontWeight: 600, fontSize: 50, color, textShadow: shadow, opacity: Math.min(1, up(fr, (bigAt ?? at + 8) + 10) * 1.5) }}>{tail}</div> : null}
    </div>
  );
};

/* 1. Hook: night office + "website not found" card */
const Hook: React.FC = () => {
  const fr = useCurrentFrame();
  const p = up(fr, f(0.9), 12);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Clip src="pres-night.mp4" scale={1.08} origin="40% 35%" drift={0.0012} />
      <Shade />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: Math.min(1, p * 1.6), transform: `scale(${0.8 + p * 0.2}) rotate(-2deg)`, background: "rgba(255,255,255,.96)", borderRadius: 34, padding: "30px 46px 30px 32px", display: "flex", alignItems: "center", gap: 26, boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}>
          <div style={{ width: 84, height: 84, borderRadius: "50%", background: brand.gradient, color: "#fff", fontFamily: mont, fontWeight: 900, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>!</div>
          <div style={{ fontFamily: mont }}>
            <div style={{ fontWeight: 800, fontSize: 46, color: "#16161A", letterSpacing: -1 }}>Website not found</div>
            <div style={{ fontWeight: 500, fontSize: 30, color: "#7b8394", marginTop: 2 }}>yourbusiness.com</div>
          </div>
        </div>
      </div>
      <Caption small="You run a business…" big="No website?" tail="" at={8} bigAt={f(1.35)} top={1150} />
    </AbsoluteFill>
  );
};

/* 2. White card */
const Card: React.FC = () => {
  const fr = useCurrentFrame();
  const p = up(fr, 2, 12);
  return (
    <AbsoluteFill style={{ background: "#fff", alignItems: "center", justifyContent: "center" }}>
      <svg width={150} height={150} viewBox="0 0 50 50" style={{ transform: `rotate(${fr * 12}deg)`, marginBottom: 46 }}>
        {Array.from({ length: 10 }).map((_, k) => <rect key={k} x={23.5} y={4} width={3} height={11} rx={1.5} fill={brand.coral} opacity={0.15 + (k / 10) * 0.85} transform={`rotate(${k * 36} 25 25)`} />)}
      </svg>
      <div style={{ fontFamily: mont, fontStyle: "italic", textAlign: "center", opacity: Math.min(1, p * 1.5), transform: `scale(${0.85 + p * 0.15})` }}>
        <div style={{ fontWeight: 700, fontSize: 58, color: brand.coral }}>THAT&rsquo;S A</div>
        <div style={{ fontWeight: 900, fontSize: 140, letterSpacing: -3, lineHeight: 1, color: brand.pink }}>PROBLEM</div>
      </div>
    </AbsoluteFill>
  );
};

/* 3. Presenter walks in */
const Walk: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Clip src="pres-walk.mp4" scale={1.04} origin="50% 30%" />
    <Shade strength={0.6} />
    <Caption small="Your website is the" big="Face" tail="of your brand" at={5} bigAt={f(0.95)} />
  </AbsoluteFill>
);

/* 4a. Logo */
const Logo: React.FC = () => {
  const fr = useCurrentFrame();
  const p = up(fr, 1, 13);
  return (
    <AbsoluteFill style={{ background: "#fff", alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("logo-mark.svg")} style={{ width: 330, opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + p * 0.3})` }} />
      <div style={{ marginTop: 34, fontFamily: mont, fontWeight: 900, fontSize: 96, letterSpacing: -2, color: "#16161A", opacity: Math.min(1, up(fr, 7) * 1.5) }}>A1 <span style={{ color: brand.coral }}>Rank</span></div>
    </AbsoluteFill>
  );
};

/* 4b. Real client sites floating over the blurred office */
const SITES = ["alrawabidairy.jpg", "regalskygold.jpg", "rogersdenim.jpg"];
const Sites: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Clip src="pres-walk.mp4" startFrom={2.6} rate={0.8} scale={1.2} blur={26} />
      <AbsoluteFill style={{ background: "rgba(10,10,14,.35)" }} />
      <AbsoluteFill style={{ perspective: 1700 }}>
        {SITES.map((s, k) => {
          const p = up(fr, 2 + k * 9, 15);
          const y = 250 + k * 330 - fr * 1.5;
          return (
            <div key={s} style={{ position: "absolute", left: 110, top: y, width: 860, opacity: Math.min(1, p * 1.4), transform: `rotateY(${(k % 2 ? 1 : -1) * (16 - p * 6)}deg) rotateX(${8 - p * 4}deg) translateZ(${(1 - p) * -500}px) translateX(${(k % 2 ? 1 : -1) * 30}px)`, borderRadius: 22, overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,.6)", background: "#fff" }}>
              <div style={{ height: 40, background: "#eceef2", display: "flex", alignItems: "center", gap: 10, paddingLeft: 18 }}>
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />)}
              </div>
              <Img src={staticFile(`images/${s}`)} style={{ width: "100%", display: "block" }} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,.78) 80%, rgba(0,0,0,.86) 100%)" }} />
      <Caption big="Custom websites" tail="tailored to your industry" at={4} bigAt={5} top={1190} />
    </AbsoluteFill>
  );
};

/* 5. Sofa: services as plain word chips */
const CHIPS: [string, number][] = [["SEO", 1.0], ["Social Media", 1.75], ["Ads", 2.55]];
const Sofa: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Clip src="pres-sofa.mp4" scale={1.04} origin="50% 35%" />
      <Shade />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1130, textAlign: "center", fontFamily: mont, fontStyle: "italic", fontWeight: 600, fontSize: 50, color: "#fff", textShadow: "0 4px 26px rgba(0,0,0,.75)", opacity: Math.min(1, up(fr, 5) * 1.5) }}>Backed by</div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1220, display: "flex", justifyContent: "center", gap: 20 }}>
        {CHIPS.map(([label, t]) => {
          const p = up(fr, f(t), 12);
          return <div key={label} style={{ opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 50}px) scale(${0.85 + p * 0.15})`, background: brand.gradient, color: "#fff", fontFamily: mont, fontWeight: 800, fontStyle: "italic", fontSize: 54, letterSpacing: -1, padding: "20px 38px", borderRadius: 60, boxShadow: "0 18px 50px rgba(0,0,0,.5)", whiteSpace: "nowrap" }}>{label}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", fontFamily: mont, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: "#fff", textShadow: "0 4px 26px rgba(0,0,0,.75)", opacity: Math.min(1, up(fr, f(3.0)) * 1.5) }}>that bring customers in</div>
    </AbsoluteFill>
  );
};

/* 6. Closing + contact card */
const Close: React.FC = () => {
  const fr = useCurrentFrame();
  const cardAt = f(2.2);
  const c = up(fr, cardAt, 15);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Clip src="pres-close.mp4" rate={0.86} scale={1.03} origin="50% 30%" />
      <Shade strength={0.55} />
      <div style={{ opacity: 1 - c }}>
        <Caption small="Ready to take your" big="Business" tail="online?" at={4} bigAt={f(0.75)} top={1110} />
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1090, opacity: Math.min(1, c * 1.5), transform: `translateY(${(1 - c) * 80}px)`, background: "rgba(255,255,255,.97)", borderRadius: 40, overflow: "hidden", boxShadow: "0 30px 90px rgba(0,0,0,.5)", fontFamily: mont }}>
        <div style={{ background: brand.gradient, color: "#fff", fontWeight: 800, fontSize: 40, letterSpacing: 3, textAlign: "center", padding: "20px 0" }}>GET YOUR WEBSITE</div>
        <div style={{ padding: "34px 40px 38px", textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 52, letterSpacing: -1, color: "#16161A" }}>DM us or tap the</div>
          <div style={{ fontWeight: 900, fontSize: 62, letterSpacing: -1.5, color: "#1FAF54", marginTop: 2 }}>WhatsApp link</div>
          <div style={{ height: 2, background: "#eceef2", margin: "26px 60px" }} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
            <Img src={staticFile("logo-mark.svg")} style={{ width: 74 }} />
            <div style={{ fontWeight: 800, fontSize: 50, color: brand.coral, letterSpacing: -1 }}>a1rank.com</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const PresenterWebReel: React.FC = () => {
  const total = presenterWebDuration;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Scene from={T.hook} to={T.card}><Hook /></Scene>
      <Scene from={T.card} to={T.walk}><Card /></Scene>
      <Scene from={T.walk} to={T.logo}><Walk /></Scene>
      <Scene from={T.logo} to={T.sites}><Logo /></Scene>
      <Scene from={T.sites} to={T.sofa}><Sites /></Scene>
      <Scene from={T.sofa} to={T.close}><Sofa /></Scene>
      <Scene from={T.close} to={T.end}><Close /></Scene>
      <Sfx name="notify" at={0.9} volume={0.4} />
      <Sfx name="whoosh" at={T.card - 0.05} volume={0.35} />
      <Sfx name="swoosh" at={T.walk - 0.05} volume={0.3} />
      <Sfx name="whoosh" at={T.logo - 0.05} volume={0.3} />
      <Sfx name="swoosh" at={T.sites - 0.05} volume={0.3} />
      <Sfx name="whoosh" at={T.sofa - 0.05} volume={0.3} />
      {CHIPS.map(([l, t]) => <Sfx key={l} name="pop" at={T.sofa + t} volume={0.3} />)}
      <Sfx name="swoosh" at={T.close - 0.05} volume={0.3} />
      <Sfx name="pop" at={T.close + 2.2} volume={0.3} />
      <Audio src={staticFile("vo/presenter-web.mp3")} volume={1.2} />
      <Audio src={staticFile("music/presenter-lofi-driftglass.mp3")} volume={(x) => interpolate(x, [0, 20, total - 30, total], [0, 0.06, 0.06, 0], clamp)} />
    </AbsoluteFill>
  );
};
