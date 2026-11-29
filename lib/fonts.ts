import localFont from "next/font/local";

// Fonts are bundled with the site (woff2) so the build never depends on reaching Google Fonts.
export const display = localFont({ src: "../app/fonts/bricolage-grotesque-latin-wght-normal.woff2", weight: "200 800", variable: "--font-display", display: "swap" });
export const body = localFont({ src: "../app/fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--font-body", display: "swap" });
export const mono = localFont({ src: "../app/fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--font-mono", display: "swap" });

// IBM Plex Sans Arabic (SIL OFL): a clean, modern, highly readable Arabic face. Only loaded on /ar pages.
export const arabic = localFont({
  src: [
    { path: "../app/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
});
