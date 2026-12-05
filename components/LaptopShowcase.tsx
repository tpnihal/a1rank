"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { PROJECTS } from "@/lib/portfolio";
import { ArrowRight, ArrowUpRight } from "./Icons";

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
  const p = list[i];
  const go = (n: number) => setI((n + list.length) % list.length);

  useEffect(() => {
    if (!open || paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % list.length), 4500);
    return () => clearInterval(t);
  }, [open, paused, reduce, list.length]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-[62rem]" style={{ perspective: "2200px" }}>
        {/* Lid / screen */}
        <motion.div
          initial={reduce ? false : { rotateX: -88, opacity: 0.4 }}
          whileInView={{ rotateX: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.3, ease: [0.22, 0.7, 0.2, 1] }}
          onAnimationComplete={() => setOpen(true)}
          style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
          className="relative mx-auto w-[92%] rounded-t-[1.1rem] border border-white/20 bg-[#0b0b0d] p-[2.2%] pb-[1.6%] shadow-[0_-30px_90px_-30px_rgba(240,70,81,0.45)] sm:rounded-t-[1.6rem]"
        >
          <i className="absolute left-1/2 top-[0.7%] h-1 w-1 -translate-x-1/2 rounded-full bg-white/25" aria-hidden />
          <div className="relative aspect-[1200/640] overflow-hidden rounded-md bg-a1-coal">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={p.slug}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -30 }}
                transition={{ duration: 0.7, ease: [0.22, 0.7, 0.2, 1] }}
                className="absolute inset-0"
              >
                {p.desktop ? (
                  <Image src={p.desktop} alt={`${p.name} website homepage on desktop`} fill sizes="(min-width: 1024px) 56rem, 92vw" priority={i === 0} className="object-cover object-top" />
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
          </div>
        </motion.div>
        {/* Base */}
        <div className="relative mx-auto h-3 w-full rounded-b-[1.4rem] bg-gradient-to-b from-[#3a3a40] to-[#1b1b1f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:h-4">
          <i className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-lg bg-black/50" aria-hidden />
        </div>
      </div>

      {/* Caption + controls */}
      <div className="mx-auto mt-8 flex max-w-[62rem] flex-col items-center gap-5 text-center md:mt-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.slug} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.3 }} className="max-w-[40rem]">
            <p className="eyebrow !text-[0.66rem] text-a1-coral">{p.category}</p>
            <h3 className="mt-1.5 text-[1.5rem] font-extrabold text-white">{p.name}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-a1-ash">{p.summary}</p>
            {p.also?.length ? <p className="mt-2 text-[0.8rem] font-semibold text-a1-ash">+ {p.also.join(", ")}</p> : null}
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[0.85rem] font-bold text-a1-ink transition hover:bg-a1-gradient hover:text-white">
                Visit {p.display} <ArrowUpRight />
              </a>
            ) : null}
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Previous project" onClick={() => go(i - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-transparent hover:bg-a1-gradient">
            <ArrowRight className="h-5 w-5 rotate-180" />
          </button>
          <p className="min-w-[4.5rem] font-mono text-[0.8rem] text-a1-ash" aria-live="polite">
            {String(i + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
          </p>
          <button type="button" aria-label="Next project" onClick={() => go(i + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-transparent hover:bg-a1-gradient">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
