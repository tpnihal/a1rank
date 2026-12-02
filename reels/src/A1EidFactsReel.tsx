import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  A1Scene,
  CORAL,
  Drawing,
  Fireworks,
  INK,
  LogoScene,
  OutroScene,
  PAPER,
  Rise,
  SERVICE_AT,
  ServicesScene,
  Sfx,
  Shot,
  clamp,
  grad,
} from "./A1EidWhiteReel";

/* A1 Rank Eid Al Etihad 2026: "5 UAE facts most people don't know".
   White, clean, line-art animation; cuts follow the anthem excerpt. */
const B = { hook: 0, f1: 80, f2: 158, logo: 246, f3: 310, f4: 385, f5: 460, greet: 546, a1: 623, services: 699, outro: 777, end: 888 };
export const a1EidFactsDuration = B.end;

const Badge: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 10, mass: 0.5 } });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `scale(${s})` }}>
      <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 34, letterSpacing: 6, color: "#fff", background: `linear-gradient(135deg, #EF5245, #EC2563)`, padding: "10px 28px", borderRadius: 999 }}>
        FACT {n}/5
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{ width: i === n ? 34 : 12, height: 12, borderRadius: 999, background: i <= n ? CORAL : "rgba(11,11,13,0.15)" }} />
        ))}
      </div>
    </div>
  );
};

const FactLayout: React.FC<{ dur: number; n: number; art: React.ReactNode; top: string; big: React.ReactNode; sub: string }> = ({ dur, n, art, top, big, sub }) => (
  <Shot dur={dur}>
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, textAlign: "center" }}>
      <Badge n={n} />
      <div style={{ marginTop: 20 }}>{art}</div>
      <Rise at={6} style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 60, color: INK, marginTop: 6 }}>{top}</Rise>
      <Rise at={10} style={{ fontFamily: "Anton", fontSize: 104, lineHeight: 1.04, width: 900, ...grad }}>{big}</Rise>
      <Rise at={18} style={{ fontFamily: "Outfit", fontWeight: 500, fontSize: 38, color: "rgba(11,11,13,0.7)", marginTop: 16, width: 820 }}>{sub}</Rise>
    </AbsoluteFill>
  </Shot>
);

/* 7 stars, 6 light up, the 7th lands later */
const Stars: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={760} height={440} viewBox="0 0 760 440">
      {new Array(7).fill(0).map((_, i) => {
        const a = Math.PI * (1 - i / 6);
        const x = 380 + Math.cos(a) * 300;
        const y = 380 - Math.sin(a) * 300;
        const seventh = i === 6;
        const at = seventh ? 40 : i * 4;
        const p = interpolate(f - at, [0, 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
        const ghost = seventh && f < 40;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${ghost ? 1 : p})`}>
            <path
              d="M0 -40 L11 -12 L40 -12 L17 6 L25 36 L0 18 L-25 36 L-17 6 L-40 -12 L-11 -12 Z"
              fill={ghost ? "none" : seventh ? CORAL : INK}
              stroke={seventh ? CORAL : INK}
              strokeWidth={3}
              strokeDasharray={ghost ? "6 6" : undefined}
            />
          </g>
        );
      })}
      <text x={380} y={330} textAnchor="middle" fontFamily="Anton" fontSize={120} fill={INK}>
        {f < 40 ? "6" : "7"}
      </text>
    </svg>
  );
};

const Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: f - 12, fps, config: { damping: 11, mass: 0.6 } });
  const shake = f >= 12 && f < 20 ? Math.sin(f * 9) * 10 * (1 - (f - 12) / 8) : 0;
  const line = interpolate(f, [26, 44], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Shot dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -120, textAlign: "center" }}>
        <Rise at={-8} style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 46, letterSpacing: 12, color: INK }}>55 YEARS OF THE UAE</Rise>
        <div style={{ opacity: f < 12 ? 0 : 1, transform: `scale(${interpolate(slam, [0, 1], [2.2, 1])}) translateX(${shake}px)` }}>
          <div style={{ fontFamily: "Anton", fontSize: 230, lineHeight: 1, marginTop: 20, ...grad }}>5 FACTS</div>
        </div>
        <Rise at={22} style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 76, color: INK, marginTop: 10 }}>most people don&apos;t know</Rise>
        <div style={{ height: 6, width: 560 * line, background: `linear-gradient(90deg, #EF5245, #EC2563)`, borderRadius: 3, marginTop: 24 }} />
      </AbsoluteFill>
    </Shot>
  );
};

const GreetScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const words = ["HAPPY", "55TH", "EID AL ETIHAD"];
  return (
    <Shot dur={dur}>
      <Fireworks start={0} />
      <AbsoluteFill style={{ alignItems: "center", top: 300, textAlign: "center" }}>
        <Rise at={0} style={{ fontFamily: "Kufi", fontWeight: 700, fontSize: 100, color: INK }}>
          <span dir="rtl">عيد اتحاد سعيد</span>
        </Rise>
        {words.map((w, i) => {
          const p = interpolate(f - (10 + i * 7), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
          return (
            <div key={w} style={{ fontFamily: "Anton", fontSize: i === 2 ? 130 : 150, lineHeight: 1.04, opacity: p, transform: `scale(${0.6 + 0.4 * p})`, ...(i === 1 ? { color: INK } : grad) }}>
              {w}
            </div>
          );
        })}
      </AbsoluteFill>
    </Shot>
  );
};

/* small persistent header on the story part */
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [B.f1, B.f1 + 6, B.greet - 6, B.greet], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 190, fontFamily: "Outfit", fontWeight: 600, fontSize: 26, letterSpacing: 9, color: "rgba(11,11,13,0.55)" }}>
        DID YOU KNOW? · 1971 – 2026
      </div>
    </AbsoluteFill>
  );
};

const seq = (a: number, b: number, el: React.ReactElement) => (
  <Sequence from={a} durationInFrames={b - a}>
    {el}
  </Sequence>
);

export const A1EidFactsReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const factStarts = [B.f1, B.f2, B.f3, B.f4, B.f5];
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 50% at 50% 45%, #FFFFFF 0%, #F7F1F2 100%)" }} />
      {seq(B.hook, B.f1, <Hook dur={B.f1 - B.hook} />)}
      {seq(B.f1, B.f2,
        <FactLayout dur={B.f2 - B.f1} n={1} art={<Stars />} top="The UAE began with" big="ONLY 6 EMIRATES" sub="Ras Al Khaimah joined on 10 February 1972" />)}
      {seq(B.f2, B.logo,
        <FactLayout dur={B.logo - B.f2} n={2} art={<Drawing name="flag" size={500} />} top="The flag was designed by a" big="19-YEAR-OLD" sub="Abdullah Mohammed Al Maainah, in 1971" />)}
      {seq(B.logo, B.f3, <LogoScene dur={B.f3 - B.logo} />)}
      {seq(B.f3, B.f4,
        <FactLayout dur={B.f4 - B.f3} n={3} art={<Drawing name="coin" size={500} />} top="Check your pocket: the dallah is" big="ON YOUR 1 DIRHAM COIN" sub="The coffee pot stands for Emirati hospitality" />)}
      {seq(B.f4, B.f5,
        <FactLayout dur={B.f5 - B.f4} n={4} art={<Drawing name="mars" size={500} />} top="In its 50th year, the UAE" big="REACHED MARS" sub="Hope Probe, the first Arab mission to Mars, 2021" />)}
      {seq(B.f5, B.greet,
        <FactLayout dur={B.greet - B.f5} n={5} art={<Drawing name="notes" size={500} />} top="The national anthem had" big="NO WORDS UNTIL 1986" sub="Lyrics by Sheikh Abdullah Al Hassan, 15 years after the music" />)}
      {seq(B.greet, B.a1, <GreetScene dur={B.a1 - B.greet} />)}
      {seq(B.a1, B.services, <A1Scene dur={B.services - B.a1} />)}
      {seq(B.services, B.outro, <ServicesScene dur={B.outro - B.services} />)}
      <Header />
      <Sequence from={B.outro}>
        <OutroScene />
      </Sequence>

      <Audio src={staticFile("eid/anthem.wav")} volume={(f) => interpolate(f, [0, 4, durationInFrames - 14, durationInFrames], [0, 0.6, 0.6, 0], clamp)} />
      <Sfx name="type" at={0} volume={0.3} />
      <Sfx name="impact" at={12} volume={0.7} />
      <Sfx name="swoosh" at={26} volume={0.4} />
      {factStarts.map((a, i) => (
        <React.Fragment key={i}>
          <Sfx name="whoosh" at={Math.max(0, a - 2)} volume={0.35} />
          <Sfx name="pop" at={a + 1} volume={0.4} />
          <Sfx name="tick" at={a + 10} volume={0.35} />
        </React.Fragment>
      ))}
      {[0, 4, 8, 12, 16, 20].map((d) => (
        <Sfx key={`s${d}`} name="tick" at={B.f1 + d} volume={0.25} />
      ))}
      <Sfx name="impact" at={B.f1 + 40} volume={0.5} />
      <Sfx name="riser" at={B.logo - 50} volume={0.35} />
      <Sfx name="impact" at={B.logo} volume={0.6} />
      {[10, 17, 24].map((d) => (
        <Sfx key={`g${d}`} name="pop" at={B.greet + d} volume={0.45} />
      ))}
      <Sfx name="swoosh" at={B.a1} volume={0.4} />
      <Sfx name="impact" at={B.a1 + 14} volume={0.45} />
      {SERVICE_AT.map((a, i) => (
        <Sfx key={`sv${i}`} name="pop" at={B.services + a} volume={0.4} />
      ))}
      <Sfx name="swoosh" at={B.outro - 4} volume={0.4} />
      <Sfx name="logo" at={B.outro + 4} volume={0.55} />
    </AbsoluteFill>
  );
};
