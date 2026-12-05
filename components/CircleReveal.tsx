"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Scroll-driven "circle reveal": a small black dot on white grows until it fills the screen,
 * handing off seamlessly to the dark section below. Transform and opacity only (no layout work);
 * the circle is drawn at full size and scaled down, so its edge stays sharp.
 * Reduced motion: the block is hidden and the page simply goes from white to dark.
 */
const DOT = 120; // starting diameter in px

export function CircleReveal() {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef(0.05);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "start start"] });

  useEffect(() => {
    const set = () => {
      const vmax = Math.max(window.innerWidth, window.innerHeight);
      start.current = DOT / (1.6 * vmax);
    };
    set();
    window.addEventListener("resize", set, { passive: true });
    return () => window.removeEventListener("resize", set);
  }, []);

  // Grows while the block scrolls in (about 80% of one screen), so the screen is black in a few notches.
  const scale = useTransform(scrollYProgress, (p) => {
    const t = Math.min(Math.max(p, 0), 1);
    const eased = t * t; // quick but smooth
    return start.current + (1 - start.current) * eased;
  });
  const arrow = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <div ref={track} aria-hidden className="relative h-[60vh] bg-white motion-reduce:hidden">
      <div className="absolute inset-0 overflow-x-clip">
        <motion.div
          style={{ scale }}
          className="absolute left-1/2 top-[70%] -ml-[80vmax] -mt-[80vmax] h-[160vmax] w-[160vmax] rounded-full bg-a1-ink will-change-transform"
        />
        <motion.svg
          style={{ opacity: arrow }}
          viewBox="0 0 24 24"
          className="absolute left-1/2 top-[70%] -ml-3 -mt-3 h-6 w-6 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M6 13l6 6 6-6" />
        </motion.svg>
      </div>
    </div>
  );
}
