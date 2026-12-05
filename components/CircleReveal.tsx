"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Scroll-driven "circle reveal": a small black dot on white grows until it fills the screen,
 * handing off seamlessly to the dark section below. Transform and opacity only (no layout work);
 * the circle is drawn at full size and scaled down, so its edge stays sharp.
 * Reduced motion: the block is hidden and the page simply goes from white to dark.
 */
const DOT = 84; // starting diameter in px

export function CircleReveal() {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef(0.05);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const set = () => {
      const vmax = Math.max(window.innerWidth, window.innerHeight);
      start.current = DOT / (1.5 * vmax);
    };
    set();
    window.addEventListener("resize", set, { passive: true });
    return () => window.removeEventListener("resize", set);
  }, []);

  // Grow over the first 80% of the track, then hold full black for a beat.
  const scale = useTransform(scrollYProgress, (p) => {
    const t = Math.min(Math.max(p / 0.8, 0), 1);
    const eased = t * t * t; // slow start, fast finish, like the reference
    return start.current + (1 - start.current) * eased;
  });
  const arrow = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={track} aria-hidden className="relative h-[160vh] bg-white motion-reduce:hidden md:h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ scale }}
          className="absolute left-1/2 top-1/2 -ml-[75vmax] -mt-[75vmax] h-[150vmax] w-[150vmax] rounded-full bg-a1-ink will-change-transform"
        />
        <motion.svg
          style={{ opacity: arrow }}
          viewBox="0 0 24 24"
          className="absolute left-1/2 top-1/2 -ml-3 -mt-3 h-6 w-6 text-white"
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
