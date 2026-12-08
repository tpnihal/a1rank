import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  continueRender,
  delayRender,
} from "remotion";

/* Eid Al Etihad 2026 reel for Amerat Centre (RAK).
   Cuts are timed to the anthem instrumental (excerpt 33.3 s -> end).
   Beat frames (30 fps) measured from onsets of the excerpt. */
export const B = {
  hook: 0,
  seven: 80,
  one: 119,
  flag: 158,
  people: 198,
  climax: 246,
  emirates: 360,
  vision: 472,
  home: 546,
  amerat: 623,
  services: 699,
  outro: 777,
  end: 888,
};
export const eidDuration = B.end;

const GOLD = "#C9A24A";
const GOLD_LIGHT = "#F3DA94";
const GOLD_DEEP = "#8E6A26";
const RED = "#EF3340";
const GREEN = "#00843D";
const NIGHT = "#07090F";

const SERIF = "Cinzel";
const ITALIC = "Cormorant";
const SANS = "Outfit";
const ARABIC = "Kufi";

const loadFont = (family: string, file: string, weight: string, style = "normal") => {
  if (typeof document === "undefined") return;
  const h = delayRender(`font ${family}`);
  const face = new FontFace(family, `url(${staticFile(file)}) format("woff2")`, { weight, style });
  face
    .load()
    .then(() => {
      document.fonts.add(face);
      continueRender(h);
    })
    .catch(() => continueRender(h));
};
loadFont(SERIF, "fonts/Cinzel-latin.woff2", "400 900");
loadFont(ITALIC, "fonts/Cormorant-italic-latin.woff2", "500", "italic");
loadFont(SANS, "fonts/Outfit-latin.woff2", "100 900");
loadFont(ARABIC, "fonts/NotoKufiArabic.woff2", "100 900");

const goldText: React.CSSProperties = {
  background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 45%, ${GOLD_DEEP} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

type SfxName = "impact" | "logo" | "notify" | "pop" | "riser" | "swoosh" | "tick" | "type" | "whoosh";
const Sfx: React.FC<{ name: SfxName; at: number; volume?: number }> = ({ name, at, volume = 0.4 }) => (
  <Sequence from={at} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={volume} />
  </Sequence>
);

/* ---------- helpers ---------- */
const useSpring = (delay = 0, damping = 14, mass = 0.7) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass } });
};

/** fade the whole scene out in the last frames */
const SceneFade: React.FC<{ dur: number; children: React.ReactNode; out?: number; fadeIn?: boolean }> = ({ dur, children, out = 7, fadeIn = true }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 4, dur - out, dur], [fadeIn ? 0 : 1, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s = interpolate(f, [0, dur], [1.0, 1.05]);
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

/** A word that rises and unblurs */
const Rise: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  at,
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <span
      style={{
        display: "inline-block",
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px)`,
        filter: `blur(${(1 - p) * 12}px)`,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** Big word that slams from large to size with a little shake */
const Slam: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number }> = ({ at, children, style, from = 2.4 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 11, mass: 0.6 } });
  const scale = interpolate(s, [0, 1], [from, 1]);
  const shake = f >= at && f < at + 8 ? (random(`sh${f}`) - 0.5) * 18 * (1 - (f - at) / 8) : 0;
  return (
    <div
      style={{
        opacity: f < at ? 0 : Math.min(1, s * 1.6),
        transform: `scale(${scale}) translate(${shake}px, ${shake * 0.6}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ---------- persistent background ---------- */
const Dust: React.FC<{ count?: number; seed?: string; opacity?: number }> = ({ count = 70, seed = "d", opacity = 1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity }}>
      {new Array(count).fill(0).map((_, i) => {
        const x = random(`${seed}x${i}`) * 1080;
        const speed = 0.4 + random(`${seed}s${i}`) * 1.4;
        const y = (random(`${seed}y${i}`) * 2100 - f * speed * 1.4 + 4000) % 2100 - 90;
        const size = 2 + random(`${seed}r${i}`) * 6;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(f / (8 + random(`${seed}t${i}`) * 14) + i));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.sin(f / 30 + i) * 14,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: GOLD_LIGHT,
              boxShadow: `0 0 ${size * 3}px ${GOLD}`,
              opacity: tw * 0.8,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Background: React.FC = () => {
  const f = useCurrentFrame();
  // warmer during the climax, flag-tinted during story, soft for the ad
  const glow = interpolate(f, [0, B.climax - 10, B.climax, B.emirates, B.amerat, B.end], [0.35, 0.55, 1, 0.6, 0.45, 0.7], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 90% 55% at 50% 62%, rgba(201,162,74,${0.38 * glow}) 0%, rgba(201,162,74,0.06) 45%, transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 40% at 10% 0%, rgba(0,132,61,${0.22 * glow}) 0%, transparent 60%), radial-gradient(ellipse 70% 40% at 95% 100%, rgba(239,51,64,${0.2 * glow}) 0%, transparent 60%)`,
        }}
      />
      {/* slow rotating light rays */}
      <AbsoluteFill
        style={{
          opacity: 0.1 + 0.12 * glow,
          background: `repeating-conic-gradient(from ${f * 0.15}deg at 50% 60%, rgba(243,218,148,0.22) 0deg 4deg, transparent 4deg 18deg)`,
          maskImage: "radial-gradient(circle at 50% 60%, black 0%, transparent 65%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 60%, black 0%, transparent 65%)",
        }}
      />
      <Dust />
      {/* vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.7) 100%)" }} />
    </AbsoluteFill>
  );
};

/* ---------- waving UAE flag ---------- */
const WavingFlag: React.FC<{ width: number; height: number; reveal?: number }> = ({ width, height, reveal = 1 }) => {
  const f = useCurrentFrame();
  const slices = 48;
  const sw = width / slices;
  return (
    <div style={{ position: "relative", width, height, filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6))" }}>
      {new Array(slices).fill(0).map((_, i) => {
        const u = i / slices;
        if (u > reveal) return null;
        const phase = f / 6 - u * 7;
        const amp = 6 + u * 30;
        const dy = Math.sin(phase) * amp;
        const shade = 0.82 + 0.28 * Math.cos(phase);
        const redW = 0.25;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * sw,
              top: dy,
              width: sw + 1,
              height,
              filter: `brightness(${shade})`,
              background:
                u < redW
                  ? RED
                  : `linear-gradient(180deg, ${GREEN} 0 33.33%, #FFFFFF 33.33% 66.66%, #111 66.66% 100%)`,
            }}
          />
        );
      })}
    </div>
  );
};

const center: React.CSSProperties = {
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  textAlign: "center",
  padding: "0 120px",
};

/* ---------- scenes ---------- */
const HookScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const line = interpolate(f, [30, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <SceneFade dur={dur} fadeIn={false}>
      <AbsoluteFill style={{ ...center, top: -80 }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 64, letterSpacing: 14, color: "#fff" }}>
          <Rise at={-9}>ON&nbsp;</Rise>
          <Rise at={3}>THE&nbsp;</Rise>
          <Rise at={10}>2ND&nbsp;OF</Rise>
        </div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 92, letterSpacing: 18, color: "#fff", marginTop: 6 }}>
          <Rise at={15}>DECEMBER</Rise>
        </div>
        <Slam at={24} style={{ marginTop: 20 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 300, lineHeight: 1, ...goldText, filter: "drop-shadow(0 0 40px rgba(201,162,74,0.5))" }}>
            1971
          </div>
        </Slam>
        <div style={{ width: 520 * line, height: 4, marginTop: 24, background: `linear-gradient(90deg, ${GREEN}, #fff, #111)` }} />
      </AbsoluteFill>
    </SceneFade>
  );
};

const SevenScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <SceneFade dur={dur} out={4}>
      <AbsoluteFill style={{ ...center, top: -60 }}>
        <div style={{ position: "relative", width: 760, height: 300 }}>
          {new Array(7).fill(0).map((_, i) => {
            const a = Math.PI * (1 - i / 6);
            const x = 380 + Math.cos(a) * 330;
            const y = 260 - Math.sin(a) * 220;
            const p = interpolate(f - i * 4, [0, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x - 26,
                  top: y - 26,
                  width: 52,
                  height: 52,
                  transform: `scale(${p}) rotate(${f * 3}deg)`,
                  background: `radial-gradient(circle, ${GOLD_LIGHT}, ${GOLD})`,
                  clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                  filter: `drop-shadow(0 0 18px ${GOLD})`,
                }}
              />
            );
          })}
        </div>
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, marginTop: 30 }}>
          <Rise at={0}>SEVEN</Rise>
        </div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 92, letterSpacing: 10, marginTop: 10 }}>
          <Rise at={8} style={goldText}>EMIRATES</Rise>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const OneScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const merge = interpolate(f, [0, 12], [0, 1], { extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const flash = interpolate(f, [11, 13, 22], [0, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFade dur={dur}>
      <AbsoluteFill style={{ ...center, top: -60 }}>
        {f < 13 &&
          new Array(7).fill(0).map((_, i) => {
            const a = Math.PI * (1 - i / 6);
            const x = Math.cos(a) * 330 * (1 - merge);
            const y = -Math.sin(a) * 220 * (1 - merge) - 380 * (1 - merge) + 40;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 540 + x - 22,
                  top: 960 + y - 22,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: GOLD_LIGHT,
                  boxShadow: `0 0 30px ${GOLD}`,
                }}
              />
            );
          })}
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 80, letterSpacing: 16, color: "#fff" }}>
          <Rise at={2}>BECAME</Rise>
        </div>
        <Slam at={12} from={1.5}>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 320, lineHeight: 1.05, ...goldText, filter: "drop-shadow(0 0 50px rgba(243,218,148,0.55))" }}>
            ONE
          </div>
        </Slam>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: GOLD_LIGHT, opacity: flash, mixBlendMode: "screen" }} />
    </SceneFade>
  );
};

const FlagScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [0, 14], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <SceneFade dur={dur} out={5}>
      <AbsoluteFill style={{ ...center, top: -40 }}>
        <WavingFlag width={760} height={380} reveal={reveal} />
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 120, color: "#fff", marginTop: 90, letterSpacing: 6 }}>
          <Rise at={6}>ONE&nbsp;</Rise>
          <Rise at={12} style={goldText}>FLAG</Rise>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const PeopleScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const glow = interpolate(f, [20, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFade dur={dur} out={3}>
      <AbsoluteFill style={{ ...center, top: -40, gap: 10 }}>
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 116, color: "#fff", letterSpacing: 4 }}>
          <Rise at={0}>ONE&nbsp;</Rise>
          <Rise at={5} style={goldText}>PEOPLE</Rise>
        </div>
        <div style={{ height: 3, width: 200, background: GOLD, opacity: 0.7, margin: "10px 0" }} />
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 116, color: "#fff", letterSpacing: 4 }}>
          <Rise at={24}>ONE&nbsp;</Rise>
          <Rise at={29} style={goldText}>DREAM</Rise>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(243,218,148,${0.5 * glow * glow}), transparent 60%)` }} />
    </SceneFade>
  );
};

const ClimaxScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flash = interpolate(f, [0, 2, 12], [0.9, 0.9, 0], { extrapolateRight: "clamp" });
  const s = spring({ frame: f, fps, config: { damping: 16, mass: 0.9 } });
  const sheen = interpolate(f, [10, 40], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const year = Math.round(interpolate(f, [26, 62], [1971, 2026], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  const sub = interpolate(f, [22, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring = interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <SceneFade dur={dur}>
      <AbsoluteFill style={{ ...center, top: -80 }}>
        {/* expanding gold ring burst */}
        <div
          style={{
            position: "absolute",
            width: 1400 * ring,
            height: 1400 * ring,
            borderRadius: "50%",
            border: `3px solid rgba(243,218,148,${1 - ring})`,
          }}
        />
        <div style={{ position: "relative", width: 900, transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`, opacity: s }}>
          <Img src={staticFile("eid/eid-gold.png")} style={{ width: 900, filter: "drop-shadow(0 0 40px rgba(201,162,74,0.55))" }} />
          {/* light sweep across the logo */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(105deg, transparent ${sheen - 12}%, rgba(255,250,230,0.9) ${sheen}%, transparent ${sheen + 12}%)`,
              WebkitMaskImage: `url(${staticFile("eid/eid-gold.png")})`,
              WebkitMaskSize: "100% 100%",
              maskImage: `url(${staticFile("eid/eid-gold.png")})`,
              maskSize: "100% 100%",
            }}
          />
        </div>
        <div style={{ opacity: sub, transform: `translateY(${(1 - sub) * 30}px)`, marginTop: 90 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: "#fff", letterSpacing: 12 }}>
            55 YEARS OF UNION
          </div>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 128, marginTop: 16, whiteSpace: "nowrap", ...goldText }}>
            1971 <span style={{ fontSize: 80 }}>–</span> {year}
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#FFF6DC", opacity: flash }} />
    </SceneFade>
  );
};

const EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];
export const EMIRATE_STEP = 15;
const EmiratesScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const startAt = 8;
  const pos = interpolate(f - startAt, [0, EMIRATE_STEP * 6], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // ease each step: snap toward integer
  const base = Math.floor(pos);
  const frac = pos - base;
  const eased = base + Easing.inOut(Easing.cubic)(frac);
  return (
    <SceneFade dur={dur}>
      <AbsoluteFill style={{ ...center, top: -60 }}>
        <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 36, letterSpacing: 8, color: GOLD_LIGHT, marginBottom: 50, whiteSpace: "nowrap" }}>
          <Rise at={0}>ONE NATION · SEVEN EMIRATES</Rise>
        </div>
        <div style={{ position: "relative", width: 900, height: 620, perspective: 1200 }}>
          {EMIRATES.map((e, i) => {
            const d = i - eased;
            const active = Math.abs(d) < 0.5;
            const op = interpolate(Math.abs(d), [0, 1, 2.6], [1, 0.35, 0], { extrapolateRight: "clamp" });
            return (
              <div
                key={e}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 270 + d * 150,
                  fontFamily: SERIF,
                  fontWeight: active ? 900 : 600,
                  fontSize: active ? 104 : 74,
                  whiteSpace: "nowrap",
                  opacity: op,
                  transform: `rotateX(${-d * 28}deg)`,
                  ...(active ? goldText : { color: "#fff" }),
                }}
              >
                {e}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const VisionScene: React.FC<{ dur: number }> = ({ dur }) => (
  <SceneFade dur={dur}>
    <AbsoluteFill style={{ ...center, top: -60 }}>
      <div style={{ fontFamily: ITALIC, fontStyle: "italic", fontWeight: 500, fontSize: 104, color: "#fff", lineHeight: 1.1 }}>
        <Rise at={0}>Built&nbsp;</Rise>
        <Rise at={6}>on&nbsp;</Rise>
        <Rise at={12} style={goldText}>vision.</Rise>
      </div>
      <div style={{ fontFamily: ITALIC, fontStyle: "italic", fontWeight: 500, fontSize: 104, color: "#fff", lineHeight: 1.1, marginTop: 30 }}>
        <Rise at={30}>Carried&nbsp;</Rise>
        <Rise at={36}>by&nbsp;</Rise>
        <Rise at={42}>its</Rise>
      </div>
      <Slam at={50} style={{ marginTop: 10 }}>
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 150, letterSpacing: 6, ...goldText }}>PEOPLE</div>
      </Slam>
    </AbsoluteFill>
  </SceneFade>
);

const HomeScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ar = interpolate(f, [22, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFade dur={dur}>
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 300 }}>
        <div style={{ transform: "rotate(-4deg) scale(0.95)", opacity: 0.95 }}>
          <WavingFlag width={720} height={360} reveal={interpolate(f, [0, 14], [0, 1], { extrapolateRight: "clamp" })} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ ...center, top: 260 }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 66, color: "#fff", letterSpacing: 6 }}>
          <Rise at={4}>PROUD&nbsp;</Rise>
          <Rise at={9}>TO&nbsp;</Rise>
          <Rise at={14}>CALL&nbsp;</Rise>
          <Rise at={19}>IT</Rise>
        </div>
        <Slam at={26}>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 210, lineHeight: 1.1, ...goldText }}>HOME</div>
        </Slam>
        <div dir="rtl" style={{ fontFamily: ARABIC, fontWeight: 600, fontSize: 62, color: "#fff", opacity: ar, marginTop: 16, transform: `translateY(${(1 - ar) * 20}px)` }}>
          كل عام والإمارات بخير
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const AmeratScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = spring({ frame: f - 6, fps, config: { damping: 15, mass: 0.8 } });
  const kb = interpolate(f, [0, dur], [1.08, 1.2]);
  return (
    <SceneFade dur={dur} out={5}>
      <AbsoluteFill style={{ ...center, top: -90 }}>
        <div style={{ fontFamily: ITALIC, fontStyle: "italic", fontSize: 76, color: "#fff" }}>
          <Rise at={0}>From our family at</Rise>
        </div>
        <div
          style={{
            marginTop: 40,
            width: 860,
            height: 645,
            borderRadius: 36,
            overflow: "hidden",
            border: `4px solid ${GOLD}`,
            boxShadow: `0 40px 90px rgba(0,0,0,0.65), 0 0 60px rgba(201,162,74,0.35)`,
            transform: `translateY(${(1 - card) * 300}px) rotate(${(1 - card) * 6}deg)`,
            opacity: card,
          }}
        >
          <Img
            src={staticFile("eid/centre.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${kb})`, transformOrigin: "75% 35%" }}
          />
        </div>
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 82, letterSpacing: 6, marginTop: 44, whiteSpace: "nowrap" }}>
          <Rise at={16} style={goldText}>AMERAT CENTRE</Rise>
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 400, fontSize: 38, letterSpacing: 6, color: "#ddd", marginTop: 8 }}>
          <Rise at={24}>Al Nakheel · Ras Al Khaimah</Rise>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

export const SERVICES = ["Visa Services", "Family Visa", "Company Formation", "GDRFA Services", "Documents Clearing"];
export const SERVICE_AT = [8, 19, 30, 40, 50];
const ServicesScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <SceneFade dur={dur} out={5}>
      <AbsoluteFill style={{ ...center, top: -80 }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 62, color: "#fff", letterSpacing: 4, lineHeight: 1.25 }}>
          <Rise at={0}>Serving the nation&apos;s</Rise>
          <br />
          <Rise at={4} style={goldText}>people, every day</Rise>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 64, alignItems: "center" }}>
          {SERVICES.map((s, i) => {
            const p = spring({ frame: f - SERVICE_AT[i], fps, config: { damping: 12, mass: 0.5 } });
            const fromLeft = i % 2 === 0 ? -1 : 1;
            return (
              <div
                key={s}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  padding: "22px 46px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.06)",
                  border: `2px solid rgba(201,162,74,0.85)`,
                  boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
                  fontFamily: SANS,
                  fontWeight: 600,
                  fontSize: 50,
                  color: "#fff",
                  opacity: p,
                  transform: `translateX(${(1 - p) * 260 * fromLeft}px) scale(${0.8 + 0.2 * p})`,
                }}
              >
                <span style={{ width: 18, height: 18, borderRadius: "50%", background: i % 3 === 0 ? GREEN : i % 3 === 1 ? RED : GOLD_LIGHT }} />
                {s}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const OutroScene: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: f, fps, config: { damping: 12, mass: 0.8 } });
  const t = (d: number) => interpolate(f - d, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sheen = interpolate(f, [8, 40], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [0, 5], [0, 1], { extrapolateRight: "clamp" }) }}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />
      <AbsoluteFill style={{ ...center, top: -120 }}>
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 0 6px ${GOLD}, 0 0 80px rgba(201,162,74,0.6)`,
            transform: `scale(${logo}) rotate(${(1 - logo) * -40}deg)`,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Img src={staticFile("eid/amerat-round.png")} style={{ width: 340, height: 340 }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, transparent ${sheen - 10}%, rgba(255,255,255,0.7) ${sheen}%, transparent ${sheen + 10}%)` }} />
        </div>
        <div style={{ opacity: t(10), transform: `translateY(${(1 - t(10)) * 30}px)`, marginTop: 50 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 50, letterSpacing: 10, color: "#fff" }}>WISHING YOU A</div>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 104, lineHeight: 1.1, marginTop: 8, ...goldText }}>HAPPY EID</div>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 104, lineHeight: 1.1, ...goldText }}>AL ETIHAD</div>
        </div>
        <div style={{ opacity: t(24), marginTop: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ height: 3, width: 420, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 46, color: "#fff", letterSpacing: 2 }}>+971 55 242 5852</div>
          <div style={{ fontFamily: SANS, fontWeight: 400, fontSize: 38, color: GOLD_LIGHT, letterSpacing: 3 }}>
            @amerat_centre · ameratcenter.com
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- main ---------- */
const scenes: { at: number; end: number; C: React.FC<{ dur: number }> }[] = [
  { at: B.hook, end: B.seven, C: HookScene },
  { at: B.seven, end: B.one, C: SevenScene },
  { at: B.one, end: B.flag, C: OneScene },
  { at: B.flag, end: B.people, C: FlagScene },
  { at: B.people, end: B.climax, C: PeopleScene },
  { at: B.climax, end: B.emirates, C: ClimaxScene },
  { at: B.emirates, end: B.vision, C: EmiratesScene },
  { at: B.vision, end: B.home, C: VisionScene },
  { at: B.home, end: B.amerat, C: HomeScene },
  { at: B.amerat, end: B.services, C: AmeratScene },
  { at: B.services, end: B.outro, C: ServicesScene },
  { at: B.outro, end: B.end, C: OutroScene },
];

export const EidEtihadReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NIGHT, overflow: "hidden" }}>
      <Background />
      {scenes.map(({ at, end, C }, i) => (
        <Sequence key={i} from={at} durationInFrames={end - at}>
          <C dur={end - at} />
        </Sequence>
      ))}

      {/* soundtrack: anthem instrumental excerpt, short fade in / out */}
      <Audio
        src={staticFile("eid/anthem.wav")}
        volume={(f) =>
          interpolate(f, [0, 4, durationInFrames - 12, durationInFrames], [0, 0.72, 0.72, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />

      {/* sound design, kept under the anthem */}
      {[0, 5, 10, 15].map((a) => (
        <Sfx key={`t${a}`} name="type" at={a} volume={0.3} />
      ))}
      <Sfx name="impact" at={24} volume={0.55} />
      <Sfx name="swoosh" at={32} volume={0.35} />
      <Sfx name="whoosh" at={B.seven} volume={0.4} />
      {new Array(7).fill(0).map((_, i) => (
        <Sfx key={`st${i}`} name="tick" at={B.seven + i * 4} volume={0.3} />
      ))}
      <Sfx name="whoosh" at={B.one + 2} volume={0.35} />
      <Sfx name="impact" at={B.one + 12} volume={0.6} />
      <Sfx name="swoosh" at={B.flag} volume={0.45} />
      <Sfx name="type" at={B.flag + 6} volume={0.3} />
      <Sfx name="type" at={B.flag + 12} volume={0.3} />
      <Sfx name="type" at={B.people} volume={0.3} />
      <Sfx name="type" at={B.people + 24} volume={0.3} />
      <Sfx name="riser" at={B.climax - 52} volume={0.4} />
      <Sfx name="impact" at={B.climax} volume={0.7} />
      <Sfx name="swoosh" at={B.climax + 10} volume={0.35} />
      <Sfx name="whoosh" at={B.emirates} volume={0.35} />
      {new Array(7).fill(0).map((_, i) => (
        <Sfx key={`em${i}`} name="tick" at={B.emirates + 8 + i * EMIRATE_STEP} volume={0.35} />
      ))}
      <Sfx name="whoosh" at={B.vision} volume={0.3} />
      <Sfx name="impact" at={B.vision + 50} volume={0.5} />
      <Sfx name="swoosh" at={B.home} volume={0.4} />
      <Sfx name="impact" at={B.home + 26} volume={0.5} />
      <Sfx name="whoosh" at={B.amerat + 4} volume={0.45} />
      <Sfx name="pop" at={B.amerat + 18} volume={0.35} />
      {SERVICE_AT.map((a, i) => (
        <Sfx key={`sv${i}`} name="pop" at={B.services + a} volume={0.45} />
      ))}
      <Sfx name="swoosh" at={B.outro - 4} volume={0.4} />
      <Sfx name="logo" at={B.outro} volume={0.55} />
    </AbsoluteFill>
  );
};
