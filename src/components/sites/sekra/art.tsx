"use client";

import { useEffect, useId, useRef } from "react";
import { prefersReducedMotion } from "./hooks";

/* Deterministic pseudo-random so server and client render the same SVG. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const LIME = "#D6F23A";

/* ------------------------------------------------------------------ */
/* Hero: horizontal light streaks (stand-in for the rendered hero art) */
/* ------------------------------------------------------------------ */

type Streak = { y: number; x: number; len: number; w: number; speed: number; lime: boolean; a: number };

export function HeroStreaks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rand = rng(7);
    const still = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let streaks: Streak[] = [];
    let mx = 0;
    let my = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      streaks = Array.from({ length: 16 }, (_, i) => {
        const band = 0.22 + rand() * 0.5;
        return {
          y: h * band,
          x: rand() * w,
          len: w * (0.35 + rand() * 0.7),
          w: 2 + rand() * 16,
          speed: 0.15 + rand() * 0.6,
          lime: i === 3 || i === 11,
          a: 0.15 + rand() * 0.55,
        };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const s of streaks) {
        const drift = still ? 0 : Math.sin(t * 0.0004 * s.speed + s.y) * 40;
        const x = ((s.x + (still ? 0 : t * 0.02 * s.speed)) % (w + s.len)) - s.len * 0.5 + drift;
        const y = s.y + my * 14 * s.speed;
        const g = ctx.createLinearGradient(x, 0, x + s.len, 0);
        const c = s.lime ? "214,242,58" : "235,235,230";
        g.addColorStop(0, `rgba(${c},0)`);
        g.addColorStop(0.55, `rgba(${c},${s.lime ? 0.95 : s.a})`);
        g.addColorStop(0.8, `rgba(${c},${s.lime ? 0.6 : s.a * 0.5})`);
        g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        // tapered streak: thick in the middle, sharp at the ends
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + s.len * 0.6, y - s.w + mx * 6, x + s.len, y);
        ctx.quadraticCurveTo(x + s.len * 0.6, y + s.w * 0.35, x, y);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = !still && visible ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    build();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", build);
    window.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="sk-hero-canvas" data-parallax="-0.45" aria-hidden />;
}

/* ------------------------------------------------------------------ */
/* Ribbon art: fan of fine lines, used for cards and journal tiles     */
/* ------------------------------------------------------------------ */

export type RibbonVariant = "sense" | "decide" | "strike" | "mist";

export function RibbonArt({ variant, className }: { variant: RibbonVariant; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const W = 600;
  const H = 750;
  const lines: string[] = [];
  const n = variant === "strike" ? 34 : 70;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    let d = "";
    for (let s = 0; s <= 40; s++) {
      const u = s / 40;
      let x: number;
      let y: number;
      if (variant === "sense") {
        // tall leaf-like fan sweeping up and to the right
        x = 80 + u * 440 + Math.sin(u * 3 + k * 2) * 30;
        y = 700 - u * 620 + Math.sin(k * 6 + u * 2.5) * (40 + 120 * k) * (1 - u * 0.5);
      } else if (variant === "decide") {
        // standing wave of blades
        x = u * W;
        y = 420 + Math.sin(u * 5 + k * 1.5) * 110 * (0.4 + k) - k * 160 + Math.cos(u * 9) * 10;
      } else if (variant === "strike") {
        // fast horizontal streaks
        x = u * W * 1.1 - 30;
        y = 160 + k * 420 + Math.sin(u * 2 + k * 9) * 14;
      } else {
        x = u * W;
        y = 520 + Math.sin(u * 2.4 + k * 3) * 50 - k * 80;
      }
      d += `${s === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    const lime = variant === "strike" ? i > n * 0.45 && i < n * 0.6 : k > 0.35 && k < 0.85;
    lines.push(
      `<path d="${d}" stroke="${lime ? `url(#lg${uid})` : `url(#wg${uid})`}" stroke-width="${variant === "strike" ? 3 : 1.2}" opacity="${(0.35 + 0.65 * Math.sin(k * Math.PI)).toFixed(2)}"/>`,
    );
  }
  const svg = `<defs>
      <linearGradient id="lg${uid}" x1="0" x2="1"><stop offset="0" stop-color="${LIME}" stop-opacity=".15"/><stop offset=".55" stop-color="${LIME}"/><stop offset="1" stop-color="${LIME}" stop-opacity=".2"/></linearGradient>
      <linearGradient id="wg${uid}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#e9e9e4" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
    </defs><g fill="none">${lines.join("")}</g>`;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Eye: monochrome feather study with a lime iris (photo stand-in)     */
/* ------------------------------------------------------------------ */

export function EyeArt({ className }: { className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const rand = rng(42);
  const cx = 520;
  const cy = 380;
  const feathers: string[] = [];
  // head feathers flow backwards (to the left) and slightly down, denser near the eye
  for (let i = 0; i < 900; i++) {
    const x0 = -60 + rand() * 1020;
    const y0 = -40 + rand() * 880;
    const dEye = Math.hypot(x0 - cx, (y0 - cy) * 1.2);
    if (dEye < 92) continue;
    const len = 26 + rand() * (dEye < 220 ? 46 : 110);
    // flow field: swirl around the eye, then sweep left
    const ang = Math.atan2(y0 - cy, x0 - cx);
    const swirl = dEye < 260 ? ang + Math.PI / 2 : Math.PI + 0.25 + (rand() - 0.5) * 0.5;
    const x1 = x0 + Math.cos(swirl) * len;
    const y1 = y0 + Math.sin(swirl) * len;
    const qx = (x0 + x1) / 2 + (rand() - 0.5) * 18;
    const qy = (y0 + y1) / 2 + (rand() - 0.5) * 18;
    const g = Math.round(150 + rand() * 105);
    feathers.push(
      `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="rgb(${g},${g},${g})" stroke-width="${(0.5 + rand() * 1.3).toFixed(2)}" opacity="${(0.18 + rand() * 0.5).toFixed(2)}"/>`,
    );
  }
  const svg = `<defs>
    <radialGradient id="iris${u}" cx=".42" cy=".4" r=".62"><stop offset="0" stop-color="#F1FF7A"/><stop offset=".5" stop-color="${LIME}"/><stop offset=".85" stop-color="#8A9A12"/><stop offset="1" stop-color="#3a420a"/></radialGradient>
    <radialGradient id="head${u}" cx=".55" cy=".45" r=".7"><stop offset="0" stop-color="#6d6d68"/><stop offset=".55" stop-color="#2a2a27"/><stop offset="1" stop-color="#070707"/></radialGradient>
    <linearGradient id="beak${u}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e6e6e0"/><stop offset=".6" stop-color="#9a9a94"/><stop offset="1" stop-color="#3a3a37"/></linearGradient>
    <radialGradient id="shade${u}" cx=".55" cy=".48" r=".62"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient>
    <filter id="soft${u}"><feGaussianBlur stdDeviation=".7"/></filter>
    <filter id="grain${u}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .22 0"/></filter>
  </defs>
  <rect width="900" height="800" fill="url(#head${u})"/>
  <g fill="none" filter="url(#soft${u})" stroke-linecap="round">${feathers.join("")}</g>
  <path d="M650 340C740 322 840 348 910 410L910 500C870 470 810 452 760 448C720 444 680 428 650 410Z" fill="url(#beak${u})" opacity=".9"/>
  <ellipse cx="${cx}" cy="${cy}" rx="92" ry="80" fill="#0c0c0b"/>
  <ellipse cx="${cx}" cy="${cy}" rx="84" ry="72" fill="#1d1d1b"/>
  <circle cx="${cx}" cy="${cy}" r="62" fill="url(#iris${u})"/>
  <circle cx="${cx + 4}" cy="${cy + 2}" r="27" fill="#030303"/>
  <ellipse cx="${cx - 22}" cy="${cy - 24}" rx="11" ry="7" fill="#fff" opacity=".9" transform="rotate(-25 ${cx - 22} ${cy - 24})"/>
  <path d="M${cx - 110} ${cy - 10}C${cx - 60} ${cy - 95} ${cx + 70} ${cy - 105} ${cx + 118} ${cy - 30}" stroke="#121211" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M${cx - 100} ${cy + 20}C${cx - 50} ${cy + 88} ${cx + 60} ${cy + 92} ${cx + 105} ${cy + 30}" stroke="#2c2c29" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>
  <rect width="900" height="800" fill="url(#shade${u})"/>
  <rect width="900" height="800" filter="url(#grain${u})" opacity=".6"/>`;
  return (
    <svg
      viewBox="0 0 900 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
