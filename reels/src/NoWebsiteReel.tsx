import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "./brand";
import { body, display } from "./fonts";
import { InstaProfile, Phone, uiFont } from "./ui/PlatformUI";
import { Bg, Cta, Exit, Hook, Outro, Sfx, Statement, center, useEnter } from "./PromoReel";

// Reel for Dubai business owners who only run Instagram and still have no website.
// Plans and prices are the real a1rank.com website plans.
const P = "images/stock/";
const OUTRO = 54;

const hook = { type: "hook", pre: "Your business lives on", big: "INSTAGRAM?" } as const;
const stmt = { type: "statement", kicker: "Instagram is rented space.", big: "Own your website", theme: "dark" } as const;
const cta = { type: "cta", lead: "Get your website live", action: "Comment", keyword: "WEBSITE", theme: "coral" } as const;

const PLANS = [
  { name: "Landing page", note: "For startups", price: "699" },
  { name: "Business website", note: "3 to 5 pages", price: "1,299", rec: true },
  { name: "SEO website", note: "20 pages, multi-level", price: "1,999" },
  { name: "Online store", note: "Ecommerce + custom features", price: "2,999" },
];

const F = { hook: 66, profile: 84, chat: 102, stmt: 66, plans: 130, cta: 78 };
const starts = (() => {
  let t = 0;
  const o: Record<string, number> = {};
  for (const k of Object.keys(F) as (keyof typeof F)[]) {
    o[k] = t;
    t += F[k];
  }
  return o;
})();
export const noWebsiteDuration = Object.values(F).reduce((a, b) => a + b, 0) + OUTRO;

const ProfileScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const up = spring({ frame: f, fps, config: { damping: 16, stiffness: 150 } });
  const t = useEnter(10);
  return (
    <AbsoluteFill style={{ ...center, justifyContent: "flex-start", paddingTop: 170 }}>
      <div style={{ ...t.style, fontFamily: body, fontWeight: 700, fontSize: 60, color: brand.black, marginBottom: 40, lineHeight: 1.15 }}>
        Great photos. <span style={{ color: brand.coral }}>Great content.</span>
      </div>
      <div style={{ transform: `translateY(${(1 - up) * 700}px) rotate(${(1 - up) * 4}deg)` }}>
        <Phone width={780}>
          <InstaProfile
            width={730}
            handle="luna.cafe.dubai"
            name="Luna Café · Dubai"
            bio={"Coffee, brunch & desserts ☕\nDM to order · Dubai, UAE"}
            avatar={P + "restaurant-interior.jpg"}
            posts={248}
            followers="12.4K"
            following={310}
            grid={[P + "restaurant-dining.jpg", P + "restaurant-interior.jpg", P + "beauty-hair.jpg", P + "restaurant-dining.jpg", P + "restaurant-interior.jpg", P + "retail-store.jpg"]}
          />
        </Phone>
      </div>
      <Sfx name="whoosh" at={0} volume={0.7} />
      <Sfx name="pop" at={14} volume={0.6} />
    </AbsoluteFill>
  );
};

const MSGS = [
  { me: false, t: "Hi! Do you have a website?", at: 6 },
  { me: false, t: "Where can I see your menu & prices?", at: 30 },
  { me: false, t: "I couldn't find you on Google 😕", at: 56 },
];
const ChatScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seen = interpolate(f, [80, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ ...center, justifyContent: "flex-start", paddingTop: 150 }}>
      <Phone width={780} dark>
        <div style={{ width: "100%", height: "100%", background: "#000", fontFamily: uiFont, color: "#fff", padding: "0 34px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "10px 0 26px", borderBottom: "1px solid #262626" }}>
            <div style={{ width: 74, height: 74, borderRadius: "50%", background: brand.gradient }} />
            <div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>potential.customer</div>
              <div style={{ fontSize: 24, color: "#a8a8a8" }}>Active now</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26, marginTop: 50 }}>
            {MSGS.map((m, i) => {
              const p = spring({ frame: f - m.at, fps, config: { damping: 13, stiffness: 220 } });
              return (
                <div key={i} style={{ opacity: p, transform: `scale(${0.7 + p * 0.3}) translateY(${(1 - p) * 30}px)`, transformOrigin: "left bottom", background: "#262626", borderRadius: 40, padding: "24px 34px", fontSize: 36, maxWidth: 560, lineHeight: 1.3 }}>
                  {m.t}
                </div>
              );
            })}
            <div style={{ opacity: seen, alignSelf: "flex-end", fontSize: 26, color: "#a8a8a8", marginTop: 10 }}>Seen · no reply 😬</div>
          </div>
        </div>
      </Phone>
      {MSGS.map((m, i) => (
        <Sfx key={i} name="notify" at={m.at} volume={0.5} />
      ))}
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="tick" at={84} volume={0.5} />
    </AbsoluteFill>
  );
};

const PlansScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const head = useEnter(0);
  return (
    <AbsoluteFill style={{ ...center, justifyContent: "flex-start", paddingTop: 170, padding: "300px 70px 0" }}>
      <div style={{ ...head.style, fontFamily: body, fontWeight: 800, fontSize: 64, color: brand.black, marginBottom: 14 }}>
        A1 Rank <span style={{ color: brand.coral }}>website plans</span>
      </div>
      <div style={{ ...head.style, fontFamily: body, fontSize: 34, color: brand.black, opacity: 0.6, marginBottom: 44 }}>Prices in AED</div>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
        {PLANS.map((p, i) => {
          const at = 12 + i * 20;
          const s = spring({ frame: f - at, fps, config: { damping: 12, stiffness: 200 } });
          return (
            <div key={p.name} style={{ opacity: s, transform: `translateX(${(1 - s) * 260}px) scale(${p.rec ? 1 + Math.sin(f / 6) * 0.008 : 1})`, background: p.rec ? brand.gradient : brand.white, color: p.rec ? brand.white : brand.black, borderRadius: 36, padding: "34px 44px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: p.rec ? "0 30px 70px rgba(236,37,99,.4)" : "0 14px 40px rgba(0,0,0,.08)", position: "relative" }}>
              {p.rec ? (
                <div style={{ position: "absolute", top: -22, left: 40, background: brand.black, color: brand.white, fontFamily: body, fontWeight: 800, fontSize: 24, letterSpacing: 3, padding: "8px 22px", borderRadius: 999 }}>RECOMMENDED</div>
              ) : null}
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: body, fontWeight: 800, fontSize: 46 }}>{p.name}</div>
                <div style={{ fontFamily: body, fontSize: 28, opacity: 0.75 }}>{p.note}</div>
              </div>
              <div style={{ fontFamily: display, fontSize: 84, letterSpacing: 1, textAlign: "right", lineHeight: 1 }}>
                <span style={{ fontSize: 30, fontFamily: body, fontWeight: 700, marginRight: 10, opacity: 0.8 }}>AED</span>
                {p.price}
              </div>
            </div>
          );
        })}
      </div>
      <Sfx name="whoosh" at={0} volume={0.6} />
      {PLANS.map((_, i) => (
        <React.Fragment key={i}>
          <Sfx name="pop" at={12 + i * 20} volume={0.65} />
          <Sfx name={i === 1 ? "impact" : "tick"} at={14 + i * 20} volume={i === 1 ? 0.7 : 0.5} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

const CtaScene: React.FC = () => {
  const w = useEnter(34, 12);
  return (
    <AbsoluteFill>
      <Cta s={cta} theme="coral" />
      <div style={{ ...w.style, position: "absolute", left: 0, right: 0, top: 1200, textAlign: "center", fontFamily: body, color: brand.white }}>
        <div style={{ fontSize: 34, fontWeight: 500, opacity: 0.9 }}>or WhatsApp us</div>
        <div style={{ display: "inline-block", marginTop: 14, background: brand.white, color: brand.coral, fontWeight: 800, fontSize: 58, padding: "16px 44px", borderRadius: 999, letterSpacing: 1 }}>
          +971 50 330 7246
        </div>
      </div>
      <Sfx name="pop" at={34} volume={0.7} />
    </AbsoluteFill>
  );
};

export const NoWebsiteReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const sc = (k: keyof typeof F, theme: "light" | "dark" | "coral", el: React.ReactNode) => (
    <Sequence from={starts[k]} durationInFrames={F[k]}>
      <Bg theme={theme} />
      <Exit frames={F[k]}>{el}</Exit>
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      {sc("hook", "dark", <Hook s={hook} theme="dark" />)}
      {sc("profile", "light", <ProfileScene />)}
      {sc("chat", "coral", <ChatScene />)}
      {sc("stmt", "dark", <Statement s={stmt} theme="dark" />)}
      {sc("plans", "light", <PlansScene />)}
      {sc("cta", "coral", <CtaScene />)}
      <Sequence from={durationInFrames - OUTRO} durationInFrames={OUTRO}>
        <Outro handle={brand.handle} website={brand.website} />
      </Sequence>
      <Audio
        src={staticFile("music/a1-upbeat-corporate.mp3")}
        volume={(fr) => interpolate(fr, [0, 10, durationInFrames - 30, durationInFrames], [0, 0.3, 0.3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
    </AbsoluteFill>
  );
};
