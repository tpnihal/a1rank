"use client";

import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./Icons";

const URL = "https://souqonlinestore.com";

/** Each device state shows the store a different way. */
const STAGES = [
  { key: "desktop", name: "Desktop" },
  { key: "mobile", name: "Mobile" },
  { key: "tablet", name: "Tablet" },
] as const;

/** Souq Online Store's own theme yellow (their --primary). */
const SOUQ_YELLOW = "#FED700";

/** Five key features, joined by one hand-drawn line that zigzags down and sweeps off toward the device. */
const POINTS = ["Smart search", "App-style mobile", "Colour & storage options", "Wishlist & compare", "Lightning fast"];
const ROW = 54;
const TOP = 18;
const px = (i: number) => (i % 2 ? 62 : 14);
const py = (i: number) => TOP + i * ROW;
const ROUTE_H = py(POINTS.length - 1) + 58;
const ROUTE = POINTS.slice(1).reduce((d, _, i) => `${d} C ${px(i)} ${py(i) + ROW / 2}, ${px(i + 1)} ${py(i + 1) - ROW / 2}, ${px(i + 1)} ${py(i + 1)}`, `M ${px(0)} ${py(0)}`);
const LAST_Y = py(POINTS.length - 1);
const TAIL = `M ${px(POINTS.length - 1)} ${LAST_Y} C ${px(POINTS.length - 1)} ${LAST_Y + 44}, 150 ${LAST_Y + 62}, 316 ${LAST_Y + 30}`;
const TIP = `M 304 ${LAST_Y + 23} L 317 ${LAST_Y + 30} L 307 ${LAST_Y + 41}`;

/** Same query as .souq-pin in globals.css: the scroll-driven, pinned 3D stage only runs on tall enough desktops. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 700px)";

/** A screenshot that glides up inside its screen while that device is showing. */
function Screen({ src, alt, w, h, shift, progress, sizes, cover }: { src: string; alt: string; w: number; h: number; shift: number; progress: MotionValue<number>; sizes: string; cover?: boolean }) {
  const y = useTransform(progress, [0, 1], ["0%", `-${shift}%`]);
  return (
    <motion.div style={{ y }} className={cover ? "h-full" : undefined}>
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} className={cover ? "h-full w-full object-cover object-left-top" : "block h-auto w-full"} />
    </motion.div>
  );
}

/** "AI scan": a light sweep that runs down the screen each time the device changes. */
const Scan = () => <span aria-hidden className="souq-scan pointer-events-none absolute inset-x-0 top-0 z-10 h-24" />;

export function EcommerceShowcase() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [pinned, setPinned] = useState(false);
  const route = useRef<HTMLDivElement>(null);
  // the section turns Souq yellow while it crosses the middle of the screen
  const yellow = useInView(section, { margin: "-42% 0px -42% 0px" });
  const drawn = useInView(route, { once: true, amount: 0.4 });
  const draw = reduce || drawn;

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (pinned) setStage(Math.min(2, Math.max(0, Math.floor(p * 3))));
  });
  // progress inside the current stage drives the screenshot glide (0..1)
  const local = useTransform(scrollYProgress, (p) => (pinned ? (p * 3) % 1 : 0.35));

  // pointer tilt
  const rx = useSpring(0, { stiffness: 120, damping: 18 });
  const ry = useSpring(0, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Phones and short screens: no pinning, the devices take turns on their own while in view (or by tap).
  useEffect(() => {
    if (pinned || reduce) return;
    const el = section.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setStage((s) => (s + 1) % 3), 3600);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [pinned, reduce]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !stageEl.current) return;
    const r = stageEl.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const device = (i: number) => {
    const on = i === stage;
    const dir = i < stage ? -1 : 1;
    return {
      initial: false as const,
      animate: on
        ? { opacity: 1, scale: 1, rotateY: 0, z: 0 }
        : { opacity: 0, scale: 0.82, rotateY: reduce ? 0 : dir * 32, z: reduce ? 0 : -180 },
      transition: reduce ? { duration: 0.2 } : { type: "spring" as const, stiffness: 90, damping: 18, mass: 0.9 },
      style: { pointerEvents: on ? ("auto" as const) : ("none" as const) },
      "aria-hidden": !on,
    };
  };

  return (
    <section ref={section} id="ecommerce-showcase" className="souq-track relative bg-white text-a1-ink">
      {/* Souq's theme yellow fades in over the whole section while it is on screen */}
      <div aria-hidden className="pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out" style={{ backgroundColor: SOUQ_YELLOW, opacity: yellow ? 1 : 0 }} />
      <div className="souq-pin relative overflow-x-clip py-16 md:py-24">
        {/* soft AI backdrop: faint grid + coral / violet light */}
        <div aria-hidden className="souq-backdrop pointer-events-none absolute inset-0 transition-opacity duration-700" style={{ opacity: yellow ? 0 : 1 }} />

        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          {/* ---------- left: story + features (centred on phones) ---------- */}
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-a1-ink px-3 py-1 font-mono text-[0.66rem] font-bold uppercase tracking-[0.18em] text-white">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: SOUQ_YELLOW }} />
              Ecommerce · live store
            </p>
            <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.05]">Souq Online Store. A full online shop.</h2>
            <p className="mt-3 text-neutral-800">A UAE electronics store, built to sell on desktop and mobile.</p>

            {/* five features on one drawn line */}
            <div ref={route}>
            {/* phones: one straight vertical line, one centred column */}
            <ul className="mt-6 flex flex-col items-center lg:hidden">
              {POINTS.map((label, i) => (
                <li key={label} className="flex flex-col items-center">
                  {i > 0 && (
                    <span
                      aria-hidden
                      className="my-1.5 h-6 w-0.5 origin-top rounded-full bg-a1-ink"
                      style={{ transform: draw ? "scaleY(1)" : "scaleY(0)", transition: reduce ? undefined : `transform 0.3s ease-out ${i * 0.3 - 0.2}s` }}
                    />
                  )}
                  <span
                    className="flex flex-col items-center gap-1.5"
                    style={{ opacity: draw ? 1 : 0, transition: reduce ? undefined : `opacity 0.35s ease-out ${i * 0.3}s` }}
                  >
                    <span aria-hidden className="h-3.5 w-3.5 rounded-full border-[3px] border-a1-ink bg-white" />
                    <span className="text-[1rem] font-bold leading-none">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
            {/* desktop: zigzag line */}
            <div className="relative mt-7 hidden w-[320px] max-w-full lg:block" style={{ height: ROUTE_H }}>
              <svg aria-hidden viewBox={`0 0 320 ${ROUTE_H}`} width="320" height={ROUTE_H} className="absolute left-0 top-0 overflow-visible" fill="none" stroke="#0c0a0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={ROUTE} pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: draw ? 0 : 1, transition: reduce ? undefined : "stroke-dashoffset 1.6s ease-in-out" }} />
                <g className="hidden lg:block">
                  <motion.path d={TAIL} strokeDasharray="1 7" initial={false} animate={{ opacity: draw ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 1.6 }} />
                  <motion.path d={TIP} initial={false} animate={{ opacity: draw ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 2 }} />
                </g>
              </svg>
              <ul>
                {POINTS.map((label, i) => (
                  <motion.li
                    key={label}
                    initial={false}
                    animate={{ opacity: draw ? 1 : 0, x: draw ? 0 : -8 }}
                    transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.15 + i * 0.36 }}
                    className="absolute flex -translate-y-1/2 items-center gap-3"
                    style={{ left: px(i) - 7, top: py(i) }}
                  >
                    <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-a1-ink bg-white" />
                    <span className="whitespace-nowrap text-[0.98rem] font-bold leading-none">{label}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:mt-6 lg:justify-start">
              <a href={URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-a1-ink px-5 py-3 text-[0.9rem] font-bold text-white transition hover:bg-black">
                Visit souqonlinestore.com <ArrowUpRight />
              </a>
              <Link href="/website-plans" className="inline-flex items-center rounded-full border-2 border-a1-ink px-5 py-3 text-[0.9rem] font-bold transition hover:bg-a1-ink hover:text-white">
                See website plans
              </Link>
            </div>
          </div>

          {/* ---------- right: 3D device stage ---------- */}
          <div
            ref={stageEl}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="relative order-first mx-auto aspect-[1/0.86] w-full max-w-[720px] [perspective:1600px] lg:order-none"
          >
            {/* hologram pad under the device */}
            <div aria-hidden className="souq-pad pointer-events-none absolute inset-x-[8%] bottom-[2%] h-[22%]" />
            {!reduce && <div aria-hidden className="souq-ring pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full" />}

            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="absolute inset-0">
              <div className="absolute inset-0 grid place-items-center [transform-style:preserve-3d]">
                {/* desktop */}
                <motion.div {...device(0)} className="col-start-1 row-start-1 w-[90%] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_40px_90px_-30px_rgba(12,10,11,0.5)]">
                  <div className="flex items-center gap-2 border-b border-black/10 bg-neutral-100 px-3 py-2">
                    <span className="flex gap-1" aria-hidden>
                      <i className="h-2 w-2 rounded-full bg-[#EF5245]/70" />
                      <i className="h-2 w-2 rounded-full bg-neutral-300" />
                      <i className="h-2 w-2 rounded-full bg-neutral-300" />
                    </span>
                    <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 font-mono text-[0.6rem] text-neutral-500 sm:text-[0.68rem]">souqonlinestore.com</span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {stage === 0 && <Scan />}
                    <Screen src="/images/works/souq/home-desktop.webp" alt="Souq Online Store homepage on desktop: hero banners, category row and deals" w={1200} h={1384} shift={40} progress={local} sizes="(min-width: 1024px) 45vw, 90vw" />
                  </div>
                </motion.div>

                {/* mobile */}
                <motion.div {...device(1)} className="col-start-1 row-start-1 w-[31%] rounded-[1.8rem] border-[5px] border-a1-ink bg-a1-ink shadow-[0_40px_80px_-25px_rgba(12,10,11,0.5)]">
                  <div className="relative aspect-[390/800] overflow-hidden rounded-[1.45rem] bg-white">
                    <span aria-hidden className="absolute left-1/2 top-1.5 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full bg-a1-ink" />
                    {stage === 1 && <Scan />}
                    <Screen src="/images/works/souq/home-mobile.webp" alt="Souq Online Store on a phone: app-style mobile homepage" w={390} h={990} shift={19} progress={local} sizes="(min-width: 1024px) 15vw, 32vw" />
                  </div>
                </motion.div>

                {/* tablet */}
                <motion.div {...device(2)} className="col-start-1 row-start-1 w-[80%] rounded-[1.7rem] border-[10px] border-a1-ink bg-a1-ink shadow-[0_40px_90px_-30px_rgba(12,10,11,0.5)]">
                  <div className="relative aspect-[16/10.5] overflow-hidden rounded-[0.9rem] bg-white">
                    {stage === 2 && <Scan />}
                    <Screen cover src="/images/works/souq/product-desktop.webp" alt="Souq Online Store product page on a tablet: gallery, price, colour and memory options" w={1200} h={596} shift={0} progress={local} sizes="(min-width: 1024px) 40vw, 80vw" />
                  </div>
                </motion.div>
              </div>

            </motion.div>

            {/* step dots */}
            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
              {STAGES.map((s, i) => (
                <span key={s.key} className={`h-1.5 rounded-full transition-all duration-500 ${i === stage ? "w-8 bg-a1-ink" : "w-1.5 bg-black/20"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
