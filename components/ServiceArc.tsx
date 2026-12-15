"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { IconKey } from "@/lib/site";
import { ArrowUpRight, ServiceIcon } from "./Icons";

export type ArcItem = { slug: string; href: string; icon: IconKey; label: string; title: string; line: string };
type Props = { items: ArcItem[]; open: string; prev: string; next: string; rtl?: boolean };

const mod = (a: number, n: number) => ((a % n) + n) % n;
const smooth = (t: number) => t * t * (3 - 2 * t);
const TONES = ["arc-ink", "arc-grad", "arc-soft", "arc-line"];

/**
 * Services as a shelf bent into an arc that recedes into depth. The centre card turns to face the viewer.
 * One rAF loop that only runs while the shelf is moving, CSS 3D transforms, no libraries.
 */
export function ServiceArc({ items, open, prev, next, rtl }: Props) {
  const N = items.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const tapeRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const st = useRef({ s: 0, T: 0, H: 320, dragging: false, moved: false, x0: 0, T0: 0, raf: 0, last: 0, tx: 0, ty: 0, tix: 0, tiy: 0, active: 0, reduce: false });
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const [ready, setReady] = useState(false);

  const render = useCallback(() => {
    const q = st.current;
    const H = q.H;
    const ws = (H * 142) / 840, d = (H * 474) / 900, gap = H * 0.035;
    const narrow = window.innerWidth < 768;
    const U = narrow ? H * 1.05 : H * 1.3, P = 1400;
    for (let i = 0; i < N; i++) {
      const el = tapeRefs.current[i];
      if (!el) continue;
      let r = mod(i - q.s + N / 2, N) - N / 2;
      const a = Math.abs(r);
      const B = a < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5;
      const u = r * (ws + gap) + (d - ws + 1.4 * gap) * B;
      if (Math.abs(u) > U * 2.4) { el.style.visibility = "hidden"; continue; }
      el.style.visibility = "visible";
      const o = smooth(Math.max(0, 1 - a));
      const sc = 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));
      const k = 1 / sc;
      const z = P * (1 - k) + o * H * 0.1;
      const x = xs(u, U) * k;
      const y = (H * 0.5 * (1 - sc) * 0.42 + o * H * 0.012) * k;
      const ry = Math.sign(u) * Math.min(1, Math.abs(u) / U) * 26 * (1 - o) - 90 * o + q.tiy * o;
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${(q.tix * o).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      el.style.zIndex = String(Math.round(3000 + z));
      el.style.setProperty("--shade-s", String(Math.min(0.6, o * 0.55 + (1 - sc) * 0.32).toFixed(3)));
      el.style.setProperty("--shade-c", String(((1 - o) * 0.82).toFixed(3)));
      el.tabIndex = a < 0.5 ? 0 : -1;
    }
    const idx = mod(Math.round(q.s), N);
    if (idx !== q.active) {
      setPrevActive(q.active);
      setDir(Math.sign(q.T - q.s) || 1);
      q.active = idx;
      setActive(idx);
    }
  }, [N]);

  const loop = useCallback((t: number) => {
    const q = st.current;
    const dt = Math.min(0.05, (t - (q.last || t)) / 1000);
    q.last = t;
    const k = q.dragging ? 18 : 5.2;
    q.s += (q.T - q.s) * (1 - Math.exp(-k * dt));
    q.tiy += (q.ty - q.tiy) * (1 - Math.exp(-7 * dt));
    q.tix += (q.tx - q.tix) * (1 - Math.exp(-7 * dt));
    if (Math.abs(q.T - q.s) < 0.0008) q.s = q.T;
    render();
    const busy = q.s !== q.T || Math.abs(q.ty - q.tiy) > 0.02 || Math.abs(q.tx - q.tix) > 0.02;
    q.raf = busy ? requestAnimationFrame(loop) : 0;
    if (!busy) q.last = 0;
  }, [render]);

  const kick = useCallback(() => {
    const q = st.current;
    if (q.reduce) { q.s = q.T; q.tix = q.tx; q.tiy = q.ty; render(); return; }
    if (!q.raf) q.raf = requestAnimationFrame(loop);
  }, [loop, render]);

  const go = useCallback((delta: number) => { const q = st.current; q.T = Math.round(q.T) + delta; kick(); }, [kick]);
  const goTo = useCallback((i: number) => { const q = st.current; const base = Math.round(q.T); q.T = base + (mod(i - base + N / 2, N) - N / 2); kick(); }, [N, kick]);

  useEffect(() => {
    const q = st.current;
    const stage = stageRef.current!;
    q.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      const h = parseFloat(getComputedStyle(stage).getPropertyValue("--arc-h")) || (stage.clientHeight - 100);
      q.H = h;
      render();
    };
    measure();
    setReady(true);
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => { ro.disconnect(); cancelAnimationFrame(q.raf); q.raf = 0; };
  }, [render]);

  // drag / swipe, wheel (horizontal only, so the page still scrolls), keys
  useEffect(() => {
    const stage = stageRef.current!;
    const q = st.current;
    const step = () => (q.H * 142) / 840 + q.H * 0.035;
    const down = (e: PointerEvent) => { q.dragging = true; q.moved = false; q.x0 = e.clientX; q.T0 = q.T; };
    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (q.dragging) {
        const dx = e.clientX - q.x0;
        if (!q.moved && Math.abs(dx) > 6) { q.moved = true; try { stage.setPointerCapture(e.pointerId); } catch {} }
        if (q.moved) { q.T = q.T0 - dx / step(); kick(); }
      } else if (e.pointerType === "mouse") {
        const mx = (e.clientX - r.left - r.width / 2) / (r.width / 2), my = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        q.ty = mx * 7; q.tx = -my * 4; kick();
      }
    };
    const up = () => {
      if (!q.dragging) return;
      q.dragging = false;
      if (q.moved) { q.T = Math.round(q.T); kick(); setTimeout(() => (q.moved = false), 0); }
    };
    const leave = () => { q.ty = 0; q.tx = 0; kick(); };
    let idle = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      q.T += (e.deltaX / step()) * 0.5; kick();
      clearTimeout(idle); idle = window.setTimeout(() => { q.T = Math.round(q.T); kick(); }, 160);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("wheel", wheel, { passive: false });
    stage.addEventListener("keydown", key);
    return () => {
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("wheel", wheel);
      stage.removeEventListener("keydown", key);
    };
  }, [kick, go]);

  useEffect(() => {
    if (prevActive === null) return;
    const t = setTimeout(() => setPrevActive(null), 700);
    return () => clearTimeout(t);
  }, [prevActive, active]);

  const cur = items[active];
  const old = prevActive !== null ? items[prevActive] : null;

  return (
    <div className={`arc ${ready ? "arc-ready" : ""}`} dir="ltr">
      <div ref={stageRef} className="arc-stage" role="group" aria-roledescription="carousel" tabIndex={-1}>
        <span className="arc-floor" aria-hidden />
        <div className="arc-origin">
          {items.map((s, i) => (
            <Link
              key={s.slug}
              ref={(el) => { tapeRefs.current[i] = el; }}
              href={s.href}
              aria-label={s.title}
              draggable={false}
              className={`arc-tape ${TONES[i % TONES.length]}`}
              onClick={(e) => {
                const q = st.current;
                if (q.moved) { e.preventDefault(); return; }
                if (mod(Math.round(q.T), N) !== i) { e.preventDefault(); goTo(i); }
              }}
            >
              <span className="arc-face arc-spine">
                <span className="arc-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="arc-ic"><ServiceIcon name={s.icon} className="h-full w-full" /></span>
                <span className="arc-vt" dir={rtl ? "rtl" : "ltr"}>{s.label}</span>
              </span>
              <span className="arc-face arc-cover">
                <span className="arc-cic"><ServiceIcon name={s.icon} className="h-full w-full" /></span>
                <span className="arc-cn">{String(i + 1).padStart(2, "0")}</span>
                <span className="arc-ct" dir={rtl ? "rtl" : "ltr"}>{s.label}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="arc-row">
        <button type="button" className="arc-btn" onClick={() => go(-1)} aria-label={prev}>
          <svg width="24" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M6 1L1 6l5 5M1 6h24" /></svg>
        </button>
      <div className="arc-cap" dir={rtl ? "rtl" : "ltr"} aria-live="polite">
        <div className="arc-mask">
          {old ? <span key={`o${prevActive}`} className="arc-line arc-out" style={{ ["--d" as string]: dir }}>{old.title}</span> : null}
          <h3 key={`n${active}`} className={`arc-line arc-title ${old ? "arc-in" : ""}`} style={{ ["--d" as string]: dir }}>{cur.title}</h3>
        </div>
        <div className="arc-mask arc-mask-p">
          {old ? <span key={`po${prevActive}`} className="arc-line arc-out" style={{ ["--d" as string]: dir }}>{old.line}</span> : null}
          <p key={`pn${active}`} className={`arc-line arc-desc ${old ? "arc-in" : ""}`} style={{ ["--d" as string]: dir }}>{cur.line}</p>
        </div>
        <Link href={cur.href} className="arc-open">
          {open} <ArrowUpRight />
        </Link>
      </div>
        <button type="button" className="arc-btn" onClick={() => go(1)} aria-label={next}>
          <svg width="24" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M19 1l5 5-5 5M24 6H0" /></svg>
        </button>
      </div>

      <div className="arc-rule" role="tablist" aria-hidden>
        <span className="arc-dot" style={{ left: `${(active / (N - 1)) * 100}%` }} />
        {items.map((s, i) => (
          <button key={s.slug} type="button" tabIndex={-1} className={`arc-tick ${i === active ? "on" : ""}`} style={{ left: `${(i / (N - 1)) * 100}%` }} onClick={() => goTo(i)}>
            <i />
            <b>{i + 1}</b>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Screen-space x for arc length u: integral of the depth scale, packs far tapes tighter. Cached table, 2px steps. */
let XS: Float32Array | null = null;
let XU = 0;
function xs(u: number, U: number) {
  if (!XS || XU !== U) {
    XU = U;
    const n = Math.ceil((U * 3) / 2) + 2;
    XS = new Float32Array(n);
    let acc = 0;
    for (let i = 1; i < n; i++) { acc += 2 / (1 + Math.pow((i * 2) / U, 1.6)); XS[i] = acc; }
  }
  const idx = Math.min(XS.length - 1, Math.abs(u) / 2);
  const lo = Math.floor(idx), f = idx - lo;
  const v = XS[lo] + (XS[Math.min(XS.length - 1, lo + 1)] - XS[lo]) * f;
  return Math.sign(u) * v;
}
