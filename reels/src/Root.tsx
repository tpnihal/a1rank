import React from "react";
import { Composition } from "remotion";
import { brand } from "./brand";
import {
  KineticWordsReel,
  KineticWordsReelProps,
  reelDuration,
} from "./KineticWordsReel";

const base = {
  framesPerWord: 24,
  outroFrames: 75,
  handle: brand.handle,
  website: brand.website,
  sfx: true,
};

// Blank template: duplicate this and change the words for each new reel.
const templateProps: KineticWordsReelProps = {
  ...base,
  words: [
    { text: "your", theme: "light" },
    { text: "words", theme: "dark" },
    { text: "here.", theme: "coral" },
  ],
};

// Sample reel in the style of the reference video
const sampleProps: KineticWordsReelProps = {
  ...base,
  words: [
    { text: "stop", theme: "light" },
    { text: "posting", theme: "light" },
    { text: "random.", theme: "dark" },
    { text: "start", theme: "dark" },
    { text: "ranking", theme: "coral" },
    { text: "#1.", theme: "coral", frames: 36 },
    { text: "Dubai.", theme: "dark" },
  ],
};

const reel = { fps: 30, width: 1080, height: 1920 };

export const Root: React.FC = () => (
  <>
    <Composition
      id="A1KineticTemplate"
      component={KineticWordsReel}
      durationInFrames={reelDuration(templateProps)}
      defaultProps={templateProps}
      calculateMetadata={({ props }) => ({ durationInFrames: reelDuration(props) })}
      {...reel}
    />
    <Composition
      id="A1SampleReel"
      component={KineticWordsReel}
      durationInFrames={reelDuration(sampleProps)}
      defaultProps={sampleProps}
      calculateMetadata={({ props }) => ({ durationInFrames: reelDuration(props) })}
      {...reel}
    />
  </>
);
