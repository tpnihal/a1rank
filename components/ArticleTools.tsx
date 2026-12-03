"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; label: string };

/** Table of contents that highlights the section currently being read. */
export function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((x) => document.getElementById(x.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The section whose top most recently passed under the header.
      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= 180) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <ol className="border-l border-a1-ink/10">
      {items.map((x, i) => {
        const on = x.id === active;
        return (
          <li key={x.id}>
            <a
              href={`#${x.id}`}
              aria-current={on ? "location" : undefined}
              className={`-ml-px grid grid-cols-[1.6rem_1fr] border-l-2 py-2 pl-4 text-[0.9rem] leading-snug transition-colors ${
                on ? "border-a1-pink font-bold text-a1-ink" : "border-transparent font-medium text-a1-stone hover:text-a1-ink"
              }`}
            >
              <span className={`font-mono text-[0.68rem] leading-[1.9] ${on ? "text-a1-pink" : "text-a1-ash"}`}>{String(i + 1).padStart(2, "0")}</span>
              {x.label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

const ICONS = {
  whatsapp: {
    viewBox: "0 0 32 32",
    d: "M16.04 3C8.84 3 3 8.83 3 16.02c0 2.3.6 4.54 1.75 6.52L3 29l6.64-1.74a13 13 0 0 0 6.4 1.64h.01c7.19 0 13.03-5.84 13.03-13.03C29.08 8.84 23.23 3 16.04 3Zm0 23.7h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.23-3.94 1.03 1.05-3.84-.26-.4a10.7 10.7 0 0 1-1.65-5.73c0-5.94 4.84-10.77 10.8-10.77 5.95 0 10.78 4.83 10.78 10.78 0 5.94-4.84 10.67-10.87 10.67Zm5.93-8.07c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.22.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.6-1.91-1.8-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.22-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.12-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.57 4.92.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z",
  },
  linkedin: {
    viewBox: "0 0 24 24",
    d: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
  },
  x: {
    viewBox: "0 0 24 24",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
  },
  facebook: {
    viewBox: "0 0 24 24",
    d: "M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5v3.2h2.7v8h3.3Z",
  },
} as const;

/** Share links plus a copy-link button. `vertical` stacks them for the side rail. */
export function ShareButtons({ url, title, vertical = false }: { url: string; title: string; vertical?: boolean }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { key: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { key: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { key: "x", label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { key: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ] as const;
  const btn =
    "flex h-10 w-10 items-center justify-center rounded-full text-a1-ink ring-1 ring-inset ring-a1-ink/15 transition hover:-translate-y-0.5 hover:bg-a1-gradient hover:text-white hover:ring-transparent";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <ul className={`flex gap-2 ${vertical ? "flex-col" : "flex-wrap items-center"}`}>
      {links.map((l) => (
        <li key={l.key}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.label}`} title={`Share on ${l.label}`} className={btn}>
            <svg viewBox={ICONS[l.key].viewBox} className="h-[1.05rem] w-[1.05rem]" fill="currentColor" aria-hidden>
              <path d={ICONS[l.key].d} />
            </svg>
          </a>
        </li>
      ))}
      <li className="relative">
        <button type="button" onClick={copy} aria-label="Copy link" title="Copy link" className={btn}>
          <svg viewBox="0 0 24 24" className="h-[1.05rem] w-[1.05rem]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {copied ? <path d="M5 12.5l4.5 4.5L19 7" /> : <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />}
          </svg>
        </button>
        <span role="status" className={`pointer-events-none absolute whitespace-nowrap rounded-full bg-a1-ink px-2.5 py-1 text-[0.7rem] font-semibold text-white transition-opacity ${vertical ? "left-12 top-1.5" : "-top-8 left-1/2 -translate-x-1/2"} ${copied ? "opacity-100" : "opacity-0"}`}>
          {copied ? "Link copied" : ""}
        </span>
      </li>
    </ul>
  );
}
