import React from "react";
import { Composition } from "remotion";
import { brand } from "./brand";
import {
  KineticWordsReel,
  KineticWordsReelProps,
  reelDuration,
} from "./KineticWordsReel";
import { PromoReel, PromoReelProps, promoDuration } from "./PromoReel";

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

// Promo reel: content comes from the real offers on a1rank.com (lib/site.ts)
const websitePlanProps: PromoReelProps = {
  handle: brand.handle,
  website: brand.website,
  music: "music/a1-upbeat-corporate.mp3",
  scenes: [
    { type: "hook", pre: "Your business is", big: "INVISIBLE." },
    {
      type: "statement",
      kicker: "It's not your product.",
      big: "It's your website",
      note: "If Google can't find you, your customers can't either.",
    },
    {
      type: "list",
      lead: "We build",
      items: ["Landing pages", "Business websites", "SEO websites", "Online stores", "Web apps"],
    },
    {
      type: "price",
      label: "Business website · 3 to 5 pages",
      price: 1299,
      currency: "AED",
      note: "One-time",
      chips: ["Custom design", "Fast on mobile", "On-page SEO", "WhatsApp button"],
    },
    { type: "cta", lead: "Ready to get found on Google?", action: "Comment", keyword: "WEBSITE", theme: "coral" },
  ],
};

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
    <Composition
      id="A1WebsitePlanReel"
      component={PromoReel}
      durationInFrames={promoDuration(websitePlanProps)}
      defaultProps={websitePlanProps}
      calculateMetadata={({ props }) => ({ durationInFrames: promoDuration(props) })}
      {...reel}
    />
  </>
);
