"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS } from "@/lib/portfolio";
import { ArrowUpRight } from "./Icons";

const SLIDE_MS = 4500;
const HOME_NEXT = ["Pumex", "Sourcing Captain"];

/** One laptop whose lid opens when scrolled into view; the screen cycles through every client website. */
export function LaptopShowcase({ onlyNew = false }: { onlyNew?: boolean }) {
  const reduce = useReducedMotion();
  const list = useMemo(() => {
    const all = PROJECTS.filter((p) => !(onlyNew && p.homeElsewhere));
    if (!onlyNew) return all;
    // Homepage: show these two right after the first project.
    const lift = HOME_NEXT.map((n) => all.find((p) => p.name === n)).filter((p): p is (typeof all)[number] => Boolean(p));
    const rest = all.filter((p) => !lift.includes(p));
    return [...rest.slice(0, 1), ...lift, ...rest.slice(1)];
  }, [onlyNew]);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  // The lid stays folded until most of the laptop is on screen, then opens once.
  const seen = useInView(stage, { once: true, amount: 0.6 });
  const touchX = useRef<number | null>(null);
  const p = list[i];
  const go = (n: number) => setI((n + list.length) % list.length);
  const auto = open && !paused && !reduce;

  useEffect(() => {
    if (reduce && seen) setOpen(true);
  }, [reduce, seen]);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((v) => (v + 1) % list.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [auto, i, list.length]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(i - 1);
    if (e.key === "ArrowRight") go(i + 1);
  };

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onKeyDown={onKey}>
      <div className="flex items-center justify-center gap-3 md:gap-8 lg:gap-12">
        <SideArrow dir="prev" onClick={() => go(i - 1)} />
        <div
          ref={stage}
          className="laptop-stage w-full min-w-0"
          style={{ perspective: "2200px" }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
          }}
        >
          {/* Lid / screen */}
          <motion.div
            initial={reduce ? false : { rotateX: -84 }}
            animate={seen || reduce ? { rotateX: 0 } : { rotateX: -84 }}
            transition={{ duration: 1.5, ease: [0.22, 0.7, 0.2, 1] }}
            onAnimationComplete={() => seen && setOpen(true)}
            style={{ transformOrigin: "50% 100%" }}
            className="relative mx-auto w-[90%] rounded-t-[0.9rem] border border-white/15 bg-[#0b0b0d] p-[1.6%] pb-[1.4%] shadow-[0_-30px_90px_-40px_rgba(240,70,81,0.4)] will-change-transform sm:rounded-t-[1.3rem]"
          >
            <i className="absolute left-1/2 top-0 h-[2.4%] w-[9%] -translate-x-1/2 rounded-b-md bg-[#0b0b0d]" aria-hidden />
            <div className="relative aspect-[1200/640] overflow-hidden rounded-[0.3rem] bg-black sm:rounded-md">
              {/* The screen wakes up once the lid is open. */}
              <motion.div initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: 0.7 }} className="absolute inset-0">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={p.slug}
                    initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 0.7, 0.2, 1] }}
                    className="absolute inset-0"
                  >
                    {p.desktop ? (
                      <Image src={p.desktop} alt={`${p.name} website homepage on desktop`} fill sizes="(min-width: 1024px) 56rem, 92vw" className="object-cover object-top" />
                    ) : (
                      <div className="grid h-full place-items-center bg-[radial-gradient(90%_80%_at_20%_0%,rgba(239,82,69,0.3),transparent_60%),radial-gradient(80%_80%_at_100%_100%,rgba(236,37,99,0.28),transparent_60%)] text-center">
                        <div className="px-6">
                          <p className="text-[clamp(1.4rem,4vw,2.6rem)] font-extrabold leading-tight text-white">{p.name}</p>
                          <p className="mt-2 font-mono text-[0.75rem] text-a1-ash">{p.display}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
          {/* Base */}
          <div className="relative mx-auto h-2.5 w-full rounded-b-[1.2rem] rounded-t-[2px] bg-gradient-to-b from-[#c9c9cf] via-[#8e8e96] to-[#3a3a40] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:h-3.5">
            <i className="absolute left-1/2 top-0 h-1 w-[14%] -translate-x-1/2 rounded-b-lg bg-black/45 sm:h-1.5" aria-hidden />
          </div>
        </div>
        <SideArrow dir="next" onClick={() => go(i + 1)} />
      </div>

      {/* Caption: one calm row under a hairline that doubles as the slide timer. */}
      <div className="laptop-caption mx-auto mt-6 md:mt-8">
        <div className="relative h-px bg-white/10">
          {auto ? <i key={i} className="laptop-timer absolute inset-0 origin-left bg-white/45" style={{ animationDuration: `${SLIDE_MS}ms` }} aria-hidden /> : null}
        </div>
        <div className="flex flex-col items-center gap-3 pt-4 text-center md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] md:items-center md:gap-8 md:text-left">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.slug} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.25 }} className="contents">
              <div className="min-w-0">
                <p className="eyebrow !text-[0.62rem] text-a1-coral">{p.category}</p>
                <h3 className="mt-1 truncate text-[1.15rem] font-bold text-white md:text-[1.25rem]">{p.name}</h3>
              </div>
              <p className="line-clamp-2 min-h-[2.9em] max-w-[34rem] text-[0.85rem] leading-[1.45] text-a1-ash md:min-h-0 md:text-[0.88rem]">{p.summary}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center gap-5 md:justify-end">
            <button type="button" aria-label="Previous project" onClick={() => go(i - 1)} className="grid h-11 w-9 place-items-center text-white/70 md:hidden">
              <Chevron className="h-6 w-3 rotate-180" />
            </button>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.display}`} className="group inline-flex items-center gap-1.5 border-b border-white/25 py-2 text-[0.82rem] font-semibold text-white transition hover:border-a1-coral hover:text-a1-coral">
                Visit site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
            <p className="font-mono text-[0.75rem] tabular-nums text-a1-ash" aria-live="polite">
              {String(i + 1).padStart(2, "0")} <span className="text-white/25">/</span> {String(list.length).padStart(2, "0")}
            </p>
            <button type="button" aria-label="Next project" onClick={() => go(i + 1)} className="grid h-11 w-9 place-items-center text-white/70 md:hidden">
              <Chevron className="h-6 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Hairline chevron: one thin stroke that keeps its weight at any size. */
function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 60" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 2l14 28L3 58" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function SideArrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Previous project" : "Next project"}
      onClick={onClick}
      className={`hidden h-40 w-12 shrink-0 place-items-center text-white/45 transition duration-300 hover:text-white md:grid lg:h-48 lg:w-14 ${dir === "prev" ? "hover:-translate-x-1.5" : "hover:translate-x-1.5"}`}
    >
      <Chevron className={`h-24 w-7 lg:h-32 lg:w-9 ${dir === "prev" ? "rotate-180" : ""}`} />
    </button>
  );
}
