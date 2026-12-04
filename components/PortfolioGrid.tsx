"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import { PROJECTS, type Project } from "@/lib/portfolio";
import { ArrowUpRight } from "./Icons";

const CARD = "block overflow-hidden rounded-[1.6rem] border border-white/10 bg-a1-smoke transition duration-500 hover:-translate-y-1.5 hover:border-a1-coral/60 hover:shadow-[0_30px_80px_-30px_rgba(240,70,81,0.55)]";

function Wrapper({ p, children }: { p: Project; children: ReactNode }) {
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: visit the live site (opens in a new tab)`} className={CARD}>
      {children}
    </a>
  ) : (
    <div className={CARD}>{children}</div>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.55, delay: Math.min(i, 5) * 0.06, ease: [0.21, 0.6, 0.35, 1] }}
      className="group"
    >
      <Wrapper p={p}>
        <div className="relative overflow-hidden bg-[radial-gradient(120%_90%_at_20%_0%,rgba(239,82,69,0.28),transparent_60%),radial-gradient(90%_80%_at_100%_100%,rgba(236,37,99,0.25),transparent_60%)] px-5 pb-0 pt-6 sm:px-7 sm:pt-8">
          <div className="relative overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-a1-coal shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
              <i className="h-2 w-2 rounded-full bg-white/20" />
              <i className="h-2 w-2 rounded-full bg-white/20" />
              <i className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 truncate rounded-full bg-white/[0.07] px-3 py-0.5 font-mono text-[0.6rem] text-a1-ash">{p.display}</span>
            </div>
            <div className="relative aspect-[1200/596] overflow-hidden">
              {p.desktop ? (
                <Image
                  src={p.desktop}
                  alt={`${p.name} website homepage on desktop`}
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-a1-coal text-center">
                  <div className="px-4">
                    <p className="text-[1.5rem] font-extrabold leading-tight text-white">{p.name}</p>
                    <p className="mt-1 font-mono text-[0.7rem] text-a1-ash">{p.display}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          {p.mobile ? (
            <div className="absolute bottom-0 right-6 w-[19%] translate-y-6 rounded-t-[1rem] border-[3px] border-b-0 border-a1-ink bg-a1-ink shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] transition duration-500 group-hover:-translate-y-0 sm:right-9">
              <div className="relative aspect-[300/750] overflow-hidden rounded-t-[0.8rem]">
                <Image src={p.mobile} alt={`${p.name} website on a phone`} fill sizes="(min-width: 1024px) 8vw, 18vw" className="object-cover object-top" />
              </div>
            </div>
          ) : p.visuals?.length ? (
            <div className="absolute bottom-0 right-6 w-[19%] translate-y-6 overflow-hidden rounded-t-xl border border-b-0 border-white/25 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] transition duration-500 group-hover:-translate-y-0 sm:right-9">
              <div className="relative aspect-[2/3]">
                {p.visuals.map((v, k) => (
                  <Image key={v.src} src={v.src} alt={v.alt} fill sizes="(min-width: 1024px) 8vw, 18vw" className={`object-cover transition-opacity duration-700 ${k === 0 ? "opacity-100 group-hover:opacity-0" : "opacity-0 group-hover:opacity-100"}`} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <div className="flex items-start justify-between gap-4 border-t border-white/10 p-5 sm:p-6">
          <div className="min-w-0">
            <p className="eyebrow !text-[0.62rem] text-a1-coral">{p.category}</p>
            <h3 className="mt-1.5 text-[1.25rem] font-extrabold leading-tight text-white">{p.name}</h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-a1-ash">{p.summary}</p>
            {p.also?.length ? (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.also.map((a) => (
                  <li key={a} className="rounded-full border border-white/15 px-3 py-1 text-[0.72rem] font-semibold text-a1-ash">+ {a}</li>
                ))}
              </ul>
            ) : null}
          </div>
          {p.url ? (
            <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-a1-ink transition group-hover:bg-a1-gradient group-hover:text-white" aria-hidden>
              <ArrowUpRight />
            </span>
          ) : null}
        </div>
      </Wrapper>
    </motion.li>
  );
}

/** Filterable client portfolio. `onlyNew` hides projects the homepage already features in its own sections. */
export function PortfolioGrid({ onlyNew = false }: { onlyNew?: boolean }) {
  const list = useMemo(() => PROJECTS.filter((p) => !(onlyNew && p.homeElsewhere)), [onlyNew]);
  const categories = useMemo(() => ["All", ...Array.from(new Set(list.map((p) => p.category)))], [list]);
  const [active, setActive] = useState("All");
  const shown = active === "All" ? list : list.filter((p) => p.category === active);

  return (
    <div>
      {categories.length > 2 ? (
        <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`rounded-full border px-5 py-2 text-[0.85rem] font-bold transition ${active === c ? "border-transparent bg-a1-gradient text-white shadow-[0_10px_30px_-10px_rgba(240,70,81,0.7)]" : "border-white/15 text-a1-ash hover:border-white/40 hover:text-white"}`}
            >
              {c}
            </button>
          ))}
        </div>
      ) : null}
      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} p={p} i={i} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
