"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "./Icons";
import { LogoMark } from "./Logo";

const StaticMark = () => (
  <div className="hero-mark-intro pointer-events-none absolute inset-x-0 top-28 flex justify-center lg:inset-y-0 lg:left-auto lg:right-[8%] lg:top-0 lg:items-center" aria-hidden>
    <LogoMark className="h-52 w-auto animate-floaty drop-shadow-[0_30px_60px_rgba(236,37,99,0.45)] lg:h-[24rem]" />
  </div>
);

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <StaticMark /> });

/**
 * The 3D scene is the heaviest thing on the site, so it loads only on larger, capable devices
 * and only once the page is idle. Phones and low-power devices keep the light static mark.
 */
function HeroVisual() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const capable =
      window.matchMedia("(min-width: 1024px)").matches &&
      (nav.hardwareConcurrency ?? 8) >= 4 &&
      (nav.deviceMemory ?? 8) >= 4 &&
      !nav.connection?.saveData;
    if (!capable) return;
    // WebGL start-up blocks the main thread, so it waits for the visitor's first movement:
    // the page load itself stays light, and the scene swaps in as soon as someone is really there.
    const events = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart"] as const;
    const start = () => {
      events.forEach((e) => window.removeEventListener(e, start));
      setReady(true);
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, start));
  }, []);

  return ready ? <HeroScene fallback={<StaticMark />} /> : <StaticMark />;
}

const FACTS = [
  { k: "12", v: "services under one roof" },
  { k: "4", v: "growth packages, from AED 999" },
  { k: "AI", v: "powered content and automation" },
];

export function Hero() {
  // Entrance motion is plain CSS (see globals.css), so the copy paints without waiting for JavaScript.
  const line = (i: number) => ({ style: { animationDelay: `${0.1 + i * 0.12}s` } });
  const fade = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

  return (
    <section className="grain relative isolate overflow-hidden bg-a1-ink" data-glow>
      {/* Atmosphere */}
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]" aria-hidden />
      <div className="absolute -right-40 -top-40 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.34),rgba(239,82,69,0.1)_45%,transparent_70%)]" aria-hidden />
      <div className="absolute -bottom-52 -left-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(239,82,69,0.18),transparent_65%)]" aria-hidden />

      <HeroVisual />

      <div className="hero-rise wrap relative z-10 flex min-h-[100svh] flex-col justify-start pb-10 pt-28 [--hero-rise:16rem] lg:min-h-[max(100svh,46rem)] lg:justify-center lg:pb-36 lg:pt-36">
        <div className="max-w-[44rem]">
          <p {...fade(0.05)} className="hero-fade inline-flex items-center gap-3 border-l-2 border-a1-coral pl-3.5 text-[0.82rem] font-medium tracking-[0.01em] text-white/80 sm:text-[0.95rem]">
            Digital Marketing Agency
            <span className="h-3.5 w-px bg-white/25" aria-hidden />
            <span className="text-a1-ash">Dubai, UAE</span>
          </p>

          <h1 className="mt-6 text-[clamp(2.9rem,7.4vw,6.4rem)] font-extrabold leading-[0.95] sm:whitespace-nowrap">
            <span className="block overflow-hidden pb-[0.08em]">
              <span {...line(0)} className="hero-line block">
                Grow smarter.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span {...line(1)} className="hero-line grad-text block">
                Rank higher.
              </span>
            </span>
          </h1>

          <p {...fade(0.45)} className="hero-fade mt-6 max-w-[34rem] text-[1.06rem] text-a1-ash md:text-[1.18rem]">
            Websites, social media, SEO, paid ads, creative production and AI automation. One Dubai team, measured by the
            leads and sales your business gets.
          </p>

          <div {...fade(0.55)} className="hero-fade mt-9 flex flex-wrap gap-3">
            <Link href="/website-audit" className="btn-primary">
              Run a Free Website Audit <ArrowRight />
            </Link>
            <Link href="/#latest-websites" className="btn-ghost">
              View Our Works
            </Link>
          </div>
        </div>

        <dl {...fade(0.7)} className="hero-fade mt-14 grid max-w-[46rem] grid-cols-1 gap-x-8 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-3 lg:mt-20">
          {FACTS.map((f) => (
            <div key={f.v} className="flex items-baseline gap-3 sm:block">
              <dt className="font-display text-3xl font-extrabold tabular-nums text-white md:text-4xl">{f.k}</dt>
              <dd className="text-[0.86rem] text-a1-ash sm:mt-1">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pointer-events-none absolute bottom-6 right-6 z-10 hidden items-center gap-3 lg:flex" aria-hidden>
        <span className="eyebrow text-a1-stone">Scroll</span>
        <span className="h-10 w-px animate-pulsebar bg-gradient-to-b from-a1-coral to-transparent" />
      </div>
    </section>
  );
}
