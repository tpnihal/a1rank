"use client";

import { useEffect } from "react";

/**
 * Light deterrent against casual copying (right-click, image save, copy, view-source / devtools
 * shortcuts, print, screenshots when the tab loses focus). It cannot stop determined users and
 * cannot block phone or OS screenshots. It never touches form fields or links, and crawlers still
 * read the full HTML because every rule is applied after hydration on the client only.
 * The owner turns everything off with /api/owner?key=... (sets a cookie on their own browser).
 */
const isField = (t: EventTarget | null) =>
  t instanceof Element && !!t.closest("input,textarea,select,[contenteditable='true'],[contenteditable='']");

const WATERMARK = (() => {
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='260' height='170'><text x='130' y='90' text-anchor='middle' transform='rotate(-24 130 85)' font-family='Arial,sans-serif' font-size='17' font-weight='700' fill='%23888' fill-opacity='.16'>a1rank.com</text></svg>";
  return `url("data:image/svg+xml,${svg.replace(/#/g, "%23")}")`;
})();

export default function ContentGuard() {
  useEffect(() => {
    if (/(?:^|;\s*)a1_owner=1/.test(document.cookie)) return;
    const root = document.documentElement;
    root.classList.add("a1-guard");

    const mark = document.createElement("div");
    mark.setAttribute("aria-hidden", "true");
    mark.style.cssText = `position:fixed;inset:0;z-index:2147483000;pointer-events:none;background-image:${WATERMARK};background-repeat:repeat`;
    // Added on first interaction (or after 8 s), never during load, so it can't become the LCP element.
    let placed = false;
    const place = () => {
      if (placed) return;
      placed = true;
      document.body.appendChild(mark);
    };
    const first = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"];
    first.forEach((n) => window.addEventListener(n, place, { once: true, passive: true }));
    const timer = window.setTimeout(place, 8000);

    // Only after the visitor has interacted, so loading/measuring tools never see a hidden page.
    let active = false;
    const arm = () => { active = true; };
    ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"].forEach((n) =>
      window.addEventListener(n, arm, { once: true, passive: true }));
    const hide = () => { if (active) root.classList.add("a1-away"); };
    const show = () => root.classList.remove("a1-away");
    const onVis = () => (document.hidden ? hide() : show());

    const block = (e: Event) => {
      if (!isField(e.target)) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "printscreen") {
        hide();
        try { navigator.clipboard?.writeText(" "); } catch {}
        setTimeout(show, 1500);
        return;
      }
      if (isField(e.target)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (
        k === "f12" ||
        (mod && ["s", "u", "p"].includes(k)) ||
        (mod && e.shiftKey && ["i", "j", "c"].includes(k)) ||
        (e.metaKey && e.altKey && ["i", "j", "u"].includes(k)) ||
        (e.metaKey && e.shiftKey && ["3", "4", "5"].includes(k))
      ) {
        e.preventDefault();
        if (e.metaKey && e.shiftKey) { hide(); setTimeout(show, 1500); }
      }
    };

    const evs: [string, EventListener][] = [
      ["contextmenu", block],
      ["dragstart", block],
      ["copy", block],
      ["cut", block],
      ["selectstart", block],
    ];
    evs.forEach(([n, f]) => document.addEventListener(n, f));
    document.addEventListener("keydown", onKey);
    document.addEventListener("keyup", onKey);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", hide);
    window.addEventListener("focus", show);
    window.addEventListener("beforeprint", hide);
    window.addEventListener("afterprint", show);

    return () => {
      evs.forEach(([n, f]) => document.removeEventListener(n, f));
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keyup", onKey);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("blur", hide);
      window.removeEventListener("focus", show);
      window.removeEventListener("beforeprint", hide);
      window.removeEventListener("afterprint", show);
      mark.remove();
      window.clearTimeout(timer);
      first.forEach((n) => window.removeEventListener(n, place));
      root.classList.remove("a1-guard", "a1-away");
    };
  }, []);
  return null;
}
