"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "section";
};

// One observer for every Reveal on the page keeps the cost of dozens of them close to zero.
let observer: IntersectionObserver | null = null;
function observe(el: Element) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer?.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
  }
  observer.observe(el);
  return () => observer?.unobserve(el);
}

/** Fades and lifts content into place the first time it scrolls into view. Motion is CSS (.reveal in globals.css). */
export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    return observe(el);
  }, []);
  const style = { "--reveal-y": `${y}px`, transitionDelay: delay ? `${delay}s` : undefined } as CSSProperties;
  return createElement(as, { ref, className: className ? `reveal ${className}` : "reveal", style }, children);
}
