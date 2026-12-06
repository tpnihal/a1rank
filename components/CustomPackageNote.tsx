import Link from "next/link";
import { ArrowRight } from "./Icons";

const COPY = {
  en: {
    eyebrow: "Custom package",
    title: "Need something different?",
    website: "Tell us what you need and we will build a custom website plan around your requirements and budget.",
    marketing: "Tell us what you need and we will build a custom marketing package around your requirements and budget.",
    cta: "Request a custom package",
    href: "/contact",
  },
  ar: {
    eyebrow: "باقة مخصصة",
    title: "تحتاج شيئًا مختلفًا؟",
    website: "أخبرنا بمتطلباتك ونجهّز لك خطة موقع مخصصة تناسب احتياجاتك وميزانيتك.",
    marketing: "أخبرنا بمتطلباتك ونجهّز لك باقة تسويق مخصصة تناسب احتياجاتك وميزانيتك.",
    cta: "اطلب باقة مخصصة",
    href: "/ar/contact",
  },
} as const;

/** Compact "custom package" strip shown under each row of four plan cards. */
export function CustomPackageNote({
  kind,
  lang = "en",
  light,
  className = "",
}: {
  kind: "website" | "marketing";
  lang?: "en" | "ar";
  light?: boolean;
  className?: string;
}) {
  const c = COPY[lang];
  return (
    <div
      className={`flex flex-col gap-4 rounded-3xl border border-dashed px-5 py-5 sm:px-7 md:flex-row md:items-center md:justify-between md:gap-8 ${
        light ? "border-a1-ink/20 bg-white" : "border-white/20 bg-white/[0.03]"
      } ${className}`}
    >
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-a1-coral">{c.eyebrow}</p>
        <p className="mt-1.5 font-display text-[1.3rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[1.5rem]">{c.title}</p>
        <p className={`mt-1.5 max-w-[40rem] text-[0.92rem] ${light ? "text-a1-stone" : "text-a1-ash"}`}>{c[kind]}</p>
      </div>
      <Link href={c.href} className={`${light ? "btn-ghost-dark" : "btn-ghost"} shrink-0`}>
        {c.cta} {lang === "en" ? <ArrowRight /> : null}
      </Link>
    </div>
  );
}
