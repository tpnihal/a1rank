import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { OutroScene, Sfx, clamp } from "./A1EidWhiteReel";
import { Beat, Clip, FinalText, HookText, S } from "./A1EidRiseReel";

/* Voice-over version of A1EidRise: documentary narration (ElevenLabs, public/eid/vo-rise.mp3),
   cuts land on the spoken years. VO starts at VO_AT. */
const VO_AT = 9;
const t = (sec: number) => Math.round(sec * 30) + VO_AT;
const C = { morph: 0, oil: t(8.3), flag: t(12.35), metro: t(18.45), burj: t(24.85), mars: t(28.85), museum: t(32.0), fire: t(35.65), outro: t(40.3) };
export const a1EidRiseVoDuration = t(42.0) + 75;

export const A1EidRiseVoReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const len = (a: number, b: number) => b - a;
  const cuts = [C.oil, C.flag, C.metro, C.burj, C.mars, C.museum, C.fire];
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <S a={C.morph} b={C.oil}><Clip src="kling/morph.mp4" from={0} rate={5 / (len(C.morph, C.oil) / 30)} dur={len(C.morph, C.oil)} flash={false} zoom={[1.12, 1.0]} /><HookText swapAt={t(3.9)} /></S>
      <S a={C.oil} b={C.flag}><Clip src="kling/oil.mp4" from={0.6} dur={len(C.oil, C.flag)} /><Beat year="1962" small="Before the union, one big moment:" big="ABU DHABI SHIPS ITS FIRST OIL" /></S>
      <S a={C.flag} b={C.metro}><Clip src="kling/flag.mp4" from={0} rate={0.8} dur={len(C.flag, C.metro)} zoom={[1.2, 1.0]} /><Beat year="2 DEC 1971" small="Seven emirates. One flag." big="ONE NATION IS BORN" yearAt={2} /></S>
      <S a={C.metro} b={C.burj}><Clip src="kling/montage.mp4" from={0.1} rate={0.46} dur={len(C.metro, C.burj)} /><Beat year="2009" small="Dubai Metro opened at" big="9:09:09 PM ON 9.9.09" /></S>
      <S a={C.burj} b={C.mars}><Clip src="kling/montage.mp4" from={3.1} rate={0.72} dur={len(C.burj, C.mars)} /><Beat year="2010" small="Burj Khalifa, 828 metres" big="TALLEST BUILDING ON EARTH" /></S>
      <S a={C.mars} b={C.museum}><Clip src="kling/montage.mp4" from={6.1} rate={0.9} dur={len(C.mars, C.museum)} /><Beat year="2021" small="Hope Probe reaches Mars" big="FIRST ARAB MISSION TO MARS" /></S>
      <S a={C.museum} b={C.fire}><Clip src="kling/montage.mp4" from={9.1} rate={0.78} dur={len(C.museum, C.fire)} /><Beat year="2022" small="Dubai opens the" big="MUSEUM OF THE FUTURE" /></S>
      <S a={C.fire} b={C.outro}><Clip src="kling/montage.mp4" from={12.0} rate={0.62} dur={len(C.fire, C.outro)} zoom={[1.15, 1.0]} /><FinalText /></S>
      <Sequence from={C.outro}><OutroScene /></Sequence>

      {/* music bed under the voice, then lifts for the ending */}
      <Audio
        src={staticFile("eid/anthem-full.mp3")}
        volume={(f) => interpolate(f, [0, 10, C.outro, C.outro + 20, durationInFrames - 20, durationInFrames], [0, 0.17, 0.17, 0.4, 0.4, 0], clamp)}
      />
      <Sequence from={VO_AT}><Audio src={staticFile("eid/vo-rise.mp3")} volume={1} /></Sequence>
      {cuts.map((c, i) => (
        <React.Fragment key={i}>
          <Sfx name="whoosh" at={c - 3} volume={0.25} />
          <Sfx name="tick" at={c + 1} volume={0.2} />
        </React.Fragment>
      ))}
      <Sfx name="impact" at={2} volume={0.35} />
      <Sfx name="riser" at={C.flag - 45} volume={0.2} />
      <Sfx name="impact" at={C.flag} volume={0.4} />
      <Sfx name="impact" at={C.fire + 2} volume={0.3} />
      <Sfx name="swoosh" at={C.outro - 4} volume={0.3} />
      <Sfx name="logo" at={C.outro + 4} volume={0.45} />
    </AbsoluteFill>
  );
};
