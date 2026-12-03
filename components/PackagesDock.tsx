"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ServiceIcon } from "./Icons";

type Key = "website" | "social";

const LABELS = {
  en: { website: "Website Packages", social: "Social Media Packages", nav: "Jump to packages" },
  ar: { website: "باقات المواقع", social: "باقات السوشيال ميديا", nav: "انتقل إلى الباقات" },
} as const;

/** Where each button goes from the current page: an in-page #anchor when the section is here. */
function targets(path: string, lang: "en" | "ar"): Record<Key, string> {
  if (lang === "ar") {
    const home = path === "/ar";
    return { website: home ? "#ar-websites" : "/ar#ar-websites", social: home ? "#ar-packages" : "/ar#ar-packages" };
  }
  if (path === "") return { website: "#website-plans", social: "#packages" };
  return {
    website: path === "/website-plans" ? "#plans" : "/website-plans#plans",
    social: path === "/services" ? "#packages" : "/services#packages",
  };
}

// Two buttons pinned to the right edge on every page, so visitors see at a glance that there are
// two kinds of packages and can jump straight to either. The names slide out and back in turn.
export function PackagesDock({ lang = "en" }: { lang?: "en" | "ar" }) {
  const path = (usePathname() || "/").replace(/\/+$/, "");
  const href = targets(path, lang);
  const [active, setActive] = useState<Key | null>(null);

  useEffect(() => {
    setActive(null);
    const t = targets(path, lang);
    const seen = new Map<Element, Key>();
    (Object.keys(t) as Key[]).forEach((k) => {
      if (!t[k].startsWith("#")) return;
      const el = document.getElementById(t[k].slice(1));
      const section = el?.closest("section") ?? el;
      if (section) seen.set(section, k);
    });
    if (!seen.size) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const k = seen.get(e.target);
          if (!k) continue;
          setActive((cur) => (e.isIntersecting ? k : cur === k ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    seen.forEach((_, el) => io.observe(el));
    return () => io.disconnect();
  }, [path, lang]);

  const items: { key: Key; icon: "web" | "social" }[] = [
    { key: "website", icon: "web" },
    { key: "social", icon: "social" },
  ];

  return (
    <nav dir="ltr" aria-label={LABELS[lang].nav} className="fixed right-0 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-2">
      {items.map(({ key, icon }, i) => {
        const on = active === key;
        return (
          <Link
            key={key}
            href={href[key]}
            aria-label={LABELS[lang][key]}
            aria-current={on ? "true" : undefined}
            className={`group flex h-11 items-center rounded-l-full border border-r-0 pl-3 pr-2.5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur transition-colors duration-300 sm:h-12 ${
              on ? "border-transparent bg-a1-gradient shadow-glow" : "border-white/20 bg-a1-coal/90 hover:border-a1-coral"
            }`}
          >
            <span
              dir={lang === "ar" ? "rtl" : "ltr"}
              style={{ animationDelay: `${1.5 + i * 4}s` }}
              className="max-w-0 animate-dock-label overflow-hidden whitespace-nowrap text-[0.8rem] font-bold opacity-0 transition-all duration-300 group-hover:!max-w-[16rem] group-hover:!opacity-100 group-focus-visible:!max-w-[16rem] group-focus-visible:!opacity-100 sm:text-[0.86rem]"
            >
              <span className="pl-1 pr-2.5">{LABELS[lang][key]}</span>
            </span>
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${on ? "bg-white/20" : "bg-a1-gradient"}`}>
              <ServiceIcon name={icon} className="h-4 w-4" />
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
