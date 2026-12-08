import { brand, notes } from "./content";
import { Bottle } from "./bottle";
import { NoteIcon } from "./icons";

export function Statement() {
  return (
    <section id="atelier" className="relative overflow-hidden bg-cream pb-20 pt-24 text-ink md:pt-32">
      <div className="relative mx-auto max-w-[1440px] px-4 md:px-8">
        <p
          aria-hidden
          className="select-none text-center font-display leading-[0.8] tracking-[0.02em] text-driftwood"
          style={{ fontSize: "clamp(6rem, 24vw, 22rem)" }}
        >
          {brand.name}
        </p>
        <h2 className="sr-only">{brand.name}, {brand.tagline}</h2>

        <div className="relative -mt-[9vw] grid grid-cols-1 items-end gap-10 md:grid-cols-[1fr_auto_1fr]">
          <div className="order-2 max-w-[260px] md:order-1 md:pb-24">
            <p className="eyebrow text-driftwood">Dal 2014 · {brand.city}</p>
            <p className="mt-3 text-sm leading-relaxed text-graphite">
              Eau de parfum in piccoli lotti. Ogni formula matura sei settimane prima di essere imbottigliata a mano.
            </p>
            <span className="mt-4 block h-px w-24 bg-ink/20" />
          </div>
          <Bottle className="order-1 mx-auto w-[58vw] max-w-[300px] drop-shadow-[0_40px_40px_rgba(60,40,20,0.25)] md:order-2" />
          <div className="order-3 max-w-[260px] md:justify-self-end md:pb-24 md:text-right">
            <p className="eyebrow text-driftwood">18% di essenza</p>
            <p className="mt-3 text-sm leading-relaxed text-graphite">
              Concentrazione alta, scia lenta. Pensato per durare dalla mattina fino a sera, senza rinnovarlo.
            </p>
            <span className="mt-4 block h-px w-24 bg-ink/20 md:ml-auto" />
          </div>
        </div>
      </div>

      {/* note olfattive */}
      <div className="mt-16 overflow-x-auto [scrollbar-width:none]">
        <ul className="flex w-max gap-3 px-4 md:px-8">
          {notes.map((n) => (
            <li
              key={n.name}
              className="group relative flex h-40 w-[200px] flex-col items-center justify-center gap-3 bg-paper px-4 text-center transition-colors duration-500 hover:bg-ink hover:text-paper md:w-[230px]"
            >
              {/* angoli */}
              <span aria-hidden className="absolute left-2 top-2 size-2.5 border-l border-t border-current/30" />
              <span aria-hidden className="absolute right-2 top-2 size-2.5 border-r border-t border-current/30" />
              <span aria-hidden className="absolute bottom-2 left-2 size-2.5 border-b border-l border-current/30" />
              <span aria-hidden className="absolute bottom-2 right-2 size-2.5 border-b border-r border-current/30" />
              <NoteIcon name={n.icon} className="size-6 text-driftwood group-hover:text-sand" />
              <p className="eyebrow">{n.name}</p>
              <p className="font-serif text-xs italic text-graphite group-hover:text-sand">{n.family}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
