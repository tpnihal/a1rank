// Realistic platform UI mock-ups for reels: Google Business Profile, Google Maps local pack,
// Google Search ad, Instagram post and Instagram profile header.
// Built in code (sharp at any size, animatable), filled with REAL photos from public/images.
// They look like the real apps but use no official logo files: generic glyphs only.
// All business names, ratings and numbers you pass must be clearly example data or real A1 Rank data.
import React from "react";
import { Img, staticFile } from "remotion";

export const uiFont = 'Roboto, Inter, "Helvetica Neue", Arial, sans-serif';
const G = { blue: "#1A73E8", text: "#202124", grey: "#5F6368", line: "#DADCE0", star: "#FBBC04", green: "#188038", red: "#D93025" };
const IG = { text: "#0F1419", grey: "#737373", line: "#DBDBDB", blue: "#0095F6" };

const src = (p: string) => (p.startsWith("http") ? p : staticFile(p));

export const Stars: React.FC<{ value: number; size?: number; fill?: number }> = ({ value, size = 26, fill = 1 }) => (
  <span style={{ display: "inline-flex", gap: size * 0.08 }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const f = Math.max(0, Math.min(1, value * fill - i));
      return (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24">
          <defs>
            <linearGradient id={`s${i}-${Math.round(f * 100)}`}>
              <stop offset={f} stopColor={G.star} />
              <stop offset={f} stopColor="#E0E0E0" />
            </linearGradient>
          </defs>
          <path fill={`url(#s${i}-${Math.round(f * 100)})`} d="M12 2.5l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.4 5.9 20.9l1.5-6.8L2.2 9.5l6.9-.7z" />
        </svg>
      );
    })}
  </span>
);

const Icon: React.FC<{ d: string; size?: number; color?: string; stroke?: boolean }> = ({ d, size = 34, color = G.blue, stroke }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke ? "none" : color} stroke={stroke ? color : "none"} strokeWidth={stroke ? 2 : 0} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const ICON = {
  call: "M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z",
  dir: "M21.7 11.3l-9-9a1 1 0 00-1.4 0l-9 9a1 1 0 000 1.4l9 9a1 1 0 001.4 0l9-9a1 1 0 000-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 011-1h5V7.5l3.5 3.5z",
  web: "M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 6h-2.9a15.7 15.7 0 00-1.4-3.6A8 8 0 0118.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.4 1.1-2.8 1.9-4zM4.3 14a8 8 0 010-4h3.4a16.5 16.5 0 000 4zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 015.1 16zM8 8H5.1a8 8 0 014.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.4-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 010-4h4.6a14.7 14.7 0 010 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 01-4.3 3.6zm1.7-5.6a16.5 16.5 0 000-4h3.4a8 8 0 010 4z",
  save: "M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z",
  pin: "M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z",
  search: "M15.5 14h-.8l-.3-.3A6.5 6.5 0 1014 15.5l.3.3v.8l5 5 1.5-1.5zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z",
  heart: "M12 21s-7.5-4.6-9.5-9.3C1 8.2 3.3 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.7 0 6 3.7 4.5 7.2C19.5 16.4 12 21 12 21z",
  comment: "M20.7 16.5A9 9 0 1012 21a9 9 0 004.5-1.2L21 21z",
  share: "M22 3L9.2 10.1M22 3l-7 18-3.8-8.9L2 8.3z",
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z",
};

/* ---------- Google Business Profile panel (as on Google Search / Maps) ---------- */
export type GbpCardProps = {
  name: string;
  category: string;
  rating: number;
  reviews: number;
  photos: string[]; // 1 to 3 image paths in public/ (or https URLs)
  open?: string; // "Open · Closes 9 PM"
  address?: string; // area only, never a fake street address
  /** 0..1 animation drivers */
  starFill?: number;
  width?: number;
  highlight?: "category" | "photos" | "reviews" | null;
};
export const GbpCard: React.FC<GbpCardProps> = ({ name, category, rating, reviews, photos, open = "Open · Closes 9 PM", address, starFill = 1, width = 900, highlight = null }) => {
  const s = width / 900;
  const ring = (k: GbpCardProps["highlight"]) => (highlight === k ? { boxShadow: `0 0 0 ${6 * s}px #F04651`, borderRadius: 14 * s } : {});
  return (
    <div style={{ width, background: "#fff", borderRadius: 28 * s, overflow: "hidden", fontFamily: uiFont, color: G.text, boxShadow: "0 30px 80px rgba(0,0,0,.25)" }}>
      <div style={{ display: "grid", gridTemplateColumns: photos.length > 1 ? "2fr 1fr" : "1fr", gridTemplateRows: "1fr 1fr", gap: 4 * s, height: 380 * s, ...ring("photos") }}>
        {photos.slice(0, 3).map((p, i) => (
          <Img key={i} src={src(p)} style={{ width: "100%", height: "100%", objectFit: "cover", gridRow: i === 0 ? "1 / span 2" : undefined }} />
        ))}
      </div>
      <div style={{ padding: `${30 * s}px ${36 * s}px ${34 * s}px` }}>
        <div style={{ fontSize: 50 * s, fontWeight: 500, lineHeight: 1.15 }}>{name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 * s, marginTop: 10 * s, fontSize: 30 * s, color: G.grey, ...ring("reviews"), padding: highlight === "reviews" ? 6 * s : 0 }}>
          <span style={{ color: G.text }}>{rating.toFixed(1)}</span>
          <Stars value={rating} size={30 * s} fill={starFill} />
          <span>({reviews})</span>
        </div>
        <div style={{ fontSize: 30 * s, color: G.grey, marginTop: 8 * s, display: "inline-block", ...ring("category"), padding: highlight === "category" ? `${4 * s}px ${10 * s}px` : 0 }}>{category}{address ? ` · ${address}` : ""}</div>
        <div style={{ fontSize: 30 * s, marginTop: 8 * s }}>
          <span style={{ color: G.green, fontWeight: 500 }}>{open.split("·")[0]}</span>
          <span style={{ color: G.grey }}>{open.includes("·") ? ` ·${open.split("·").slice(1).join("·")}` : ""}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 * s, paddingTop: 26 * s, borderTop: `${2 * s}px solid ${G.line}` }}>
          {[["Call", ICON.call], ["Directions", ICON.dir], ["Website", ICON.web], ["Save", ICON.save]].map(([l, d]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 * s, color: G.blue, fontSize: 26 * s, fontWeight: 500 }}>
              <div style={{ width: 84 * s, height: 84 * s, borderRadius: "50%", border: `${2 * s}px solid ${G.line}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon d={d} size={38 * s} />
              </div>
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- Google Maps local pack (search bar + 3 results) ---------- */
export type LocalResult = { name: string; rating: number; reviews: number; category: string; photo: string; open?: string };
export const MapsLocalPack: React.FC<{ query: string; typed?: number; results: LocalResult[]; shown?: number; width?: number; mapImage?: string; highlightIndex?: number }> = ({ query, typed = query.length, results, shown = results.length, width = 940, mapImage, highlightIndex }) => {
  const s = width / 940;
  return (
    <div style={{ width, fontFamily: uiFont, color: G.text }}>
      <div style={{ background: "#fff", borderRadius: 60 * s, height: 110 * s, display: "flex", alignItems: "center", gap: 22 * s, padding: `0 ${36 * s}px`, boxShadow: "0 10px 30px rgba(0,0,0,.18)", fontSize: 38 * s }}>
        <Icon d={ICON.search} size={44 * s} color={G.grey} />
        <span>{query.slice(0, typed)}</span>
        <span style={{ width: 3 * s, height: 44 * s, background: G.blue, opacity: typed < query.length ? 1 : 0 }} />
      </div>
      {mapImage ? <Img src={src(mapImage)} style={{ width: "100%", height: 300 * s, objectFit: "cover", borderRadius: 24 * s, marginTop: 24 * s }} /> : null}
      <div style={{ background: "#fff", borderRadius: 28 * s, marginTop: 24 * s, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,.18)" }}>
        {results.slice(0, shown).map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 26 * s, padding: 28 * s, borderTop: i ? `${2 * s}px solid ${G.line}` : "none", background: highlightIndex === i ? "#FFF1F2" : "#fff" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 36 * s, fontWeight: 500 }}>{r.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 * s, fontSize: 28 * s, color: G.grey, marginTop: 6 * s }}>
                {r.rating.toFixed(1)} <Stars value={r.rating} size={26 * s} /> ({r.reviews})
              </div>
              <div style={{ fontSize: 28 * s, color: G.grey, marginTop: 4 * s }}>{r.category}</div>
              <div style={{ fontSize: 28 * s, color: G.green, marginTop: 4 * s }}>{r.open ?? "Open"}</div>
            </div>
            <Img src={src(r.photo)} style={{ width: 200 * s, height: 200 * s, borderRadius: 18 * s, objectFit: "cover" }} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------- Google Search ad ---------- */
export const GoogleSearchAd: React.FC<{ domain: string; headline: string; description: string; width?: number; brandImage?: string }> = ({ domain, headline, description, width = 940, brandImage }) => {
  const s = width / 940;
  return (
    <div style={{ width, background: "#fff", borderRadius: 26 * s, padding: 40 * s, fontFamily: uiFont, boxShadow: "0 20px 60px rgba(0,0,0,.18)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 * s }}>
        <div style={{ width: 60 * s, height: 60 * s, borderRadius: "50%", background: "#F1F3F4", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {brandImage ? <Img src={src(brandImage)} style={{ width: "70%" }} /> : null}
        </div>
        <div>
          <div style={{ fontSize: 26 * s, fontWeight: 700, color: G.text }}>Sponsored</div>
          <div style={{ fontSize: 28 * s, color: G.grey }}>{domain}</div>
        </div>
      </div>
      <div style={{ fontSize: 44 * s, color: "#1A0DAB", marginTop: 18 * s, lineHeight: 1.25 }}>{headline}</div>
      <div style={{ fontSize: 30 * s, color: "#4D5156", marginTop: 12 * s, lineHeight: 1.45 }}>{description}</div>
    </div>
  );
};

/* ---------- Instagram post (feed) ---------- */
export type InstaPostProps = {
  handle: string;
  avatar: string;
  image: string;
  likes: number;
  caption: string;
  location?: string;
  liked?: boolean;
  /** 0..1: heart burst on double tap */
  burst?: number;
  width?: number;
  sponsored?: boolean;
  dark?: boolean;
};
export const InstaPost: React.FC<InstaPostProps> = ({ handle, avatar, image, likes, caption, location, liked, burst = 0, width = 940, sponsored, dark }) => {
  const s = width / 940;
  const fg = dark ? "#F5F5F5" : IG.text;
  return (
    <div style={{ width, background: dark ? "#000" : "#fff", fontFamily: uiFont, color: fg, borderRadius: 24 * s, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.3)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 * s, padding: `${22 * s}px ${26 * s}px` }}>
        <div style={{ padding: 4 * s, borderRadius: "50%", background: "conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)" }}>
          <Img src={src(avatar)} style={{ width: 72 * s, height: 72 * s, borderRadius: "50%", objectFit: "cover", border: `${4 * s}px solid ${dark ? "#000" : "#fff"}`, display: "block", background: "#fff" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 30 * s, fontWeight: 600 }}>{handle}</div>
          <div style={{ fontSize: 24 * s, color: IG.grey }}>{sponsored ? "Sponsored" : location ?? ""}</div>
        </div>
        <div style={{ fontSize: 40 * s, letterSpacing: 2 * s, color: fg }}>•••</div>
      </div>
      <div style={{ position: "relative", width: "100%", height: width * 1.25 }}>
        <Img src={src(image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {burst > 0 ? (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: burst < 0.8 ? 1 : (1 - burst) * 5 }}>
            <div style={{ transform: `scale(${0.4 + Math.min(burst * 3, 1) * 0.8})` }}>
              <Icon d={ICON.heart} size={260 * s} color="#fff" />
            </div>
          </div>
        ) : null}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 30 * s, padding: `${22 * s}px ${26 * s}px ${8 * s}px` }}>
        <Icon d={ICON.heart} size={52 * s} color={liked ? "#FF3040" : fg} stroke={!liked} />
        <Icon d={ICON.comment} size={50 * s} color={fg} stroke />
        <Icon d={ICON.share} size={48 * s} color={fg} stroke />
        <div style={{ flex: 1 }} />
        <Icon d={ICON.bookmark} size={50 * s} color={fg} stroke />
      </div>
      <div style={{ padding: `${6 * s}px ${26 * s}px ${30 * s}px`, fontSize: 28 * s, lineHeight: 1.4 }}>
        <div style={{ fontWeight: 600 }}>{likes.toLocaleString("en-US")} likes</div>
        <div>
          <b style={{ fontWeight: 600 }}>{handle}</b> {caption}
        </div>
      </div>
    </div>
  );
};

/* ---------- Instagram profile header ---------- */
export const InstaProfile: React.FC<{ handle: string; name: string; bio: string; avatar: string; posts: number; followers: string; following: number; grid: string[]; width?: number }> = ({ handle, name, bio, avatar, posts, followers, following, grid, width = 940 }) => {
  const s = width / 940;
  return (
    <div style={{ width, background: "#fff", fontFamily: uiFont, color: IG.text, borderRadius: 24 * s, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.3)" }}>
      <div style={{ fontSize: 38 * s, fontWeight: 700, padding: `${26 * s}px ${30 * s}px` }}>{handle}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 40 * s, padding: `0 ${30 * s}px` }}>
        <Img src={src(avatar)} style={{ width: 170 * s, height: 170 * s, borderRadius: "50%", objectFit: "cover", background: "#fff", border: `${2 * s}px solid ${IG.line}` }} />
        {[[posts, "posts"], [followers, "followers"], [following, "following"]].map(([n, l]) => (
          <div key={String(l)} style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontSize: 36 * s, fontWeight: 700 }}>{n}</div>
            <div style={{ fontSize: 26 * s }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: `${20 * s}px ${30 * s}px`, fontSize: 28 * s, lineHeight: 1.4 }}>
        <div style={{ fontWeight: 600 }}>{name}</div>
        <div style={{ whiteSpace: "pre-line" }}>{bio}</div>
      </div>
      <div style={{ display: "flex", gap: 14 * s, padding: `0 ${30 * s}px ${24 * s}px` }}>
        <div style={{ flex: 1, background: IG.blue, color: "#fff", borderRadius: 14 * s, textAlign: "center", padding: 16 * s, fontSize: 28 * s, fontWeight: 600 }}>Follow</div>
        <div style={{ flex: 1, background: "#EFEFEF", borderRadius: 14 * s, textAlign: "center", padding: 16 * s, fontSize: 28 * s, fontWeight: 600 }}>Message</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 * s }}>
        {grid.slice(0, 6).map((g, i) => (
          <Img key={i} src={src(g)} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} />
        ))}
      </div>
    </div>
  );
};

/* ---------- Phone frame: put any UI or screenshot inside a realistic phone ---------- */
export const Phone: React.FC<{ width?: number; children: React.ReactNode; dark?: boolean }> = ({ width = 760, children, dark }) => {
  const s = width / 760;
  return (
    <div style={{ width, height: width * 2.08, borderRadius: 110 * s, background: "#111", padding: 22 * s, boxShadow: "0 60px 120px rgba(0,0,0,.45), inset 0 0 0 4px #333" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 90 * s, overflow: "hidden", background: dark ? "#000" : "#F2F2F2", position: "relative" }}>
        <div style={{ position: "absolute", top: 22 * s, left: "50%", transform: "translateX(-50%)", width: 200 * s, height: 56 * s, borderRadius: 40 * s, background: "#000", zIndex: 5 }} />
        <div style={{ paddingTop: 110 * s, height: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>{children}</div>
      </div>
    </div>
  );
};
