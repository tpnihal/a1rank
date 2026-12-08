import { EidEtihadReel, eidDuration } from "./EidEtihadReel";
import { A1EidEtihadReel, a1EidDuration } from "./A1EidEtihadReel";
import { NoWebsiteReel, noWebsiteDuration } from "./NoWebsiteReel";
import { NoWebsiteReelV2, noWebsiteV2Duration } from "./NoWebsiteReelV2";
import { Ad799Reel, ad799Duration } from "./Ad799Reel";
import { Ad799V2, ad799V2Duration } from "./Ad799V2";
import { Ad799V3, ad799V3Duration } from "./Ad799V3";
import { Smm999Reel, smm999Duration } from "./Smm999Reel";
import { Ad799V4, ad799V4Duration } from "./Ad799V4";
import { Ad799V5, ad799V5Duration } from "./Ad799V5";
import { Ad799V6, ad799V6Duration } from "./Ad799V6";
import { UiKitDemo } from "./UiKitDemo";
import { JobHuntReel, jobHuntDuration } from "./JobHuntReel";
import { PresenterWebReel, presenterWebDuration } from "./PresenterWebReel";
import { PageSpeedReel, pageSpeedDuration } from "./PageSpeedReel";
import { PageSpeedReelV3, pageSpeedV3Duration } from "./PageSpeedReelV3";
import { PageSpeedReelV4, pageSpeedV4Duration } from "./PageSpeedReelV4";
import { PageSpeedReelV5, pageSpeedV5Duration } from "./PageSpeedReelV5";
import React from "react";
import { Composition } from "remotion";
import { brand } from "./brand";
import {
  KineticWordsReel,
  KineticWordsReelProps,
  reelDuration,
} from "./KineticWordsReel";
import { GbpReel, gbpDuration } from "./GbpReel";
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

// Expert tips reel: insider checks that senior marketers make (educational, no invented stats)
const tipsProps: PromoReelProps = {
  handle: brand.handle,
  website: brand.website,
  music: "music/a1-upbeat-corporate.mp3",
  scenes: [
    { type: "hook", pre: "Your ad money is", big: "LEAKING." },
    { type: "statement", kicker: "6 checks senior marketers do", big: "before spending more", theme: "dark" },
    { type: "tip", n: 1, tag: "GOOGLE ADS", headline: "Add negative keywords", detail: "Open the search terms report every week and block searches that never buy." },
    { type: "tip", n: 2, tag: "GOOGLE ADS", headline: "Track leads, not clicks", detail: "Count calls and form leads as conversions so Google bids for real customers.", theme: "dark" },
    { type: "tip", n: 3, tag: "META ADS", headline: "Creative is your targeting", detail: "Go broad, test 3 to 5 new creatives and refresh them before people tire of them." },
    { type: "tip", n: 4, tag: "META ADS", headline: "Pixel plus Conversions API", detail: "Send events from your server too, or Meta misses many of your sales.", theme: "dark" },
    { type: "tip", n: 5, tag: "SEO", headline: "Speed is a ranking signal", detail: "Google rates the largest element loading within 2.5 seconds as good.", metric: "LCP < 2.5 s" },
    { type: "tip", n: 6, tag: "SEO", headline: "One page, one intent", detail: "Each page answers one search, with internal links from your strongest pages.", theme: "dark" },
    { type: "cta", lead: "Free website audit on a1rank.com", action: "Comment", keyword: "AUDIT", theme: "coral" },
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
    <Composition
      id="A1AdsSeoTipsReel"
      component={PromoReel}
      durationInFrames={promoDuration(tipsProps)}
      defaultProps={tipsProps}
      calculateMetadata={({ props }) => ({ durationInFrames: promoDuration(props) })}
      {...reel}
    />
    <Composition id="A1GbpReel" component={GbpReel} durationInFrames={gbpDuration} {...reel} />
    <Composition id="A1EidEtihad" component={A1EidEtihadReel} durationInFrames={a1EidDuration} {...reel} />
    <Composition id="AmeratEidEtihad" component={EidEtihadReel} durationInFrames={eidDuration} {...reel} />
      <Composition id="A1NoWebsiteReel" component={NoWebsiteReel} durationInFrames={noWebsiteDuration} {...reel} />
    <Composition id="A1NoWebsiteReelV2" component={NoWebsiteReelV2} durationInFrames={noWebsiteV2Duration} {...reel} />
    <Composition id="A1Ad799" component={Ad799Reel} durationInFrames={ad799Duration} {...reel} />
    <Composition id="A1Ad799V4" component={Ad799V4} durationInFrames={ad799V4Duration} {...reel} />
    <Composition id="A1Ad799V5" component={Ad799V5} durationInFrames={ad799V5Duration} {...reel} />
    <Composition id="A1JobHunt" component={JobHuntReel} durationInFrames={jobHuntDuration} {...reel} />
    <Composition id="A1PresenterWeb" component={PresenterWebReel} durationInFrames={presenterWebDuration} {...reel} />
    <Composition id="A1PageSpeedV5" component={PageSpeedReelV5} durationInFrames={pageSpeedV5Duration} {...reel} />
    <Composition id="A1PageSpeedV4" component={PageSpeedReelV4} durationInFrames={pageSpeedV4Duration} {...reel} />
    <Composition id="A1PageSpeedV3" component={PageSpeedReelV3} durationInFrames={pageSpeedV3Duration} {...reel} />
    <Composition id="A1PageSpeed" component={PageSpeedReel} durationInFrames={pageSpeedDuration} {...reel} />
    <Composition id="A1Ad799V6" component={Ad799V6} durationInFrames={ad799V6Duration} {...reel} />
    <Composition id="A1Smm999Hook" component={Smm999Reel} defaultProps={{ hookVideo: true }} durationInFrames={smm999Duration} {...reel} />
    <Composition id="A1Smm999" component={Smm999Reel} durationInFrames={smm999Duration} {...reel} />
    <Composition id="A1Ad799V3" component={Ad799V3} durationInFrames={ad799V3Duration} {...reel} />
    <Composition id="A1Ad799V2" component={Ad799V2} durationInFrames={ad799V2Duration} {...reel} />
    <Composition id="A1UiKitDemo" component={UiKitDemo} durationInFrames={120} {...reel} />
  </>
);
