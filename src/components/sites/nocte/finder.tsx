"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "./content";
import { Bottle } from "./bottle";
import { Scene } from "./scene";
import { formatPrice, useBag } from "./bag";

const steps = [
  { q: "Quando lo indosserai di più?", a: ["Al mattino", "Di sera", "Sempre"] },
  { q: "Quale materia ti somiglia?", a: ["Legno", "Fiori", "Resina"] },
] as const;

// Mappa semplice risposta → prodotto, sufficiente per lo studio.
const pick = (answers: number[]) => {
  const map = [
    ["pioggia-sul-tiglio", "rosa-di-sale", "fico-d-ottobre"],
    ["noir-velours", "tabacco-bianco", "notte-di-incenso"],
    ["ambra-lenta", "rosa-di-sale", "ambra-lenta"],
  ];
  const id = map[answers[0] ?? 2][answers[1] ?? 0];
  return products.find((p) => p.id === id)!;
};

export function Finder() {
  const [answers, setAnswers] = useState<number[]>([]);
  const bag = useBag();
  const done = answers.length === steps.length;
  const result = done ? pick(answers) : null;

  return (
    <section className="relative isolate overflow-hidden bg-umber py-24 text-paper md:py-32" aria-labelledby="finder-title">
      <Scene scene="amber" plinth={false} className="absolute inset-0 -z-10 opacity-90" />
      {/* frase in scorrimento */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] font-display text-[18vw] leading-none text-paper/12 md:text-[12vw]">
          {[0, 1].map((k) => (
            <span key={k} className="pr-[6vw]">
              Un profumo per ogni stato d&apos;animo · Un profumo per ogni stato d&apos;animo ·
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1440px] justify-center px-4 md:px-8">
        <div className="w-full max-w-[420px] bg-paper p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] md:p-8">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-driftwood">Trova la tua fragranza</p>
            <p className="font-mono text-[11px] text-driftwood">
              {Math.min(answers.length + 1, steps.length)}/{steps.length}
            </p>
          </div>
          <div className="mt-3 h-px bg-ink/10">
            <div className="h-px bg-ink transition-[width] duration-500" style={{ width: `${(answers.length / steps.length) * 100}%` }} />
          </div>

          {!result ? (
            <div key={answers.length} className="animate-in fade-in slide-in-from-right-2 duration-500">
              <h2 id="finder-title" className="mt-6 font-display text-3xl leading-tight">
                {steps[answers.length].q}
              </h2>
              <div className="mt-6 grid gap-2">
                {steps[answers.length].a.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setAnswers((a) => [...a, i])}
                    className="flex items-center justify-between border border-ink/15 px-4 py-3 text-left text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {label}
                    <ArrowRight className="size-4" strokeWidth={1.25} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in duration-700">
              <div className="mt-6 flex gap-4">
                <Scene scene={result.scene} className="h-32 w-24 shrink-0">
                  <Bottle shape={result.shape} script={result.script} reflection={false} className="absolute inset-x-[12%] bottom-[8%]" />
                </Scene>
                <div>
                  <p className="eyebrow text-driftwood">La tua fragranza</p>
                  <h2 id="finder-title" className="mt-2 font-display text-3xl leading-none">
                    {result.name}
                  </h2>
                  <p className="mt-2 text-xs text-graphite">{result.notes}</p>
                  <p className="mt-2 text-sm">{formatPrice(result.price)}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                <button
                  type="button"
                  onClick={() => bag.add(result.id)}
                  className={cn("flex-1 rounded-full bg-ink py-3 text-[11px] uppercase tracking-[0.16em] text-paper hover:bg-umber")}
                >
                  Aggiungi alla borsa
                </button>
                <button type="button" onClick={() => setAnswers([])} aria-label="Ricomincia" className="grid size-11 place-items-center rounded-full border border-ink/20">
                  <RotateCcw className="size-4" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
