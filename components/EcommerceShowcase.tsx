"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "./Icons";

const URL = "https://souqonlinestore.com";

type Feature = { label: string; icon: ReactNode };
/** Line icons on a 24px grid, 1.75 stroke. */
const F: Record<string, Feature> = {
  search: { label: "Smart search", icon: (<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M8 11h6" /></>) },
  compare: { label: "Compare", icon: (<><rect x="3" y="4" width="7" height="16" rx="1.5" /><rect x="14" y="4" width="7" height="16" rx="1.5" /><path d="M10 12h4" /></>) },
  fast: { label: "Lightning fast", icon: (<path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12l1-8z" />) },
  app: { label: "App-style mobile", icon: (<><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M6.5 17h11M10 19.3h.01M14 19.3h.01" /></>) },
  wish: { label: "Wishlist", icon: (<path d="M12 20.5s-8-4.6-8-10.4A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 8 2.7c0 5.8-8 10.4-8 10.4z" />) },
  recent: { label: "Recently viewed", icon: (<><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" /><path d="M3 4v4.5h4.5M12 7.5V12l3 2" /></>) },
  colour: { label: "Colour & storage", icon: (<><circle cx="7" cy="8" r="3" /><circle cx="17" cy="8" r="3" /><rect x="4" y="15" width="16" height="5" rx="2.5" /><path d="M12 15v5" /></>) },
  zoom: { label: "Zoom gallery", icon: (<><rect x="3" y="3" width="18" height="18" rx="2.5" /><circle cx="11" cy="11" r="3.5" /><path d="M17 17l-3.5-3.5" /></>) },
};

/** Each device state shows the store a different way and lights up the features that fit it. Chip spots are % of the stage. */
const STAGES = [
  { key: "desktop", name: "Desktop", features: ["search", "compare", "fast"], chips: [{ x: 4, y: 14 }, { x: 70, y: 6 }, { x: 74, y: 80 }] },
  { key: "mobile", name: "Mobile", features: ["app", "wish", "recent"], chips: [{ x: 8, y: 22 }, { x: 68, y: 30 }, { x: 10, y: 72 }] },
  { key: "tablet", name: "Tablet", features: ["colour", "zoom"], chips: [{ x: 2, y: 12 }, { x: 72, y: 84 }] },
] as const;
const ORDER = ["search", "compare", "fast", "app", "wish", "recent", "colour", "zoom"];

/** Payment options our Ecommerce plan can connect (Souq itself runs Cash on delivery). */
const PAYMENTS = ["Visa", "Mastercard", "Apple Pay", "Google Pay", "Tabby", "Cash on delivery"];

/** Same query as .souq-pin in globals.css: the scroll-driven, pinned 3D stage only runs on tall enough desktops. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 700px)";

function Icon({ children, className = "h-5 w-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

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
  const [paused, setPaused] = useState(false);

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
    if (pinned || reduce || paused) return;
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
  }, [pinned, reduce, paused]);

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

  const go = (i: number) => {
    const el = section.current;
    if (pinned && el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const travel = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + travel * ((i + 0.5) / 3), behavior: reduce ? "auto" : "smooth" });
    } else {
      setPaused(true);
      setStage(i);
    }
  };

  const active = STAGES[stage];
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
    <section ref={section} id="ecommerce-showcase" data-glow className="souq-track relative bg-white text-a1-ink">
      <div className="souq-pin relative overflow-x-clip py-16 md:py-24">
        {/* soft AI backdrop: faint grid + coral / violet light */}
        <div aria-hidden className="souq-backdrop pointer-events-none absolute inset-0" />

        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          {/* ---------- left: story + features ---------- */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#EC2563]/25 bg-white/80 px-3 py-1 font-mono text-[0.66rem] font-bold uppercase tracking-[0.18em] text-[#EC2563]">
              <span className="relative flex h-2 w-2">
                {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EC2563] opacity-60" />}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EC2563]" />
              </span>
              Ecommerce · live store
            </p>
            <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.05]">
              Souq Online Store. <span className="grad-text">A full online shop.</span>
            </h2>
            <p className="mt-3 text-neutral-600">A UAE electronics store, built to sell on desktop and mobile.</p>

            {/* device switch */}
            <div role="tablist" aria-label="Device view" className="mt-6 inline-flex rounded-full border border-black/10 bg-white p-1 shadow-[0_10px_30px_-18px_rgba(236,37,99,0.6)]">
              {STAGES.map((s, i) => (
                <button
                  key={s.key}
                  role="tab"
                  aria-selected={i === stage}
                  onClick={() => go(i)}
                  className={`relative rounded-full px-4 py-1.5 text-[0.8rem] font-bold transition-colors ${i === stage ? "text-white" : "text-neutral-500 hover:text-a1-ink"}`}
                >
                  <span aria-hidden className={`absolute inset-0 rounded-full bg-a1-gradient transition-opacity duration-300 ${i === stage ? "opacity-100" : "opacity-0"}`} />
                  <span className="relative">{s.name}</span>
                </button>
              ))}
            </div>

            {/* all eight features, the ones for this view light up */}
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:max-w-[30rem]">
              {ORDER.map((k) => {
                const on = (active.features as readonly string[]).includes(k);
                return (
                  <li
                    key={k}
                    className={`flex items-center gap-2.5 rounded-2xl border px-2.5 py-2 transition-all duration-500 ${
                      on ? "border-[#EC2563]/30 bg-white shadow-[0_14px_30px_-18px_rgba(236,37,99,0.75)]" : "border-black/[0.06] bg-white/60 opacity-55"
                    }`}
                  >
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${on ? "bg-a1-gradient text-white" : "bg-neutral-100 text-neutral-500"}`}>
                      <Icon className="h-[18px] w-[18px]">{F[k].icon}</Icon>
                    </span>
                    <span className="text-[0.82rem] font-bold leading-tight">{F[k].label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-neutral-500">
                <Icon className="h-4 w-4 text-[#EC2563]">
                  <rect x="4" y="10.5" width="16" height="10.5" rx="2" />
                  <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
                </Icon>
                Secure payments we connect
              </span>
              {PAYMENTS.map((p) => (
                <span key={p} className="rounded-full border border-black/10 bg-white px-2 py-0.5 text-[0.7rem] font-semibold text-neutral-700">
                  {p}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit souqonlinestore.com <ArrowUpRight />
              </a>
              <Link href="/website-plans" className="inline-flex items-center rounded-full border border-black/15 px-5 py-3 text-[0.9rem] font-bold transition hover:bg-a1-ink hover:text-white">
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
                <motion.div {...device(0)} className="col-start-1 row-start-1 w-[90%] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_40px_90px_-30px_rgba(236,37,99,0.55)]">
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
                <motion.div {...device(1)} className="col-start-1 row-start-1 w-[31%] rounded-[1.8rem] border-[5px] border-a1-ink bg-a1-ink shadow-[0_40px_80px_-25px_rgba(236,37,99,0.6)]">
                  <div className="relative aspect-[390/800] overflow-hidden rounded-[1.45rem] bg-white">
                    <span aria-hidden className="absolute left-1/2 top-1.5 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full bg-a1-ink" />
                    {stage === 1 && <Scan />}
                    <Screen src="/images/works/souq/home-mobile.webp" alt="Souq Online Store on a phone: app-style mobile homepage" w={390} h={990} shift={19} progress={local} sizes="(min-width: 1024px) 15vw, 32vw" />
                  </div>
                </motion.div>

                {/* tablet */}
                <motion.div {...device(2)} className="col-start-1 row-start-1 w-[80%] rounded-[1.7rem] border-[10px] border-a1-ink bg-a1-ink shadow-[0_40px_90px_-30px_rgba(236,37,99,0.55)]">
                  <div className="relative aspect-[16/10.5] overflow-hidden rounded-[0.9rem] bg-white">
                    {stage === 2 && <Scan />}
                    <Screen cover src="/images/works/souq/product-desktop.webp" alt="Souq Online Store product page on a tablet: gallery, price, colour and memory options" w={1200} h={596} shift={0} progress={local} sizes="(min-width: 1024px) 40vw, 80vw" />
                  </div>
                </motion.div>
              </div>

              {/* floating feature chips, in front of the device */}
                {active.features.map((k, i) => (
                  <motion.div
                    key={`${active.key}-${k}`}
                    initial={{ opacity: 0, y: 14, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: reduce ? 0 : 0.25 + i * 0.12, type: "spring", stiffness: 260, damping: 22 }}
                    style={{ left: `${active.chips[i].x}%`, top: `${active.chips[i].y}%`, translateZ: reduce ? 0 : 70 }}
                    className="pointer-events-none absolute hidden items-center gap-2 rounded-full border border-white bg-white/95 py-1.5 pl-1.5 pr-3.5 shadow-[0_18px_40px_-14px_rgba(236,37,99,0.55)] sm:flex"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-a1-gradient text-white">
                      <Icon className="h-4 w-4">{F[k].icon}</Icon>
                    </span>
                    <span className="whitespace-nowrap text-[0.78rem] font-bold">{F[k].label}</span>
                  </motion.div>
                ))}
            </motion.div>

            {/* step dots */}
            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
              {STAGES.map((s, i) => (
                <span key={s.key} className={`h-1.5 rounded-full transition-all duration-500 ${i === stage ? "w-8 bg-a1-gradient" : "w-1.5 bg-black/15"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
