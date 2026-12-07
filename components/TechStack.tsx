import Link from "next/link";
import { TechParallax } from "./TechParallax";
import { Reveal } from "./Reveal";
import { TECH_COUNT, TECH_GROUPS } from "@/lib/tech";

const ALL = Object.fromEntries(TECH_GROUPS.flatMap((g) => g.items).map((x) => [x.id, x]));

// id, left %, top %, width %, parallax speed (px at the extremes), float delay
const TILES: [string, number, number, number, number, number][] = [
  ["nextdotjs", 4, 6, 25, -46, 0],
  ["react", 38, 0, 21, -90, 1.2],
  ["typescript", 68, 9, 24, -30, 2.4],
  ["php", 0, 38, 21, -80, 0.6],
  ["nodedotjs", 29, 34, 28, 36, 1.8],
  ["laravel", 63, 44, 21, -70, 3],
  ["mysql", 9, 68, 22, 44, 2.1],
  ["wordpress", 38, 70, 21, -50, 0.3],
];

const COPY = {
  en: { eyebrow: "Tech stack", title: "Technologies we build with.", text: "Modern, proven tools chosen for speed, security and SEO.", btn: "Learn more", more: "more", href: "/technologies" },
  ar: { eyebrow: "التقنيات", title: "التقنيات التي نبني بها", text: "أدوات حديثة ومجرّبة نختارها للسرعة والأمان وSEO.", btn: "اعرف المزيد", more: "أخرى", href: "/ar/technologies" },
};

export function TechStack({ locale = "en" }: { locale?: "en" | "ar" }) {
  const ar = locale === "ar";
  const c = COPY[locale];
  const shown = TILES.length;
  return (
    <section
      id="technologies"
      className="relative isolate overflow-hidden bg-a1-ink py-16 md:py-24"
      aria-labelledby="tech-title"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 560px" }}
    >
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_50%,#000_5%,transparent_65%)]" aria-hidden />
      <div className="absolute -right-40 top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.3),rgba(239,82,69,0.08)_45%,transparent_70%)]" aria-hidden />
      <div className="wrap relative z-10 grid items-center gap-10 md:gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow text-a1-coral">{c.eyebrow}</p>
          <h2 id="tech-title" className="section-title mt-4 max-w-[14ch]">{c.title}</h2>
          <p className="mt-5 max-w-[26rem] text-a1-ash">{c.text}</p>
          <ul className="mt-6 hidden flex-wrap gap-2 sm:flex" aria-label={ar ? "المجالات" : "Areas"}>
            {TECH_GROUPS.map((g) => (
              <li key={g.key} className="pill text-[0.8rem] font-semibold text-a1-ash">{ar ? g.ar : g.en}</li>
            ))}
          </ul>
          <Link href={c.href} className="btn-primary mt-8 inline-flex">
            {c.btn} <span aria-hidden className={ar ? "rotate-180" : ""}>→</span>
          </Link>
        </Reveal>

        <TechParallax className="relative mx-auto aspect-square w-full max-w-[34rem] [--k:0.45] md:aspect-[5/4] md:[--k:1]">
          {TILES.map(([id, left, top, w, speed, delay]) => {
            const x = ALL[id];
            return (
              <div
                key={id}
                className="absolute will-change-transform"
                style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, transform: `translate3d(0, calc(var(--p, 0) * var(--k) * ${speed}px), 0)` }}
              >
                <div
                  className="flex aspect-square animate-floaty flex-col items-center justify-center gap-[6%] rounded-[22%] bg-white shadow-[0_20px_50px_-18px_rgba(236,37,99,0.55)]"
                  style={{ animationDelay: `${delay}s` }}
                  dir="ltr"
                >
                  <svg className="h-[42%] w-[42%]" style={{ color: x.color }} fill="currentColor" aria-hidden>
                    <use href={`/tech-icons.svg#${id}`} />
                  </svg>
                  <span className="text-[0.62rem] font-bold text-a1-ink md:text-[0.74rem]">{x.name}</span>
                </div>
              </div>
            );
          })}
          <Link
            href={c.href}
            className="absolute flex aspect-square flex-col items-center justify-center rounded-[22%] bg-a1-gradient text-center font-display font-extrabold text-white shadow-glow transition hover:scale-105"
            style={{ left: "70%", top: "68%", width: "24%", transform: "translate3d(0, calc(var(--p, 0) * var(--k) * 40px), 0)" }}
          >
            <span className="text-[1.5rem] leading-none md:text-[2rem]" dir="ltr">+{TECH_COUNT - shown}</span>
            <span className="mt-1 text-[0.62rem] font-bold uppercase tracking-wider md:text-[0.72rem]">{c.more}</span>
          </Link>
        </TechParallax>
      </div>
    </section>
  );
}
