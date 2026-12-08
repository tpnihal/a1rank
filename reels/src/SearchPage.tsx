import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { mont } from "./fonts";

/* A generic dark search-results page (no real brand marks) used to show ranking in the website ad. */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BLUE = "#8AB4F8";
const GREEN = "#1FBF5B";

const Bar: React.FC<{ query: string; top: number; chars?: number }> = ({ query, top, chars }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top, height: 96, borderRadius: 50, background: "#1b2130", border: "2px solid rgba(255,255,255,.16)", display: "flex", alignItems: "center", gap: 22, padding: "0 34px", boxSizing: "border-box" }}>
    <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#9aa4b8" strokeWidth={2.6} strokeLinecap="round"><circle cx={10.5} cy={10.5} r={6.5} /><path d="M16 16l5 5" /></svg>
    <div style={{ fontFamily: mont, fontWeight: 600, fontSize: 40, color: "#e8ecf4", whiteSpace: "nowrap" }}>{chars === undefined ? query : query.slice(0, chars)}</div>
  </div>
);

const Result: React.FC<{ top: number; w?: number; dim?: number }> = ({ top, w = 0.8, dim = 1 }) => (
  <div style={{ position: "absolute", left: 70, right: 70, top, opacity: dim }}>
    <div style={{ height: 18, width: 300, borderRadius: 9, background: "rgba(255,255,255,.28)" }} />
    <div style={{ height: 34, width: `${w * 100}%`, borderRadius: 12, background: BLUE, opacity: 0.75, marginTop: 18 }} />
    <div style={{ height: 16, width: "92%", borderRadius: 8, background: "rgba(255,255,255,.18)", marginTop: 20 }} />
    <div style={{ height: 16, width: "70%", borderRadius: 8, background: "rgba(255,255,255,.18)", marginTop: 12 }} />
  </div>
);

const Yours: React.FC<{ top: number; good?: number; tag: string }> = ({ top, good = 0, tag }) => (
  <div style={{ position: "absolute", left: 44, right: 44, top, height: 168, borderRadius: 30, background: good > 0.5 ? "rgba(31,191,91,.16)" : "rgba(240,70,81,.14)", border: `3px solid ${good > 0.5 ? GREEN : "#F04651"}`, boxShadow: good > 0.5 ? `0 0 ${60 * good}px rgba(31,191,91,.45)` : "0 20px 50px rgba(0,0,0,.5)", padding: "26px 30px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <div>
      <div style={{ fontFamily: mont, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,.7)" }}>yourbusiness.ae</div>
      <div style={{ fontFamily: mont, fontWeight: 800, fontSize: 50, letterSpacing: -1, color: "#fff", marginTop: 6 }}>Your website</div>
    </div>
    <div style={{ fontFamily: mont, fontWeight: 900, fontSize: 44, color: "#fff", background: good > 0.5 ? GREEN : "#F04651", borderRadius: 22, padding: "14px 26px", whiteSpace: "nowrap" }}>{tag}</div>
  </div>
);

/* Hook: scrolling down to page 20, where "your website" is hiding. */
export const SearchBuried: React.FC = () => {
  const fr = useCurrentFrame();
  const scroll = interpolate(fr, [0, 16], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const y = (1 - scroll) * 1500;
  const pop = spring({ frame: fr - 15, fps: 30, config: { damping: 11, stiffness: 220 } });
  const pages = ["17", "18", "19", "20"];
  return (
    <AbsoluteFill style={{ background: "#0B0F1A" }}>
      <Bar query="best shop near me" top={250} />
      <div style={{ position: "absolute", inset: 0, top: 380, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: y - 1500, filter: `blur(${(1 - scroll) * 10}px)` }}>
          {[0, 1, 2, 3, 4, 5, 6].map((k) => <Result key={k} top={k * 215} w={0.6 + ((k * 37) % 30) / 100} dim={0.55} />)}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: y }}>
          <Result top={30} w={0.72} dim={0.5} />
          <Result top={245} w={0.84} dim={0.5} />
          <div style={{ transform: `scale(${0.94 + pop * 0.06})` }}><Yours top={470} tag="Page 20" /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", gap: 22 }}>
            {pages.map((p) => (
              <div key={p} style={{ width: 92, height: 92, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mont, fontWeight: 800, fontSize: 40, color: p === "20" ? "#fff" : "rgba(255,255,255,.5)", background: p === "20" ? "#F04651" : "rgba(255,255,255,.08)", transform: p === "20" ? `scale(${0.8 + pop * 0.35})` : undefined }}>{p}</div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* SEO scene background: "your website" climbs from the bottom of the results to the top. */
export const SearchClimb: React.FC<{ start?: number }> = ({ start = 24 }) => {
  const fr = useCurrentFrame();
  const typed = Math.round(interpolate(fr, [2, 20], [0, 24], clamp));
  const climb = spring({ frame: fr - start, fps: 30, config: { damping: 17, stiffness: 70 } });
  const top = interpolate(climb, [0, 1], [1560, 178]);
  const slots = [1150, 1360, 1570, 1780];
  return (
    <AbsoluteFill style={{ background: "#0B0F1A" }}>
      <Bar query="best shop near me in Dubai" top={52} chars={typed} />
      <AbsoluteFill style={{ opacity: 0.2 }}>
        {[400, 615, 830].map((t, k) => <Result key={t} top={t} w={0.6 + k * 0.1} />)}
      </AbsoluteFill>
      {slots.map((t, k) => <Result key={t} top={t + (k >= 2 ? 0 : 0)} w={0.62 + ((k * 23) % 28) / 100} dim={0.5} />)}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,15,26,0) 55%, rgba(11,15,26,.75) 100%)" }} />
      <Yours top={top} good={climb} tag={climb > 0.5 ? "Page 1" : "Page 20"} />
    </AbsoluteFill>
  );
};
