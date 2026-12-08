"use client";

import { useEffect, useRef, useState } from "react";
import { anatomy } from "./content";

const gold = (
  <linearGradient id="an-gold" x1="0" x2="1">
    <stop offset="0" stopColor="#7a5220" />
    <stop offset="0.35" stopColor="#f0cf8a" />
    <stop offset="0.62" stopColor="#b5843c" />
    <stop offset="1" stopColor="#5e3f15" />
  </linearGradient>
);

// Parti del flacone, dall'alto in basso. h = altezza in px, overlap = quanto rientra nella parte sopra da chiuso.
const parts = [
  {
    h: 64,
    overlap: 0,
    svg: (
      <svg viewBox="0 0 80 64" className="h-full">
        <path d="M14 2h52l10 10v40l-10 10H14L4 52V12z" fill="url(#an-gold)" stroke="#3a260c" strokeOpacity=".4" />
        <path d="M14 2h12v60H14L4 52V12z" fill="#fff" opacity=".12" />
      </svg>
    ),
  },
  {
    h: 70,
    overlap: 58,
    svg: (
      <svg viewBox="0 0 40 70" className="h-full">
        <rect x="12" y="0" width="16" height="14" rx="2" fill="#d9dcde" />
        <rect x="18.5" y="14" width="3" height="56" fill="#cfd4d6" opacity=".8" />
      </svg>
    ),
  },
  {
    h: 26,
    overlap: 56,
    svg: (
      <svg viewBox="0 0 64 26" className="h-full">
        <rect x="6" y="0" width="52" height="12" rx="2" fill="url(#an-gold)" />
        <rect x="0" y="12" width="64" height="14" rx="2" fill="url(#an-gold)" />
      </svg>
    ),
  },
  {
    h: 54,
    overlap: 50,
    svg: (
      <svg viewBox="0 0 54 54" className="h-full">
        <defs>
          <radialGradient id="an-drop" cx=".35" cy=".3">
            <stop offset="0" stopColor="#ffd894" />
            <stop offset=".6" stopColor="#c47a2c" />
            <stop offset="1" stopColor="#4a2a0c" />
          </radialGradient>
        </defs>
        <circle cx="27" cy="27" r="26" fill="url(#an-drop)" />
      </svg>
    ),
  },
  {
    h: 170,
    overlap: 40,
    svg: (
      <svg viewBox="0 0 150 170" className="h-full">
        <defs>
          <linearGradient id="an-glass" x1="0" x2="1">
            <stop offset="0" stopColor="#0e0d0c" />
            <stop offset=".22" stopColor="#3b3631" />
            <stop offset=".3" stopColor="#151311" />
            <stop offset=".85" stopColor="#2a2622" />
            <stop offset="1" stopColor="#0b0a09" />
          </linearGradient>
        </defs>
        <path d="M28 2h94l24 30v124a12 12 0 0 1-12 12H16A12 12 0 0 1 4 156V32z" fill="url(#an-glass)" stroke="#ffffff" strokeOpacity=".14" />
        <path d="M30 40h90v110H30z" fill="none" stroke="#c9a46a" strokeOpacity=".5" />
      </svg>
    ),
  },
];

export function Anatomy() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce) return setP(1);
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const v = Math.min(1, Math.max(0, (-r.top - total * 0.08) / (total * 0.7)));
      setP(v);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const ease = 1 - Math.pow(1 - p, 3);

  return (
    <section ref={ref} className="relative h-[260vh] bg-ink text-paper" aria-labelledby="anatomy-title">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>{gold}</defs>
      </svg>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center overflow-hidden px-4 pt-24 md:pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[55%] size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(202,156,101,0.18),transparent)]"
        />
        <p className="eyebrow text-sand/80">L&apos;anatomia di un flacone</p>
        <h2 id="anatomy-title" className="mt-4 max-w-[680px] text-center font-display text-3xl leading-[1.1] md:text-5xl">
          Un vetro pensato per custodire un ricordo, <em className="font-serif italic text-sand">e rilasciarlo piano.</em>
        </h2>
        <p
          className="mt-4 max-w-[440px] text-center text-sm leading-relaxed text-paper/60 transition-opacity duration-500"
          style={{ opacity: 1 - ease * 0.8 }}
        >
          Ogni flacone pesa 410 grammi: vetro fumé, ottone pieno, un collare rifinito a mano. Scorri per smontarlo.
        </p>

        <div className="relative mt-6 flex flex-1 flex-col items-center md:mt-10" role="list" aria-label="Componenti del flacone">
          {parts.map((part, i) => {
            const info = anatomy[i];
            const gap = 26;
            const marginTop = i === 0 ? 0 : -part.overlap * (1 - ease) + gap * ease;
            const left = info.side === "left";
            return (
              <div
                key={info.label}
                role="listitem"
                className="relative flex justify-center"
                style={{ height: part.h * 0.9, marginTop: marginTop * 0.9, zIndex: i === 3 ? 0 : 10 - i, opacity: i === 3 ? ease : 1 }}
              >
                {part.svg}
                <div
                  className="absolute top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap"
                  style={{
                    [left ? "right" : "left"]: "calc(100% + 12px)",
                    flexDirection: left ? "row-reverse" : "row",
                    opacity: Math.max(0, (ease - 0.35) / 0.65),
                    ["--e" as string]: ease,
                  }}
                >
                  <span className="h-px w-[calc(var(--e)*16px)] bg-paper/40 md:w-[calc(var(--e)*72px)]" />
                  <span className={`eyebrow max-w-[96px] whitespace-normal text-[9px] leading-snug text-paper/80 md:max-w-none md:whitespace-nowrap md:text-[11px] ${left ? "text-right" : ""}`}>{info.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
