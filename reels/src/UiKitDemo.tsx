import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { GbpCard, MapsLocalPack, InstaPost, GoogleSearchAd, Phone } from "./ui/PlatformUI";

const Bg: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => (
  <AbsoluteFill style={{ background: c, justifyContent: "center", alignItems: "center" }}>{children}</AbsoluteFill>
);
const P = "images/stock/";
// Preview of the realistic UI kit. Example businesses are fictional ("Bright Smile Dental").
export const UiKitDemo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={30}>
        <Bg c="#0B0B0D">
          <GbpCard name="Bright Smile Dental" category="Dental clinic" address="Al Barsha, Dubai" rating={4.9} reviews={312} photos={[P + "dental-clinic.jpg", P + "office-talk.jpg", P + "team-meeting.jpg"]} highlight="category" />
        </Bg>
      </Sequence>
      <Sequence from={30} durationInFrames={30}>
        <Bg c="#F6F1EC">
          <MapsLocalPack query="dentist near me" mapImage={P + "dubai-skyline.jpg"} highlightIndex={0} results={[
            { name: "Bright Smile Dental", rating: 4.9, reviews: 312, category: "Dental clinic · Al Barsha", photo: P + "dental-clinic.jpg" },
            { name: "Marina Dental Care", rating: 4.6, reviews: 128, category: "Dentist · Dubai Marina", photo: P + "office-talk.jpg" },
            { name: "City Dental Studio", rating: 4.4, reviews: 87, category: "Dental clinic · JLT", photo: P + "team-meeting.jpg" },
          ]} />
        </Bg>
      </Sequence>
      <Sequence from={60} durationInFrames={30}>
        <Bg c="#EC2563">
          <Phone width={820}>
            <InstaPost width={780} handle="a1rank.co" avatar="logo-mark.svg" image={P + "restaurant-interior.jpg"} likes={1284} location="Dubai, UAE" caption="Your menu deserves a website that sells." liked burst={interpolate(f - 60, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          </Phone>
        </Bg>
      </Sequence>
      <Sequence from={90} durationInFrames={30}>
        <Bg c="#0B0B0D">
          <GoogleSearchAd domain="www.a1rank.com" brandImage="logo-mark.svg" headline="Website Design Dubai | From AED 699 | A1 Rank" description="Fast, mobile-first, SEO-ready websites. Free website audit. Send an enquiry today." />
        </Bg>
      </Sequence>
    </AbsoluteFill>
  );
};
