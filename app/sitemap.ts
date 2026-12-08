import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/blog";
import { LANDINGS } from "@/lib/landing-pages";
import { BLOG_CATEGORIES, INDUSTRIES, SITE } from "@/lib/site";

/** Date of the last real content update to the site's pages. Bump it when page content changes. */
const PAGES_UPDATED = "2026-12-09";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE.url}${path}`,
    lastModified: PAGES_UPDATED,
    changeFrequency,
    priority,
  });
  // Each language version lists the other as an hreflang alternate.
  const bilingual = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => {
    const languages = { en: `${SITE.url}${path || "/"}`, ar: `${SITE.url}/ar${path}`, "x-default": `${SITE.url}${path || "/"}` };
    return [
      { ...page(path, priority, changeFrequency), alternates: { languages } },
      { ...page(`/ar${path}`, priority - 0.1, changeFrequency), alternates: { languages } },
    ];
  };
  return [
    ...bilingual("", 1, "weekly"),
    ...bilingual("/services", 0.9),
    ...bilingual("/contact", 0.7),
    ...bilingual("/ai-digital", 0.9),
    ...bilingual("/technologies", 0.8),
    page("/website-plans", 0.9),
    page("/web-apps", 0.9),
    page("/website-audit", 0.9),
    ...LANDINGS.map((l) => page(`/${l.slug}`, 0.85)),
    page("/works", 0.8),
    page("/industries", 0.8),
    page("/about", 0.7),
    page("/blog", 0.8, "weekly"),
    ...INDUSTRIES.map((i) => page(`/industries/${i.slug}`, 0.7)),
    ...BLOG_CATEGORIES.map((c) => page(`/blog/category/${c.slug}`, 0.5, "weekly")),
    ...ARTICLES.map((a) => ({ ...page(`/blog/${a.slug}`, 0.6), lastModified: a.updated ?? a.date })),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
