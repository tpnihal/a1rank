"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";

const URL = "https://souqonlinestore.com";
const FEATURES = [
  "Mobile-first storefront with category menus and search",
  "Product pages with photos, key specs and similar products",
  "Add to cart, wishlist and a WhatsApp price check on every product",
  "Cash on delivery, genuine-product and fast UAE delivery messaging",
  "Deals, banners and product carousels on the homepage",
  "A dedicated mobile layout with a bottom app-style navigation bar",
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
          <p className="mt-4 text-neutral-600">
            Our latest big ecommerce build: a UAE electronics store covering phones, laptops, gaming, audio and wearables, designed to look sharp and sell on desktop and on mobile.
          </p>
          <ul className="mt-6 space-y-2.5">
            {FEATURES.map((f) => (
              <li key={f} className="flex gap-3 text-[0.95rem]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-a1-coral" aria-hidden />
                {f}
              </li>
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
