"use client";

import { useEffect, useRef } from "react";
import { SEKRA_MARK_PATHS } from "./logo";
import { prefersReducedMotion } from "./hooks";

/* ------------------------------------------------------------------ */
/* Custom cursor: small ring that trails a dot; grows over links       */
/* ------------------------------------------------------------------ */

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("sk-has-cursor");
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      ring.current?.classList.toggle("is-hover", !!t?.closest("a,button,input,[data-hover]"));
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("sk-has-cursor");
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="sk-cursor-ring" aria-hidden />
      <div ref={dot} className="sk-cursor-dot" aria-hidden />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll progress bar under the nav                                   */
/* ------------------------------------------------------------------ */

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return <div ref={bar} className="sk-progress" aria-hidden />;
}

/* ------------------------------------------------------------------ */
/* Particle bird: dots sampled from the mark, scattered by the cursor  */
/* ------------------------------------------------------------------ */

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number };

export function ParticleBird() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = prefersReducedMotion();
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // sample the mark on a grid inside a fitted box
      const size = Math.min(w * (w < 700 ? 0.95 : 0.62), h * 0.95);
      const scale = size / 110;
      const ox = (w - 100 * scale) / 2;
      const oy = (h - 110 * scale) / 2;
      const paths = SEKRA_MARK_PATHS.map((d) => new Path2D(d));
      const step = Math.max(4, Math.round(size / 95));
      const probe = document.createElement("canvas").getContext("2d");
      if (!probe) return;
      dots = [];
      for (let py = 0; py < h; py += step) {
        for (let px = 0; px < w; px += step) {
          const lx = (px - ox) / scale;
          const ly = (py - oy) / scale;
          if (lx < 0 || ly < 0 || lx > 100 || ly > 110) continue;
          if (paths.some((p) => probe.isPointInPath(p, lx, ly))) {
            dots.push({ hx: px, hy: py, x: px, y: py, vx: 0, vy: 0, r: step * 0.22 });
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const R = 120;
        if (dist < R && dist > 0) {
          const f = (1 - dist / R) * 6;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.hx - d.x) * 0.05;
        d.vy += (d.hy - d.y) * 0.05;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        const near = Math.max(0, 1 - Math.hypot(d.x - mouse.x, d.y - mouse.y) / 220);
        ctx.fillStyle = near > 0.05 ? `rgba(214,242,58,${0.35 + near * 0.65})` : "rgba(200,200,192,0.35)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !still) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });

    build();
    draw();
    io.observe(canvas);
    const section = canvas.parentElement ?? canvas;
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", build);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", build);
    };
  }, []);

  return <canvas ref={ref} className="sk-particles" data-parallax="-0.12" aria-hidden />;
}
