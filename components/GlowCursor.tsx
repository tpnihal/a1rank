"use client";

import { useEffect, useRef } from "react";

/**
 * Spark trail for the pointer, only inside sections marked with `data-glow`.
 * Nothing is drawn while the mouse rests: moving it throws out small soft sparks in mixed brand
 * colours (coral, pink, plus amber and violet tints) that scatter, drift and fade away. Stopping
 * the mouse lets the last sparks die out and the animation loop stops completely.
 * Real mouse only (no touch), off for prefers-reduced-motion. One fixed canvas with
 * pointer-events none, so there is no layout shift and the page itself is never repainted.
 */

const COLOURS = [
  "239,82,69", // coral
  "240,70,81", // red
  "236,37,99", // pink
  "255,122,89", // light coral
  "255,176,92", // amber
  "255,120,190", // rose
  "167,139,250", // violet
];
const MAX = 90;
const SPRITE = 64;

type Spark = { x: number; y: number; vx: number; vy: number; life: number; ttl: number; size: number; c: number };

export default function GlowCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // One soft glowing dot per colour, drawn once and reused for every spark.
    const sprites = COLOURS.map((rgb) => {
      const s = document.createElement("canvas");
      s.width = s.height = SPRITE;
      const g = s.getContext("2d")!;
      const grad = g.createRadialGradient(SPRITE / 2, SPRITE / 2, 0, SPRITE / 2, SPRITE / 2, SPRITE / 2);
      grad.addColorStop(0, "rgba(255,255,255,0.95)");
      grad.addColorStop(0.12, `rgba(${rgb},0.9)`);
      grad.addColorStop(0.4, `rgba(${rgb},0.28)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, SPRITE, SPRITE);
      return s;
    });

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const sparks: Spark[] = [];
    let raf = 0;
    let last = 0;
    let px = 0, py = 0, has = false;
    let carry = 0; // travelled distance not yet turned into sparks

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3) || 1;
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.ttl) {
          sparks[i] = sparks[sparks.length - 1];
          sparks.pop();
          continue;
        }
        const drag = Math.pow(0.94, dt);
        p.vx *= drag;
        p.vy = p.vy * drag - 0.012 * dt; // drifts up a touch, like an ember
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const t = p.life / p.ttl;
        // quick fade in, long soft fade out
        const a = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        const size = p.size * (1 - 0.55 * t);
        ctx.globalAlpha = a * (0.4 + 0.6 * a);
        ctx.drawImage(sprites[p.c], p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      if (sparks.length) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      if (sparks.length >= MAX) return;
      const ang = Math.random() * Math.PI * 2;
      const speed = 0.3 + Math.random() * 1.5;
      const big = Math.random() < 0.18;
      sparks.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        // scatter in every direction, with a little of the mouse's own momentum
        vx: Math.cos(ang) * speed + dx * 0.05,
        vy: Math.sin(ang) * speed + dy * 0.05,
        life: 0,
        ttl: 30 + Math.random() * 34, // frames at 60 fps: about 0.5 to 1.05 s
        size: big ? 34 + Math.random() * 18 : 10 + Math.random() * 16,
        c: (Math.random() * COLOURS.length) | 0,
      });
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX, y = e.clientY;
      const inZone = !!(e.target as Element | null)?.closest?.("[data-glow]");
      if (!inZone || !has) {
        px = x; py = y; has = inZone; carry = 0;
        return;
      }
      const dx = x - px, dy = y - py;
      const dist = Math.hypot(dx, dy);
      px = x; py = y;
      if (dist > 200) return; // a jump, not a move
      carry += dist;
      const n = Math.min(Math.floor(carry / 9), 6); // one spark every ~9 px of travel
      if (!n) return;
      carry -= n * 9;
      for (let i = 0; i < n; i++) {
        const f = (i + 1) / n;
        spawn(x - dx * (1 - f), y - dy * (1 - f), dx, dy);
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const leave = () => { has = false; };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="glow-cursor" />;
}
