"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "./content";
import { formatPrice, useBag } from "./bag";

const trio = [products[0], products[2], products[1]];

export function Signature() {
  const [hover, setHover] = useState<number | null>(null);
  const bag = useBag();
  const [spread, setSpread] = useState(150);

  useEffect(() => {
    const onResize = () => setSpread(window.innerWidth < 640 ? 92 : 215);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section id="firma" className="overflow-hidden bg-paper px-4 py-24 text-ink md:px-8 md:py-36">
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="eyebrow text-driftwood">Il trittico di scoperta</p>
        <h2 className="mx-auto mt-5 max-w-[760px] font-display text-4xl leading-[1.08] md:text-6xl">
          Tre fragranze, una firma. Trova quella che ti accompagna tutto il giorno.
        </h2>

        <div className="relative mx-auto mt-16 flex h-[360px] max-w-[820px] items-center justify-center md:h-[420px]" onMouseLeave={() => setHover(null)}>
          {trio.map((p, i) => {
            const offset = i - 1;
            const lifted = hover === i;
            return (
              <article
                key={p.id}
                onMouseEnter={() => setHover(i)}
                className={cn(
                  "absolute flex h-[280px] w-[190px] flex-col justify-between border border-ink/10 bg-[#f8f6f0] p-5 text-left shadow-[0_30px_60px_-30px_rgba(40,30,20,0.35)] transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] md:h-[360px] md:w-[250px] md:p-6",
                )}
                style={{
                  transform: `translateX(${offset * (hover === null ? spread : spread * 1.16)}px) translateY(${lifted ? -18 : Math.abs(offset) * 14}px) rotate(${offset * (lifted ? 0 : 6)}deg)`,
                  zIndex: lifted ? 5 : offset === 0 ? 3 : 2,
                }}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-driftwood">N° 0{i + 1}</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-driftwood">2 ml</span>
                </div>
                <div>
                  <p className="font-display text-3xl leading-none md:text-4xl">{p.name}</p>
                  <p className="mt-3 text-xs leading-relaxed text-graphite">{p.notes}</p>
                </div>
                <p className="font-serif text-2xl italic text-driftwood/80" aria-hidden>
                  {p.script}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => bag.add("trittico")}
            className="inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-umber"
          >
            Aggiungi il trittico · {formatPrice(24)}
            <span className="grid size-8 place-items-center rounded-full bg-paper text-ink">
              <ArrowRight className="size-3.5" strokeWidth={1.5} />
            </span>
          </button>
          <p className="text-xs text-graphite">Il costo dei campioni viene scalato dal primo flacone.</p>
        </div>
      </div>
    </section>
  );
}
