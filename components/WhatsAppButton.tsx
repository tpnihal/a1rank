"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const NUMBER = "971503307246";
const MESSAGE = "Hi A1 Rank, I'd like to know more about your services";
const MESSAGE_AR = "مرحبًا A1 Rank، أود معرفة المزيد عن خدماتكم";
const hrefFor = (m: string) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(m)}`;

// Floating WhatsApp chat button, shown on every page. Sits bottom-right with a safe-area
// offset so it clears the footer and phone home bars; the label appears after a short delay.
export function WhatsAppButton({ lang = "en" }: { lang?: "en" | "ar" }) {
  const ar = lang === "ar";
  const reduce = useReducedMotion();
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const open = setTimeout(() => setShowLabel(true), 3500);
    const close = setTimeout(() => setShowLabel(false), 11000);
    return () => {
      clearTimeout(open);
      clearTimeout(close);
    };
  }, []);

  return (
    <motion.div
      className="fixed right-4 z-40 flex items-center gap-3 sm:right-6"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
    >
      <AnimatePresence>
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-a1-ink shadow-lg"
          >
            {ar ? "تحدث معنا" : "Chat with us"}
          </motion.span>
        )}
      </AnimatePresence>
      <a
        href={hrefFor(ar ? MESSAGE_AR : MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ar ? "تواصل مع A1 Rank عبر واتساب" : "Chat with A1 Rank on WhatsApp"}
        title={ar ? "تحدث معنا عبر واتساب" : "Chat with us on WhatsApp"}
        onMouseEnter={() => setShowLabel(true)}
        onFocus={() => setShowLabel(true)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-95"
      >
        {!reduce && <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40 [animation-duration:2.6s]" />}
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.04 3C8.84 3 3 8.83 3 16.02c0 2.3.6 4.54 1.75 6.52L3 29l6.64-1.74a13 13 0 0 0 6.4 1.64h.01c7.19 0 13.03-5.84 13.03-13.03C29.08 8.84 23.23 3 16.04 3Zm0 23.7h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.23-3.94 1.03 1.05-3.84-.26-.4a10.7 10.7 0 0 1-1.65-5.73c0-5.94 4.84-10.77 10.8-10.77 5.95 0 10.78 4.83 10.78 10.78 0 5.94-4.84 10.67-10.87 10.67Zm5.93-8.07c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.22.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.6-1.91-1.8-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.22-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.12-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.57 4.92.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </a>
    </motion.div>
  );
}
