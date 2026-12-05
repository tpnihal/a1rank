"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";

const URL = "https://souqonlinestore.com";
/** Short, scannable features: a line icon (24px grid, 1.75 stroke) and a two to four word label. */
const FEATURES: { label: string; icon: ReactNode }[] = [
  { label: "Smart search", icon: (<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M8 11h6" /></>) },
  { label: "Colour & storage", icon: (<><circle cx="7" cy="8" r="3" /><circle cx="17" cy="8" r="3" /><rect x="4" y="15" width="16" height="5" rx="2.5" /><path d="M12 15v5" /></>) },
  { label: "Zoom gallery", icon: (<><rect x="3" y="3" width="18" height="18" rx="2.5" /><circle cx="11" cy="11" r="3.5" /><path d="M17 17l-3.5-3.5" /></>) },
  { label: "Wishlist", icon: (<path d="M12 20.5s-8-4.6-8-10.4A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 8 2.7c0 5.8-8 10.4-8 10.4z" />) },
  { label: "Recently viewed", icon: (<><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" /><path d="M3 4v4.5h4.5M12 7.5V12l3 2" /></>) },
  { label: "Compare", icon: (<><rect x="3" y="4" width="7" height="16" rx="1.5" /><rect x="14" y="4" width="7" height="16" rx="1.5" /><path d="M10 12h4" /></>) },
  { label: "Lightning fast", icon: (<path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12l1-8z" />) },
  { label: "App-style mobile", icon: (<><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M6.5 17h11M10 19.3h.01M14 19.3h.01" /></>) },
];

/** Payment options our Ecommerce plan can connect (Souq itself runs Cash on delivery). */
const PAYMENTS = ["Visa", "Mastercard", "Apple Pay", "Google Pay", "Tabby", "Cash on delivery"];

/** Creative hub diagram: the store at the centre, its shopping features orbiting on a slowly turning ring, with pulses flowing out. */
function FeatureOrbit() {
  const reduce = useReducedMotion();
  const R = 36;
  const nodes = FEATURES.map((f, i) => {
    const a = (i / FEATURES.length) * Math.PI * 2 - Math.PI / 2;
    return { ...f, x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
  });
  return (
    <div className="relative mx-auto mb-6 mt-4 aspect-square w-[92%] max-w-[440px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="souq-spoke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EF5245" />
            <stop offset="1" stopColor="#EC2563" />
          </linearGradient>
          <radialGradient id="souq-glow">
            <stop offset="0" stopColor="#EC2563" stopOpacity="0.16" />
            <stop offset="1" stopColor="#EC2563" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#souq-glow)" />
        <g className={reduce ? "" : "origin-center animate-[spin_60s_linear_infinite]"} style={{ transformBox: "fill-box" }}>
          <circle cx="50" cy="50" r={R} fill="none" stroke="#EC2563" strokeOpacity="0.35" strokeWidth="0.35" strokeDasharray="1 1.6" />
        </g>
        <circle cx="50" cy="50" r="24" fill="none" stroke="#000" strokeOpacity="0.07" strokeWidth="0.3" />
        {nodes.map((n, i) => (
          <g key={n.label}>
            <motion.path
              d={`M50 50 L${n.x} ${n.y}`}
              fill="none"
              stroke="url(#souq-spoke)" strokeWidth="0.4" strokeOpacity="0.55"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.07 }}
            />
            {!reduce && (
              <circle r="0.9" fill="#EC2563">
                <animateMotion dur="2.8s" begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M50 50 L${n.x} ${n.y}`} />
                <animate attributeName="opacity" values="0;1;0" dur="2.8s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
              </circle>
            )}
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className="relative grid aspect-square w-full place-items-center rounded-full bg-a1-gradient text-center text-white shadow-[0_25px_60px_-18px_rgba(236,37,99,0.75)]"
      >
        {!reduce && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#EC2563] opacity-15 [animation-duration:2.8s]" />}
        <span className="relative flex flex-col items-center gap-1">
          <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-9 sm:w-9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 8h14l-1.2 11.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8z" />
            <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
          </svg>
          <span className="text-[0.7rem] font-extrabold leading-none tracking-wide sm:text-sm">SOUQ</span>
          <span className="text-[0.55rem] font-semibold uppercase leading-none tracking-[0.18em] text-white/80 sm:text-[0.6rem]">Online store</span>
        </span>
      </motion.div>
      </div>

      <ul className="contents">
        {nodes.map((n, i) => (
          <li key={n.label} style={{ left: `${n.x}%`, top: `${n.y}%` }} className="absolute w-[4.75rem] -translate-x-1/2 -translate-y-[1.375rem] sm:w-24 sm:-translate-y-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.35 + i * 0.07 }}
            className="group flex flex-col items-center gap-1.5 text-center"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full border border-[#EC2563]/25 bg-white text-[#EC2563] shadow-[0_12px_26px_-12px_rgba(236,37,99,0.6)] transition duration-300 group-hover:scale-110 group-hover:bg-a1-gradient group-hover:text-white sm:h-14 sm:w-14">
              <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {n.icon}
              </svg>
            </span>
            <span className="rounded-full bg-white/90 px-1.5 text-[0.66rem] font-bold leading-tight backdrop-blur sm:text-[0.78rem]">{n.label}</span>
          </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A screenshot that scrolls inside its frame as the section moves through the viewport. */
function Scrolling({ src, alt, w, h, shift, progress, sizes, priority }: { src: string; alt: string; w: number; h: number; shift: number; progress: MotionValue<number>; sizes: string; priority?: boolean }) {
  const reduce = useReducedMotion();
  const y = useTransform(progress, [0.2, 0.8], ["0%", `-${shift}%`]);
  return (
    <motion.div style={reduce ? undefined : { y }} className="will-change-transform">
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </motion.div>
  );
}

function Browser({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`absolute overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)] sm:rounded-2xl ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-black/10 bg-neutral-100 px-3 py-1.5 sm:py-2">
        <span className="flex gap-1" aria-hidden>
          <i className="h-1.5 w-1.5 rounded-full bg-neutral-300 sm:h-2 sm:w-2" />
          <i className="h-1.5 w-1.5 rounded-full bg-neutral-300 sm:h-2 sm:w-2" />
          <i className="h-1.5 w-1.5 rounded-full bg-neutral-300 sm:h-2 sm:w-2" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 font-mono text-[0.55rem] text-neutral-500 sm:text-[0.68rem]">{label}</span>
      </div>
      {children}
    </motion.div>
  );
}

/** Highlighted ecommerce project: desktop home, product page and mobile view in device frames that scroll with the page. */
export function EcommerceShowcase() {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });

  return (
    <section id="ecommerce-showcase" className="relative overflow-x-clip bg-white py-16 text-a1-ink md:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-a1-gradient px-3.5 py-1.5 !text-[0.66rem] text-white">Ecommerce</p>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.05]">
            Souq Online Store. <span className="grad-text">A full online shop.</span>
          </h2>
          <p className="mt-4 text-neutral-600">A UAE electronics store, built to sell on desktop and mobile.</p>
          <FeatureOrbit />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="mr-1 inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-wider text-neutral-500">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#EC2563]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="4" y="10.5" width="16" height="10.5" rx="2" />
                <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
              </svg>
              Secure payments we connect
            </span>
            {PAYMENTS.map((p) => (
              <span key={p} className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[0.72rem] font-semibold text-neutral-700 transition hover:border-[#EC2563]/50 hover:text-[#EC2563]">
                {p}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit souqonlinestore.com <ArrowUpRight />
            </a>
            <Link href="/website-plans" className="inline-flex items-center rounded-full border border-black/15 px-5 py-3 text-[0.9rem] font-bold transition hover:bg-a1-ink hover:text-white">
              See website plans
            </Link>
          </div>
        </Reveal>

        <div ref={stage} className="relative order-first mx-auto w-full lg:order-none max-w-[760px] aspect-[1/0.9]">
          <Browser label="souqonlinestore.com" className="left-0 top-0 w-[86%]">
            <div className="aspect-[16/10] overflow-hidden">
              <Scrolling src="/images/works/souq/home-desktop.webp" alt="Souq Online Store homepage on desktop: hero banners, category row and deals carousels" w={1200} h={1384} shift={46} progress={scrollYProgress} sizes="(min-width: 1024px) 45vw, 90vw" />
            </div>
          </Browser>
          <Browser label="souqonlinestore.com/product/apple-iphone-18-pro-max-256gb" className="bottom-0 right-0 w-[56%]">
            <Image src="/images/works/souq/product-desktop.webp" alt="Souq Online Store product page for the Apple iPhone 18 Pro Max: gallery, price, colour and memory options" width={1200} height={591} sizes="(min-width: 1024px) 28vw, 56vw" className="block h-auto w-full" />
          </Browser>
          <motion.div
            whileHover={{ y: -8, rotate: -1.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="absolute bottom-[-3%] left-[3%] w-[24%] rounded-[1.1rem] border-[3px] border-a1-ink bg-a1-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] sm:rounded-[1.6rem] sm:border-4"
          >
            <div className="aspect-[390/800] overflow-hidden rounded-[0.85rem] bg-white sm:rounded-[1.3rem]">
              <Scrolling src="/images/works/souq/home-mobile.webp" alt="Souq Online Store on a phone: responsive mobile homepage with app-style bottom navigation" w={390} h={990} shift={19} progress={scrollYProgress} sizes="(min-width: 1024px) 14vw, 24vw" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
