"use client";

import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "./content";
import { Bottle } from "./bottle";
import { Scene } from "./scene";
import { formatPrice, useBag } from "./bag";

const filters = [
  { label: "Tutte", match: () => true },
  { label: "Ambrate", match: (n: string) => /Ambra|Tonka|Miele|Vaniglia/i.test(n) },
  { label: "Legnose", match: (n: string) => /Oud|Cedro|Vetiver|Incenso|Cuoio/i.test(n) },
  { label: "Floreali", match: (n: string) => /Rosa|Iris|Tiglio|fico/i.test(n) },
];

export function Shop() {
  const [filter, setFilter] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const bag = useBag();
  const list = products.filter((p) => !p.hidden && filters[filter].match(p.notes));

  return (
    <section id="negozio" className="bg-paper px-4 pb-24 pt-8 text-ink md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 border-t border-ink/10 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-driftwood">Tutte le fragranze · {list.length}</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Il rituale, ogni sera</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtra per famiglia">
            {filters.map((f, i) => (
              <button
                key={f.label}
                type="button"
                role="tab"
                aria-selected={filter === i}
                onClick={() => setFilter(i)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs transition-colors",
                  filter === i ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-4 md:gap-x-3">
          {list.map((p, i) => (
            <li key={p.id} className={cn("group animate-in fade-in duration-500", i === 1 && filter === 0 && "md:col-span-2")}>
              <Scene scene={p.scene} className={cn("aspect-[4/5]", i === 1 && filter === 0 && "md:aspect-[1.63]")}>
                {p.badge && <span className="eyebrow absolute left-3 top-3 rounded-full bg-paper/85 px-2 py-1 text-[10px] text-ink">{p.badge}</span>}
                <button
                  type="button"
                  aria-label={saved.includes(p.id) ? `Rimuovi ${p.name} dai preferiti` : `Salva ${p.name}`}
                  aria-pressed={saved.includes(p.id)}
                  onClick={() => setSaved((s) => (s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id]))}
                  className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-paper/85 text-ink"
                >
                  <Heart className={cn("size-3.5", saved.includes(p.id) && "fill-current")} strokeWidth={1.25} />
                </button>
                <Bottle
                  shape={p.shape}
                  script={p.script}
                  className={cn(
                    "absolute bottom-[-4%] left-1/2 w-[52%] -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-2",
                    i === 1 && filter === 0 && "md:w-[24%]",
                  )}
                />
                <button
                  type="button"
                  onClick={() => bag.add(p.id)}
                  className="absolute inset-x-3 bottom-3 flex translate-y-0 items-center justify-between rounded-full bg-paper py-2 pl-4 pr-2 text-[11px] uppercase tracking-[0.14em] text-ink opacity-100 transition-all duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
                >
                  Aggiungi
                  <span className="grid size-6 place-items-center rounded-full bg-ink text-paper">
                    <Plus className="size-3" strokeWidth={1.5} />
                  </span>
                </button>
              </Scene>
              <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
                <div>
                  <h3 className="font-display text-xl leading-tight md:text-2xl">{p.name}</h3>
                  <p className="mt-1 text-[11px] text-graphite">{p.notes}</p>
                </div>
                <p className="shrink-0 text-sm">{formatPrice(p.price)}</p>
              </div>
            </li>
          ))}
          {filter === 0 && (
            <li className="col-span-2 md:col-span-1">
              <a href="#footer" className="group flex aspect-[8/5] flex-col justify-between bg-driftwood p-5 text-paper md:aspect-[4/5] md:p-6">
                <p className="eyebrow text-paper/70">Consulenza privata</p>
                <div>
                  <p className="font-display text-3xl leading-[1.05] md:text-4xl">Trenta minuti con il nostro naso, in boutique o in video.</p>
                  <p className="eyebrow mt-5 flex items-center gap-2 text-[10px]">
                    Prenota <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
