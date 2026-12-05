"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { AiArt as ArtKey, AiDigitalCopy } from "@/lib/ai-digital";
import { AiArt } from "./AiArt";
import { LogoMark } from "../Logo";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

const SERVICE_FOR: Record<ArtKey, string> = {
  video: "ai-video-creative-content",
  agent: "ai-agents-automation",
  flow: "ai-agents-automation",
  ads: "meta-google-ads",
  search: "seo-google-business-profile",
  web: "website-design-development",
  data: "analytics-reporting-lead-generation",
};

export function AiDigital({ copy, whatsappUrl, serviceHrefs }: { copy: AiDigitalCopy; whatsappUrl: string; serviceHrefs: Record<string, string> }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <div dir={copy.dir} className="ai-page overflow-x-clip bg-a1-ink">
      <Cursor />
      <KineticHero copy={copy} reduce={reduce} whatsappUrl={whatsappUrl} />
      <Capabilities copy={copy} reduce={reduce} serviceHrefs={serviceHrefs} />
      <VelocityMarquee words={copy.marquee} reduce={reduce} />
      <Steps copy={copy} />
      <Toolkit copy={copy} />
      <FinalCta copy={copy} whatsappUrl={whatsappUrl} />
    </div>
  );
}

/* ------------------------------------------------------------------ cursor */

/** Dot + lagging ring. Only on real mice, never on touch or with reduced motion. Grows over links. */
function Cursor() {
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    const root = document.documentElement;
    root.classList.add("ai-cursor");
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as Element | null)?.closest?.("a,button,[data-cursor]");
      setHover(!!t);
      setLabel(t?.getAttribute("data-cursor") ?? null);
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("ai-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!on) return null;
  const size = label ? 92 : hover ? 60 : 38;
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference" style={{ x, y }} />
      <motion.div
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[99] flex items-center justify-center rounded-full text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white transition-[background-color,border-color] duration-300 ${
          label ? "bg-a1-gradient" : hover ? "border border-white bg-white/10 mix-blend-difference" : "border border-white/70 mix-blend-difference"
        }`}
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {label}
      </motion.div>
    </>
  );
}

/* --------------------------------------------------------------- magnetic */

function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ----------------------------------------------------------- kinetic hero */

/**
 * A giant headline pinned to the screen that slides sideways as you scroll.
 * Letters near the incoming edge drop and tilt, then settle into the line (like a wave).
 * Letters near the mouse lift and turn coral. One paint loop drives all of it.
 */
function KineticHero({ copy, reduce, whatsappUrl }: { copy: AiDigitalCopy; reduce: boolean; whatsappUrl: string }) {
  const rtl = copy.dir === "rtl";
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const glyphs = useRef<HTMLSpanElement[]>([]);
  const geo = useRef<{ left: number; width: number }[]>([]);
  const mouse = useRef({ x: -9999, y: -9999 });
  const frame = useRef(0);
  const [dist, setDist] = useState(0);

  const parts = copy.split === "letters" ? Array.from(copy.kinetic) : copy.kinetic.split(" ").flatMap((w, i, a) => (i < a.length - 1 ? [w, " "] : [w]));

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 });
  const x = useTransform(progress, [0, 1], [0, (rtl ? 1 : -1) * dist]);
  const subX = useTransform(progress, [0, 1], [(rtl ? 1 : -1) * -dist * 0.25, 0]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || reduce) return;
    geo.current = glyphs.current.map((g) => ({ left: g.offsetLeft, width: g.offsetWidth }));
    const pad = window.innerWidth >= 1024 ? 40 : 20;
    setDist(Math.max(0, track.scrollWidth - window.innerWidth + pad * 2));
  }, [reduce]);

  useIso(() => {
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const paint = useCallback(() => {
    frame.current = 0;
    const track = trackRef.current;
    if (!track || reduce) return;
    const box = track.getBoundingClientRect();
    const vw = window.innerWidth;
    const cy = box.top + box.height / 2;
    const reach = Math.max(180, vw * 0.22);
    glyphs.current.forEach((g, i) => {
      const m = geo.current[i];
      if (!m) return;
      const cx = box.left + m.left + m.width / 2;
      // 0 at the incoming edge, 1 once the glyph is well inside the screen
      const edge = rtl ? cx / (vw * 0.42) : (vw - cx) / (vw * 0.42);
      const t = Math.min(1, Math.max(0, edge));
      const fall = (1 - t) * (1 - t);
      const d = Math.hypot(mouse.current.x - cx, mouse.current.y - cy);
      const near = Math.max(0, 1 - d / reach);
      const lift = near * near;
      g.style.transform = `translate3d(0, ${fall * 42 - lift * 9}%, 0) rotate(${(rtl ? -1 : 1) * fall * 16}deg) scale(${1 + lift * 0.08})`;
      g.style.opacity = String(0.28 + 0.72 * t);
      g.style.setProperty("--m", String(Math.round(lift * 100) / 100));
    });
  }, [reduce, rtl]);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  }, [paint]);

  useMotionValueEvent(x, "change", schedule);
  useEffect(() => {
    schedule();
  }, [dist, schedule]);

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.current = { x: e.clientX, y: e.clientY };
      schedule();
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame.current);
    };
  }, [reduce, schedule]);

  // soft glow that trails the mouse
  const gx = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const gy = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });

  return (
    <section
      ref={sectionRef}
      className={`relative ${reduce ? "" : "h-[260vh]"}`}
      style={!reduce && dist ? { height: `calc(100vh + ${Math.round(dist * 1.1)}px)` } : undefined}
      aria-label={copy.kinetic}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        gx.set(e.clientX - window.innerWidth / 2);
        gy.set(e.clientY - window.innerHeight / 2);
      }}
    >
      <div className={`${reduce ? "relative py-32" : "sticky top-0 h-[100svh]"} flex flex-col justify-between overflow-hidden pb-8 pt-28 lg:pb-10 lg:pt-32`}>
        <motion.div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -ml-[30vmax] -mt-[30vmax] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.28),rgba(239,82,69,0.08)_45%,transparent_70%)]" style={{ x: gx, y: gy }} />
        <div className="ai-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />

        <div className="wrap relative flex items-center justify-between">
          <p className="eyebrow flex items-center gap-3 text-a1-ash">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-a1-coral opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-a1-coral" />
            </span>
            {copy.eyebrow}
          </p>
          <p className="eyebrow hidden text-a1-stone md:block">A1 Rank · AI</p>
        </div>

        <div className="relative">
          <h1 className="sr-only">{copy.kinetic}</h1>
          <motion.div
            ref={trackRef}
            aria-hidden
            className={`relative px-5 font-display font-bold leading-[0.95] tracking-[-0.045em] text-white lg:px-10 ${
              reduce ? "whitespace-normal text-[17vw] lg:text-[11vw]" : `inline-flex whitespace-nowrap ${copy.split === "letters" ? "text-[38vw] lg:text-[23vw]" : "text-[30vw] lg:text-[17vw]"}`
            }`}
            style={reduce ? undefined : { x }}
          >
            {parts.map((ch, i) =>
              ch === " " ? (
                <span key={i} className="inline-block w-[0.28em]" />
              ) : (
                <span
                  key={i}
                  ref={(el) => {
                    if (el) glyphs.current[i] = el;
                  }}
                  className="ai-glyph inline-block origin-bottom will-change-transform"
                >
                  {ch}
                </span>
              ),
            )}
          </motion.div>
          <motion.p aria-hidden className="ai-outline mt-2 whitespace-nowrap px-5 font-display text-[13vw] font-bold leading-none tracking-[-0.03em] lg:mt-0 lg:px-10 lg:text-[7vw]" style={reduce ? undefined : { x: subX }}>
            {copy.sub} — {copy.sub} — {copy.sub}
          </motion.p>
        </div>

        <div className="wrap relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-lg leading-snug text-a1-ash md:text-xl">{copy.lede}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href={copy.contactHref} className="btn-primary" data-cursor="Go">
                {copy.ctaPrimary}
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" data-cursor="Chat">
                {copy.ctaWhatsApp}
              </a>
            </Magnetic>
          </div>
        </div>
        {!reduce ? (
          <div className="wrap relative mt-6 flex items-center gap-4" aria-hidden>
            <span className="eyebrow text-a1-stone">{copy.scrollHint}</span>
            <span className="relative h-px flex-1 overflow-hidden bg-white/10">
              <motion.span className={`absolute inset-0 bg-a1-gradient ${rtl ? "origin-right" : "origin-left"}`} style={{ scaleX: bar }} />
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- capabilities */

const PANEL_STYLES = [
  { box: "bg-a1-ink text-white rounded-t-[999px] rounded-b-[2.5rem] pt-24", accent: "#EC2563" },
  { box: "bg-a1-gradient text-white rounded-[2.5rem] rounded-tr-[9rem]", accent: "#0C0A0B" },
  { box: "bg-a1-paper text-a1-ink rounded-[2.5rem] ai-notch", accent: "#EC2563" },
  { box: "bg-white text-a1-ink ring-2 ring-a1-ink rounded-[2.5rem] rounded-bl-[9rem]", accent: "#EF5245" },
  { box: "bg-a1-ink text-white rounded-[3rem] rounded-br-[11rem]", accent: "#F04651" },
  { box: "bg-a1-gradient text-white rounded-[2.5rem] ai-cut", accent: "#0C0A0B" },
  { box: "bg-a1-paper text-a1-ink rounded-[2.5rem] rounded-tl-[9rem]", accent: "#EC2563" },
];

function Capabilities({ copy, reduce, serviceHrefs }: { copy: AiDigitalCopy; reduce: boolean; serviceHrefs: Record<string, string> }) {
  const rtl = copy.dir === "rtl";
  const desktop = useMedia("(min-width: 1024px)");
  const pin = desktop && !reduce;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    if (!pin) return;
    const measure = () => {
      const t = trackRef.current;
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pin]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 });
  const x = useTransform(smooth, [0, 1], [0, (rtl ? 1 : -1) * dist]);

  return (
    <section ref={sectionRef} className="relative bg-white text-a1-ink" style={pin && dist ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={`${pin ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20"}`}>
        <div className="wrap mb-8 flex items-end justify-between gap-6 lg:mb-10">
          <div>
            <p className="eyebrow text-a1-coral">{copy.capsEyebrow}</p>
            <h2 className="mt-3 text-[2.6rem] font-bold leading-[0.95] md:text-6xl lg:text-7xl">
              {copy.capsTitle[0]} <span className="grad-text">{copy.capsTitle[1]}</span>
            </h2>
          </div>
          <p className="hidden font-mono text-sm text-a1-stone lg:block">01 — 0{copy.caps.length}</p>
        </div>
        <motion.div
          ref={trackRef}
          className={`flex gap-5 px-5 lg:gap-8 lg:px-10 ${pin ? "w-max" : "snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:none]"}`}
          style={pin ? { x } : undefined}
        >
          {copy.caps.map((c, i) => {
            const s = PANEL_STYLES[i % PANEL_STYLES.length];
            const href = `${rtl ? "/ar" : ""}${serviceHrefs[SERVICE_FOR[c.art]] ?? "/services"}`;
            return (
              <Link
                key={c.title}
                href={rtl ? "/ar/services" : href}
                data-cursor={rtl ? "عرض" : "View"}
                className={`group relative flex h-[30rem] w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden p-7 transition-transform duration-500 hover:-translate-y-2 sm:w-[60vw] lg:h-[62vh] lg:max-h-[38rem] lg:min-h-[30rem] lg:w-[34rem] lg:p-10 ${s.box} ${i % 2 ? "lg:mt-10" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm opacity-70">0{i + 1}</span>
                  <span className="flex flex-wrap justify-end gap-1.5">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full border px-3 py-1 text-[0.72rem] font-semibold opacity-80" style={{ borderColor: "currentColor" }}>
                        {t}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="mx-auto h-40 w-full max-w-[17rem] transition-transform duration-700 group-hover:scale-110 lg:h-48">
                  <AiArt art={c.art} accent={s.accent} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold leading-[1] lg:text-[2.6rem]">{c.title}</h3>
                  <p className="mt-3 max-w-xs text-base leading-snug opacity-75">{c.line}</p>
                </div>
              </Link>
            );
          })}
          <div className="w-1 shrink-0 lg:w-[10vw]" aria-hidden />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- marquee */

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Huge words that drift, speed up and flip direction with the scroll, and lean with its velocity. */
function VelocityMarquee({ words, reduce }: { words: string[]; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(vel, [-2500, 2500], [10, -10]);
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let move = dir.current * 2.2 * (delta / 1000);
    move += move * Math.abs(f);
    base.set(base.get() + move);
  });

  const row = (
    <span className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`px-6 lg:px-10 ${i % 2 ? "ai-outline-strong" : "text-white"}`}>{w}</span>
          <LogoMark className="h-[0.5em] w-auto" />
        </span>
      ))}
    </span>
  );

  return (
    <section ref={ref} aria-hidden className="overflow-hidden border-y border-white/10 bg-a1-black py-10 lg:py-16" dir="ltr">
      <motion.div className="flex whitespace-nowrap font-display text-[18vw] font-bold leading-none tracking-[-0.04em] lg:text-[11vw]" style={reduce ? undefined : { x, skewX: skew }}>
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ steps */

const NODES = [
  { x: 12.5, y: 70 },
  { x: 37.5, y: 230 },
  { x: 62.5, y: 70 },
  { x: 87.5, y: 230 },
];

function Steps({ copy }: { copy: AiDigitalCopy }) {
  const rtl = copy.dir === "rtl";
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  return (
    <section ref={ref} className="relative overflow-hidden bg-a1-paper py-24 text-a1-ink lg:py-32">
      <div className="wrap">
        <p className="eyebrow text-a1-coral">{copy.stepsEyebrow}</p>
        <h2 className="mt-3 text-[2.6rem] font-bold leading-[0.95] md:text-6xl lg:text-7xl">
          {copy.stepsTitle[0]} <span className="ai-outline-ink">{copy.stepsTitle[1]}</span>
        </h2>

        {/* desktop: a wave that draws itself, steps riding on it */}
        <div className="relative mt-16 hidden h-[25rem] lg:block">
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className={`absolute inset-x-0 top-0 h-[300px] w-full ${rtl ? "-scale-x-100" : ""}`} aria-hidden>
            <defs>
              <linearGradient id="ai-wave" x1="0" x2="1">
                <stop offset="0" stopColor="#EF5245" />
                <stop offset="1" stopColor="#EC2563" />
              </linearGradient>
            </defs>
            <path d="M0 150 C60 70 90 70 125 70 C250 70 250 230 375 230 C500 230 500 70 625 70 C750 70 750 230 875 230 C940 230 960 150 1000 150" fill="none" stroke="#0C0A0B" strokeOpacity="0.1" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <motion.path
              d="M0 150 C60 70 90 70 125 70 C250 70 250 230 375 230 C500 230 500 70 625 70 C750 70 750 230 875 230 C940 230 960 150 1000 150"
              fill="none"
              stroke="url(#ai-wave)"
              strokeWidth="4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: draw }}
            />
          </svg>
          {copy.steps.map((s, i) => (
            <StepNode key={s.title} i={i} step={s} draw={draw} rtl={rtl} />
          ))}
        </div>

        {/* mobile: a vertical line that fills as you scroll */}
        <ol className="relative mt-12 space-y-10 ps-10 lg:hidden">
          <span className="absolute bottom-2 start-[0.9rem] top-2 w-px bg-a1-ink/10" aria-hidden />
          <motion.span className="absolute bottom-2 start-[0.9rem] top-2 w-[3px] origin-top bg-a1-gradient" style={{ scaleY: draw }} aria-hidden />
          {copy.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -start-10 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-a1-ink font-mono text-xs text-white">0{i + 1}</span>
              <h3 className="text-4xl font-bold">{s.title}</h3>
              <p className="mt-1 text-a1-stone">{s.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StepNode({ i, step, draw, rtl }: { i: number; step: { title: string; line: string }; draw: MotionValue<number>; rtl: boolean }) {
  const at = NODES[i].x / 100;
  const on = useTransform(draw, [at - 0.08, at], [0, 1]);
  const lift = useTransform(on, [0, 1], [24, 0]);
  const scale = useTransform(on, [0, 1], [0.4, 1]);
  return (
    <motion.div
      className="absolute w-56"
      style={{ [rtl ? "right" : "left"]: `${NODES[i].x}%`, top: NODES[i].y, translateX: rtl ? "50%" : "-50%", translateY: "-1.5rem", opacity: on, y: lift }}
    >
      <motion.span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-a1-ink font-mono text-sm text-white shadow-glow ring-8 ring-a1-paper" style={{ scale }}>
        0{i + 1}
      </motion.span>
      <h3 className="mt-4 text-center text-5xl font-bold">{step.title}</h3>
      <p className="mt-1 text-center text-a1-stone">{step.line}</p>
    </motion.div>
  );
}

/* ---------------------------------------------------------------- toolkit */

const SPOTS = [
  { l: "6%", t: "8%", d: 0.9 },
  { l: "74%", t: "4%", d: 0.5 },
  { l: "18%", t: "40%", d: 0.35 },
  { l: "82%", t: "36%", d: 1.1 },
  { l: "2%", t: "70%", d: 0.6 },
  { l: "66%", t: "72%", d: 0.8 },
  { l: "36%", t: "2%", d: 1.2 },
  { l: "40%", t: "86%", d: 0.45 },
  { l: "88%", t: "86%", d: 0.3 },
  { l: "24%", t: "88%", d: 1 },
  { l: "58%", t: "16%", d: 0.25 },
  { l: "10%", t: "22%", d: 0.7 },
];

function Toolkit({ copy }: { copy: AiDigitalCopy }) {
  const mx = useSpring(0, { stiffness: 60, damping: 18 });
  const my = useSpring(0, { stiffness: 60, damping: 18 });
  return (
    <section
      className="relative overflow-hidden bg-a1-ink py-24 lg:py-32"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left - r.width / 2) / r.width);
        my.set((e.clientY - r.top - r.height / 2) / r.height);
      }}
    >
      <div className="wrap text-center">
        <p className="eyebrow text-a1-coral">{copy.toolsEyebrow}</p>
        <h2 className="mt-3 text-[2.6rem] font-bold leading-[0.95] md:text-6xl lg:text-7xl">
          {copy.toolsTitle[0]} <span className="grad-text">{copy.toolsTitle[1]}</span>
        </h2>
      </div>
      <div className="wrap relative mt-12 lg:mt-16 lg:h-[30rem]">
        <div className="pointer-events-none relative mx-auto mb-10 flex h-44 w-44 items-center justify-center lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:h-64 lg:w-64 lg:-translate-x-1/2 lg:-translate-y-1/2" aria-hidden>
          <span className="ai-spin-slow absolute inset-0 rounded-full border border-dashed border-white/20" />
          <span className="ai-spin-rev absolute inset-6 rounded-full border border-dashed border-a1-coral/50" />
          <span className="absolute inset-12 rounded-full bg-a1-coral/20 blur-2xl" />
          <LogoMark className="relative h-20 w-auto lg:h-24" />
        </div>
        <ul className="flex flex-wrap justify-center gap-2.5 lg:block" dir="ltr">
          {copy.tools.map((t, i) => (
            <ToolChip key={t} name={t} spot={SPOTS[i % SPOTS.length]} mx={mx} my={my} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ToolChip({ name, spot, mx, my }: { name: string; spot: { l: string; t: string; d: number }; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * spot.d * 90);
  const y = useTransform(my, (v) => v * spot.d * 70);
  const big = spot.d > 0.85;
  return (
    <motion.li
      className={`rounded-full border px-5 py-2.5 font-display font-bold lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] ${
        big ? "border-transparent bg-white text-a1-ink lg:text-2xl" : spot.d < 0.4 ? "border-white/10 text-a1-ash lg:text-base" : "border-white/25 text-white lg:text-xl"
      }`}
      style={{ x, y, ["--l" as string]: spot.l, ["--t" as string]: spot.t }}
    >
      {name}
    </motion.li>
  );
}

/* -------------------------------------------------------------------- cta */

function FinalCta({ copy, whatsappUrl }: { copy: AiDigitalCopy; whatsappUrl: string }) {
  return (
    <section className="relative overflow-hidden bg-a1-gradient py-24 text-white lg:py-36">
      <div className="ai-grid-light pointer-events-none absolute inset-0" aria-hidden />
      <LogoMark className="pointer-events-none absolute -bottom-24 -end-16 h-[28rem] w-auto opacity-15 mix-blend-overlay" />
      <div className="wrap relative">
        <h2 className="text-[15vw] font-bold leading-[0.88] tracking-[-0.045em] lg:text-[9vw]">
          {copy.ctaTitle[0]}
          <br />
          <span className="ai-outline-white">{copy.ctaTitle[1]}</span>
        </h2>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-lg leading-snug text-white/85 md:text-xl">{copy.ctaLine}</p>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Link href={copy.contactHref} className="btn-light !px-8 !py-4 text-base" data-cursor="Go">
                {copy.ctaPrimary}
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn !px-8 !py-4 bg-a1-ink text-base text-white hover:-translate-y-0.5" data-cursor="Chat">
                {copy.ctaWhatsApp}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
