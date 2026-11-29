"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchTarget } from "@/lib/i18n";

function Globe({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9s1.3-6.5 3.9-9Z" />
    </svg>
  );
}

/** Language switcher. A real, crawlable link to the same page in the other language (EN <-> AR). */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, href } = switchTarget(usePathname() || "/");
  const toArabic = lang === "ar";
  return (
    <Link
      href={href}
      hrefLang={lang}
      lang={lang}
      prefetch={false}
      aria-label={toArabic ? "التبديل إلى العربية (Switch to Arabic)" : "Switch to English (التبديل إلى الإنجليزية)"}
      title={toArabic ? "العربية" : "English"}
      className={`group inline-flex h-11 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-[0.8rem] font-bold tracking-[0.08em] text-white ring-1 ring-inset ring-white/15 transition hover:bg-a1-gradient hover:ring-transparent ${className}`}
    >
      <Globe className="h-[1.05rem] w-[1.05rem] text-a1-coral transition group-hover:text-white" />
      <span dir="ltr">{toArabic ? "AR" : "EN"}</span>
    </Link>
  );
}
