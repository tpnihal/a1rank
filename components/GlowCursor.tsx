"use client";

import { useEffect, useRef } from "react";

/**
 * Soft "AI" glow that trails the pointer, only inside sections marked with `data-glow`.
 * A small dot follows the pointer closely and a blurred coral → pink → violet orb lags behind it.
 * Real mouse only (no touch), switched off for prefers-reduced-motion. It is fixed, pointer-events
 * none and moves with transform/opacity only, so there is no layout shift and no paint of the page.
 */
export default function GlowCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current, o = orb.current, h = halo.current;
    if (!d || !o || !h) return;

    const root = document.documentElement;
    root.classList.add("glow-ready");
    let tx = -500, ty = -500; // pointer
    let ox = tx, oy = ty; // orb (slow)
    let hx = tx, hy = ty; // halo (slower)
    let active = false;
    let raf = 0;

    const show = (on: boolean) => {
      if (on === active) return;
      active = on;
      root.classList.toggle("glow-on", on);
      d.style.opacity = o.style.opacity = h.style.opacity = on ? "1" : "0";
      if (on && !raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      ox += (tx - ox) * 0.14;
      oy += (ty - oy) * 0.14;
      hx += (tx - hx) * 0.06;
      hy += (ty - hy) * 0.06;
      d.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      o.style.transform = `translate3d(${ox}px,${oy}px,0)`;
      h.style.transform = `translate3d(${hx}px,${hy}px,0)`;
      const settled = Math.abs(tx - hx) < 0.3 && Math.abs(ty - hy) < 0.3;
      raf = active || !settled ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const inZone = !!(e.target as Element | null)?.closest?.("[data-glow]");
      if (inZone && !active) {
        // jump in place instead of flying in from the last spot
        ox = hx = tx = e.clientX;
        oy = hy = ty = e.clientY;
      }
      tx = e.clientX;
      ty = e.clientY;
      show(inZone);
    };
    const leave = () => show(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("glow-ready", "glow-on");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden className="glow-cursor">
      <div ref={halo} className="glow-cursor__halo" />
      <div ref={orb} className="glow-cursor__orb" />
      <div ref={dot} className="glow-cursor__dot" />
    </div>
  );
}
