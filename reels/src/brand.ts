// A1 Rank brand tokens (same values as the website's tailwind.config.ts)
export const brand = {
  flame: "#EF5245",
  coral: "#F04651",
  pink: "#EC2563",
  white: "#FFFFFF",
  paper: "#F8F4F5",
  black: "#0B0B0D",
  ink: "#16161A",
  gradient: "linear-gradient(135deg, #EF5245 0%, #EC2563 100%)",
  handle: "@a1rank.co",
  website: "www.a1rank.com",
} as const;

export type Theme = "light" | "dark" | "coral";

export const themes: Record<
  Theme,
  { bg: string; glow: string; text: string; accent: string }
> = {
  light: {
    bg: brand.paper,
    glow: "rgba(240,70,81,0.16)",
    text: brand.black,
    accent: brand.coral,
  },
  dark: {
    bg: brand.black,
    glow: "rgba(236,37,99,0.22)",
    text: brand.white,
    accent: brand.coral,
  },
  coral: {
    bg: brand.gradient,
    glow: "rgba(255,255,255,0.22)",
    text: brand.white,
    accent: brand.white,
  },
};
