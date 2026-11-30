import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { continueRender, delayRender } from "remotion";
import { brand, Theme, themes } from "./brand";

// Outfit (SIL OFL) variable font, bundled locally so renders work offline
const fontFamily = "Outfit";
if (typeof document !== "undefined") {
  const handle = delayRender("Loading Outfit font");
  const face = new FontFace(
    fontFamily,
    `url(${staticFile("fonts/Outfit-latin.woff2")}) format("woff2")`,
    { weight: "100 900" },
  );
  face
    .load()
    .then(() => {
      document.fonts.add(face);
      continueRender(handle);
    })
    .catch(() => continueRender(handle));
}

export type ReelWord = {
  text: string;
  theme: Theme;
  /** Optional frames for this word; falls back to framesPerWord */
  frames?: number;
};

export type KineticWordsReelProps = {
  words: ReelWord[];
  framesPerWord: number;
  outroFrames: number;
  handle: string;
  website: string;
  /** Sound effects: whoosh on each word, ding on the outro */
  sfx: boolean;
  /** Optional background music file in public/, e.g. "music/track.mp3" */
  music?: string;
};

export const reelDuration = (p: KineticWordsReelProps) =>
  p.words.reduce((t, w) => t + (w.frames ?? p.framesPerWord), 0) +
  p.outroFrames;

const InstaGlyph: React.FC<{ size: number; color: string }> = ({
  size,
  color,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={color} strokeWidth="2" />
    <circle cx="12" cy="12" r="4.3" stroke={color} strokeWidth="2" />
    <circle cx="17.4" cy="6.6" r="1.3" fill={color} />
  </svg>
);

const Background: React.FC<{ theme: Theme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const t = themes[theme];
  const x = 30 + Math.sin(frame / 40) * 12;
  const y = 22 + Math.cos(frame / 50) * 8;
  return (
    <AbsoluteFill style={{ background: t.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x}% ${y}%, ${t.glow} 0%, transparent 55%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${100 - x}% ${100 - y}%, ${t.glow} 0%, transparent 50%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const HandleTag: React.FC<{ handle: string; color: string }> = ({
  handle,
  color,
}) => (
  <div
    style={{
      position: "absolute",
      top: 250,
      right: 90,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: 12,
      color,
      fontFamily,
      fontWeight: 500,
      fontSize: 30,
      letterSpacing: 1,
      textTransform: "uppercase",
      opacity: 0.9,
    }}
  >
    <InstaGlyph size={52} color={color} />
    {handle}
  </div>
);

const WordScene: React.FC<{ word: ReelWord; handle: string; frames: number }> = ({
  word,
  handle,
  frames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = themes[word.theme];
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const exit = interpolate(frame, [frames - 6, frames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(enter, [0, 1], [0.82, 1]) * (1 + exit * 0.08);
  const y = interpolate(enter, [0, 1], [70, 0]) - exit * 40;
  const opacity = Math.min(enter, 1 - exit);
  const blur = interpolate(enter, [0, 1], [14, 0]) + exit * 10;

  // A trailing "." or "!" gets the accent colour, like a brand full stop
  const m = word.text.match(/^(.*?)([.!?]*)$/);
  const main = m ? m[1] : word.text;
  const punct = m ? m[2] : "";

  return (
    <AbsoluteFill>
      <Background theme={word.theme} />
      <HandleTag handle={handle} color={t.text} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            fontFamily,
            fontWeight: 800,
            fontSize: main.length > 7 ? 170 : 220,
            letterSpacing: -6,
            color: t.text,
            transform: `translateY(${y}px) scale(${scale})`,
            opacity,
            filter: `blur(${blur}px)`,
            whiteSpace: "nowrap",
          }}
        >
          {main}
          <span style={{ color: t.accent }}>{punct}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ handle: string; website: string }> = ({
  handle,
  website,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const text = spring({ frame: frame - 8, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill>
      <Background theme="dark" />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 40,
          fontFamily,
          color: brand.white,
        }}
      >
        <Img
          src={staticFile("logo-mark.svg")}
          style={{
            width: 260,
            transform: `scale(${pop}) rotate(${(1 - pop) * -20}deg)`,
          }}
        />
        <div
          style={{
            opacity: text,
            transform: `translateY(${(1 - text) * 30}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 56, fontWeight: 800 }}>
            <InstaGlyph size={60} color={brand.coral} />
            {handle.toUpperCase()}
          </div>
          <div style={{ fontSize: 36, fontWeight: 500, opacity: 0.75 }}>
            {website}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const KineticWordsReel: React.FC<KineticWordsReelProps> = (props) => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      {props.words.map((w, i) => {
        const frames = w.frames ?? props.framesPerWord;
        const seq = (
          <Sequence key={i} from={from} durationInFrames={frames}>
            <WordScene word={w} handle={props.handle} frames={frames} />
            {props.sfx ? (
              <Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} />
            ) : null}
          </Sequence>
        );
        from += frames;
        return seq;
      })}
      <Sequence from={from} durationInFrames={props.outroFrames}>
        <Outro handle={props.handle} website={props.website} />
        {props.sfx ? (
          <Audio src={staticFile("sfx/ding.wav")} volume={0.9} />
        ) : null}
      </Sequence>
      {props.music ? (
        <Audio src={staticFile(props.music)} volume={0.35} />
      ) : null}
    </AbsoluteFill>
  );
};
