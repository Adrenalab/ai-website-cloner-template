import { ArrowUpRight } from "lucide-react";
import { products } from "./content";
import { Bottle } from "./bottle";
import { Scene } from "./scene";

const picks = ["noir-velours", "notte-di-incenso"].map((id) => products.find((p) => p.id === id)!);

export function Edition() {
  return (
    <section id="edizione" className="bg-ink px-4 py-24 text-paper md:px-8 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="text-center">
          <p className="eyebrow text-sand/80">Edizione notturna</p>
          <h2 className="mt-4 font-display text-4xl md:text-7xl">Altro dall&apos;Edizione notturna</h2>
        </div>
        <div className="mx-auto mt-14 grid max-w-[1100px] gap-3 md:grid-cols-2">
          {picks.map((p, i) => (
            <a key={p.id} href="#negozio" className="group block">
              <Scene scene={i === 0 ? "dune" : "stone"} className="aspect-[5/6]">
                <Bottle shape={p.shape} script={p.script} className="absolute bottom-[-2%] left-1/2 w-[40%] -translate-x-1/2 transition-transform duration-1000 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]" />
              </Scene>
              <div className="mt-4 flex items-end justify-between border-b border-paper/15 pb-4">
                <div>
                  <h3 className="font-display text-4xl leading-none md:text-5xl">{p.name}</h3>
                  <p className="mt-2 text-xs text-paper/60">{p.notes}</p>
                </div>
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.25} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
