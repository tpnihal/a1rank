import { SITE } from "@/lib/site";

/** Pages that have an Arabic version. English path ("" is the home page) -> Arabic path. */
export const AR_PAGES = ["", "/services", "/contact", "/ai-digital", "/technologies"] as const;

const normal = (p: string) => (p === "/" ? "" : p.replace(/\/$/, ""));

export const hasArabic = (enPath: string) => (AR_PAGES as readonly string[]).includes(normal(enPath));

/** Metadata `alternates` for an English page that has an Arabic twin (canonical + hreflang). */
export function pageAlternates(enPath: string) {
  const p = normal(enPath);
  return {
    canonical: p || "/",
    languages: { en: p || "/", ar: `/ar${p}`, "x-default": p || "/" },
  };
}

/** Same, for the Arabic page. */
export function arAlternates(enPath: string) {
  const p = normal(enPath);
  return {
    canonical: `/ar${p}`,
    languages: { en: p || "/", ar: `/ar${p}`, "x-default": p || "/" },
  };
}

/** Where the language switcher should go from the current URL path. */
export function switchTarget(pathname: string): { lang: "en" | "ar"; href: string } {
  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    const en = normal(pathname.slice(3));
    return { lang: "en", href: en || "/" };
  }
  const p = normal(pathname);
  return { lang: "ar", href: hasArabic(p) ? `/ar${p}` : "/ar" };
}

export const AR_SITE = { ...SITE, name: "إيه وان رانك", tagline: "نمِّ أعمالك بذكاء. تصدّر النتائج." };
