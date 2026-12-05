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
  {
    label: "Search & categories",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </>
    ),
  },
  {
    label: "Rich product pages",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <circle cx="9" cy="9" r="2" />
        <path d="M21 15l-4.1-4.1a2 2 0 0 0-2.8 0L5 20" />
      </>
    ),
  },
  {
    label: "Cart & wishlist",
    icon: (
      <>
        <circle cx="8.5" cy="20" r="1.25" />
        <circle cx="18" cy="20" r="1.25" />
        <path d="M2.5 3h2.2l2.6 12.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6" />
      </>
    ),
  },
  {
    label: "WhatsApp price check",
    icon: (
      <>
        <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6a8.4 8.4 0 1 1 15.6-4.3z" />
        <path d="M9 10.5h6M9 13.5h3.5" />
      </>
    ),
  },
  {
    label: "Cash on delivery",
    icon: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 12h.01M18 12h.01" />
      </>
    ),
  },
  {
    label: "App-style mobile",
    icon: (
      <>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M6.5 17h11M10 19.3h.01M14 19.3h.01" />
      </>
    ),
  },
];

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
          <ul className="mt-7 grid grid-cols-3 overflow-hidden rounded-2xl border border-black/10 bg-white">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
                className={`group flex flex-col items-center gap-3 px-2 py-5 text-center sm:py-6 ${i % 3 ? "border-l border-black/10" : ""} ${i > 2 ? "border-t border-black/10" : ""}`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-a1-gradient text-white shadow-[0_10px_22px_-10px_rgba(236,37,99,0.7)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 sm:h-12 sm:w-12">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[1.4rem] sm:w-[1.4rem]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {f.icon}
                  </svg>
                </span>
                <span className="text-[0.8rem] font-bold leading-tight sm:text-[0.9rem]">{f.label}</span>
              </motion.li>
            ))}
          </ul>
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
