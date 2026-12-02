import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { OutroScene, Sfx, clamp } from "./A1EidWhiteReel";

/* "1971 -> 2026: 55 years in 30 seconds". Kling AI clips (public/kling),
   cut on the anthem excerpt beats; flag lands on the climax (frame 246). */
const C = { morph: 0, oil: 150, flag: 246, metro: 360, burj: 432, mars: 504, museum: 576, fire: 648, outro: 777, end: 888 };
export const a1EidRiseDuration = C.end;

export const GRAD = "linear-gradient(135deg, #EF5245 0%, #EC2563 100%)";
export const shadow = "0 4px 30px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.5)";

/* one clip with a punch-in at the start and a flash on entry */
export const Clip: React.FC<{ src: string; from: number; dur: number; rate?: number; zoom?: [number, number]; flash?: boolean }> = ({
  src,
  from,
  dur,
  rate = 1,
  zoom = [1.08, 1.0],
  flash = true,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const punch = spring({ frame: f, fps, config: { damping: 18, mass: 0.6 } });
  const s = interpolate(punch, [0, 1], [zoom[0], zoom[1]]) * interpolate(f, [0, dur], [1, 1.04]);
  const fl = flash ? interpolate(f, [0, 5], [0.55, 0], clamp) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * 30)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      {/* readability: soft dark gradients top and bottom, light vignette */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 28%, transparent 52%, rgba(0,0,0,0.7) 82%, rgba(0,0,0,0.5) 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.35) 100%)" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: fl }} />
    </AbsoluteFill>
  );
};

export const Up: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 36}px)`, filter: `blur(${(1 - p) * 8}px)`, ...style }}>{children}</div>;
};

/* big year at the top, fact at the bottom */
export const Beat: React.FC<{ year: string; small: string; big: string; sub?: string; yearAt?: number }> = ({ year, small, big, sub, yearAt = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = spring({ frame: f - yearAt, fps, config: { damping: 11, mass: 0.5 } });
  const line = interpolate(f - yearAt, [4, 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
      <div style={{ position: "absolute", top: 230, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontFamily: "Anton", fontSize: 150, color: "#fff", lineHeight: 1, textShadow: shadow, opacity: y, transform: `scale(${interpolate(y, [0, 1], [1.6, 1])})` }}>{year}</div>
        <div style={{ height: 8, width: 260 * line, background: GRAD, borderRadius: 4, marginTop: 10 }} />
      </div>
      <div style={{ position: "absolute", top: 1180, width: 900, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Up at={6} style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 44, color: "#fff", textShadow: shadow }}>{small}</Up>
        <Up at={10} style={{ fontFamily: "Anton", fontSize: 108, lineHeight: 1.04, color: "#fff", textShadow: shadow, marginTop: 6 }}>
          {big}
        </Up>
        {sub ? (
          <Up at={16} style={{ marginTop: 18, padding: "10px 28px", borderRadius: 999, background: GRAD, fontFamily: "Outfit", fontWeight: 700, fontSize: 36, color: "#fff" }}>
            {sub}
          </Up>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const HookText: React.FC<{ swapAt?: number }> = ({ swapAt = 92 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: f - 2, fps, config: { damping: 11, mass: 0.6 } });
  const b = spring({ frame: f - 10, fps, config: { damping: 11, mass: 0.6 } });
  const arrow = interpolate(f, [6, 14], [0, 1], clamp);
  const swap = interpolate(f, [swapAt, swapAt + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: 260, display: "flex", alignItems: "center", gap: 24, fontFamily: "Anton", fontSize: 170, color: "#fff", textShadow: shadow }}>
        <span style={{ opacity: a, transform: `scale(${interpolate(a, [0, 1], [1.8, 1])})`, display: "inline-block" }}>1971</span>
        <span style={{ opacity: arrow, fontFamily: "Outfit", fontWeight: 800, fontSize: 130, background: GRAD, WebkitBackgroundClip: "text", color: "transparent" }}>→</span>
        <span style={{ opacity: b, transform: `scale(${interpolate(b, [0, 1], [1.8, 1])})`, display: "inline-block" }}>2026</span>
      </div>
      <div style={{ position: "absolute", top: 1200, width: 900, textAlign: "center" }}>
        <div style={{ opacity: 1 - swap }}>
          <Up at={16} style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 48, color: "#fff", textShadow: shadow }}>Watch 55 years of the UAE</Up>
          <Up at={20} style={{ fontFamily: "Anton", fontSize: 120, color: "#fff", textShadow: shadow }}>IN 30 SECONDS</Up>
        </div>
        <div style={{ opacity: swap, position: "absolute", top: 0, width: "100%" }}>
          <div style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 48, color: "#fff", textShadow: shadow }}>From a quiet creek</div>
          <div style={{ fontFamily: "Anton", fontSize: 120, color: "#fff", textShadow: shadow }}>TO A GLOBAL CITY</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const FinalText: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const l = spring({ frame: f - 30, fps, config: { damping: 14, mass: 0.7 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
      <div style={{ position: "absolute", top: 250, width: 900 }}>
        <Up at={2} style={{ fontFamily: "Anton", fontSize: 140, color: "#fff", lineHeight: 1, textShadow: shadow }}>55 YEARS.</Up>
        <Up at={10} style={{ fontFamily: "Anton", fontSize: 140, lineHeight: 1.05, background: GRAD, WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.5))" }}>STILL RISING.</Up>
      </div>
      <div style={{ position: "absolute", top: 1180, display: "flex", flexDirection: "column", alignItems: "center", opacity: l, transform: `scale(${0.8 + 0.2 * l})` }}>
        <div style={{ background: "rgba(255,255,255,0.94)", borderRadius: 36, padding: "26px 44px", boxShadow: "0 20px 60px rgba(0,0,0,0.45)" }}>
          <Img src={staticFile("eid/eid-dark.png")} style={{ width: 600 }} />
        </div>
        <Up at={44} style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 46, color: "#fff", textShadow: shadow, marginTop: 26, letterSpacing: 4 }}>HAPPY EID AL ETIHAD</Up>
      </div>
    </AbsoluteFill>
  );
};

export const S: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => (
  <Sequence from={a} durationInFrames={b - a}>
    {children}
  </Sequence>
);

export const A1EidRiseReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const cuts = [C.oil, C.flag, C.metro, C.burj, C.mars, C.museum, C.fire];
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <S a={C.morph} b={C.oil}><Clip src="kling/morph.mp4" from={0} dur={C.oil} flash={false} zoom={[1.12, 1.0]} /><HookText /></S>
      <S a={C.oil} b={C.flag}><Clip src="kling/oil.mp4" from={1.6} dur={C.flag - C.oil} /><Beat year="1962" small="Before the union, one big moment:" big="ABU DHABI SHIPS ITS FIRST OIL" /></S>
      <S a={C.flag} b={C.metro}><Clip src="kling/flag.mp4" from={0.4} dur={C.metro - C.flag} zoom={[1.2, 1.0]} /><Beat year="2 DEC 1971" small="Seven emirates. One flag." big="ONE NATION IS BORN" yearAt={2} /></S>
      <S a={C.metro} b={C.burj}><Clip src="kling/montage.mp4" from={0.2} dur={C.burj - C.metro} /><Beat year="2009" small="Dubai Metro opened at" big="9:09:09 PM ON 9.9.09" /></S>
      <S a={C.burj} b={C.mars}><Clip src="kling/montage.mp4" from={3.2} dur={C.mars - C.burj} /><Beat year="2010" small="Burj Khalifa, 828 metres" big="WORLD'S TALLEST BUILDING" /></S>
      <S a={C.mars} b={C.museum}><Clip src="kling/montage.mp4" from={6.2} dur={C.museum - C.mars} /><Beat year="2021" small="Hope Probe reaches Mars" big="FIRST ARAB MISSION TO MARS" /></S>
      <S a={C.museum} b={C.fire}><Clip src="kling/montage.mp4" from={9.2} dur={C.fire - C.museum} /><Beat year="2022" small="Dubai opens the" big="MUSEUM OF THE FUTURE" /></S>
      <S a={C.fire} b={C.outro}><Clip src="kling/montage.mp4" from={12.0} rate={0.72} dur={C.outro - C.fire} zoom={[1.15, 1.0]} /><FinalText /></S>
      <Sequence from={C.outro}><OutroScene /></Sequence>

      <Audio src={staticFile("eid/anthem.wav")} volume={(f) => interpolate(f, [0, 4, durationInFrames - 14, durationInFrames], [0, 0.6, 0.6, 0], clamp)} />
      <Sfx name="impact" at={2} volume={0.6} />
      <Sfx name="impact" at={10} volume={0.5} />
      <Sfx name="swoosh" at={92} volume={0.35} />
      {cuts.map((c, i) => (
        <React.Fragment key={i}>
          <Sfx name="whoosh" at={c - 3} volume={0.4} />
          <Sfx name="tick" at={c + 1} volume={0.35} />
          <Sfx name="pop" at={c + 10} volume={0.3} />
        </React.Fragment>
      ))}
      <Sfx name="riser" at={C.flag - 50} volume={0.35} />
      <Sfx name="impact" at={C.flag} volume={0.7} />
      <Sfx name="impact" at={C.fire + 2} volume={0.5} />
      <Sfx name="pop" at={C.fire + 30} volume={0.4} />
      <Sfx name="swoosh" at={C.outro - 4} volume={0.4} />
      <Sfx name="logo" at={C.outro + 4} volume={0.55} />
    </AbsoluteFill>
  );
};
