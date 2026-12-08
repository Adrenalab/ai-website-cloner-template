"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroSlides, products } from "./content";
import { Bottle } from "./bottle";
import { Scene } from "./scene";

const DURATION = 6500;
const productOf = (i: number) => {
  const slide = heroSlides[(i + heroSlides.length) % heroSlides.length];
  return { slide, product: products.find((p) => p.id === slide.productId)! };
};

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % heroSlides.length), DURATION);
    return () => window.clearTimeout(t);
  }, [active, paused]);

  const go = (d: number) => setActive((a) => (a + d + heroSlides.length) % heroSlides.length);
  const prev = productOf(active - 1);
  const cur = productOf(active);
  const next = productOf(active + 1);

  return (
    <section
      id="top"
      aria-roledescription="carosello"
      aria-label="In evidenza"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr]">
        {/* pannello sinistro */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={`Precedente: ${prev.product.name}`}
          className="group relative hidden overflow-hidden md:block"
        >
          <Scene key={`l-${active}`} scene={prev.product.scene} className="absolute inset-0 animate-in fade-in duration-1000">
            <Bottle shape={prev.product.shape} script={prev.product.script} className="absolute bottom-[4%] left-1/2 w-[58%] -translate-x-1/2 opacity-80 transition-transform duration-700 group-hover:scale-[1.03]" />
          </Scene>
          <div className="absolute inset-0 bg-ink/45 transition-colors duration-500 group-hover:bg-ink/25" />
        </button>

        {/* pannello centrale */}
        <div className="relative overflow-hidden">
          <Scene key={`c-${active}`} scene={cur.product.scene} className="absolute inset-0 animate-in fade-in zoom-in-[1.04] duration-1000">
            <Bottle
              shape={cur.product.shape}
              script={cur.product.script}
              className="absolute bottom-[6%] left-1/2 w-[58%] max-w-[300px] -translate-x-1/2 animate-in slide-in-from-bottom-6 duration-1000 md:w-[30%]"
            />
          </Scene>
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-ink/55 to-transparent" />
          <div className="absolute inset-x-0 top-[17%] flex flex-col items-center gap-4 text-center">
            <p key={`e-${active}`} className="eyebrow animate-in fade-in slide-in-from-bottom-2 text-sand duration-700">
              {cur.slide.eyebrow}
            </p>
            <h1 key={`t-${active}`} className="animate-in fade-in slide-in-from-bottom-3 px-6 font-display text-4xl leading-none duration-1000 md:text-6xl">
              {cur.slide.title}
            </h1>
          </div>
          <div className="absolute inset-x-0 bottom-14 flex justify-center">
            <a
              href="#negozio"
              className="mt-2 inline-flex items-center gap-3 rounded-full border border-paper/35 bg-ink/30 py-1.5 pl-5 pr-1.5 text-[11px] uppercase tracking-[0.16em] backdrop-blur-sm transition-colors hover:bg-paper hover:text-ink"
            >
              Scopri la stagione
              <span className="grid size-7 place-items-center rounded-full border border-current/40">
                <ArrowRight className="size-3.5" strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>

        {/* pannello destro */}
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={`Successivo: ${next.product.name}`}
          className="group relative hidden overflow-hidden md:block"
        >
          <Scene key={`r-${active}`} scene={next.product.scene} className="absolute inset-0 animate-in fade-in duration-1000">
            <Bottle shape={next.product.shape} script={next.product.script} className="absolute bottom-[4%] left-1/2 w-[58%] -translate-x-1/2 opacity-80 transition-transform duration-700 group-hover:scale-[1.03]" />
          </Scene>
          <div className="absolute inset-0 bg-ink/45 transition-colors duration-500 group-hover:bg-ink/25" />
        </button>
      </div>

      {/* indicatori */}
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-between px-4 md:px-8">
        <p className="font-mono text-[11px] tracking-[0.14em] text-paper/70" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Vai alla slide ${i + 1}`}
              aria-current={i === active}
              className="relative h-6 w-10 md:w-14"
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-paper/25" />
              <span
                key={`${i}-${active}-${paused}`}
                className="absolute left-0 top-1/2 h-px bg-paper"
                style={{
                  width: i < active ? "100%" : i === active ? undefined : "0%",
                  animation: i === active && !paused ? `progress ${DURATION}ms linear forwards` : undefined,
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
