"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { brand, navLinks, products } from "./content";
import { Bottle } from "./bottle";
import { Scene } from "./scene";
import { formatPrice, useBag } from "./bag";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const bag = useBag();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lock = menu || bag.open;
    document.documentElement.style.overflow = lock ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        bag.setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, bag]);

  const iconBtn =
    "grid size-9 place-items-center rounded-full transition-colors hover:bg-current/10 focus-visible:outline-1 focus-visible:outline-current";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color] duration-500",
          solid ? "border-b border-ink/10 bg-paper/90 text-ink backdrop-blur-md" : "border-b border-transparent text-paper",
        )}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-8">
          <div className="flex items-center gap-1">
            <button type="button" className={iconBtn} aria-label="Apri menu" onClick={() => setMenu(true)}>
              <Menu className="size-[18px]" strokeWidth={1.25} />
            </button>
            <span className="eyebrow hidden opacity-70 md:inline">Menu</span>
          </div>
          <a href="#top" className="wordmark text-xl md:text-2xl" aria-label={`${brand.name}, torna in cima`}>
            {brand.name}
          </a>
          <div className="flex items-center justify-end gap-0.5">
            <button type="button" className={cn(iconBtn, "hidden sm:grid")} aria-label="Cerca">
              <Search className="size-[17px]" strokeWidth={1.25} />
            </button>
            <button type="button" className={cn(iconBtn, "hidden sm:grid")} aria-label="Account">
              <User className="size-[17px]" strokeWidth={1.25} />
            </button>
            <button type="button" className={cn(iconBtn, "relative")} aria-label={`Borsa, ${bag.count} articoli`} onClick={() => bag.setOpen(true)}>
              <ShoppingBag className="size-[17px]" strokeWidth={1.25} />
              {bag.count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold font-mono text-[9px] text-ink">
                  {bag.count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* menu a tutto schermo */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-ink/40 transition-opacity duration-500",
          menu ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setMenu(false)}
        aria-hidden={!menu}
      >
        <nav
          aria-label="Principale"
          className={cn(
            "absolute inset-y-0 left-0 grid w-full max-w-[860px] grid-cols-1 bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] md:grid-cols-[1fr_1.1fr]",
            menu ? "translate-x-0" : "-translate-x-full",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col p-6 md:p-10">
            <button type="button" className="eyebrow flex items-center gap-2 self-start" onClick={() => setMenu(false)}>
              <X className="size-4" strokeWidth={1.25} /> Chiudi
            </button>
            <p className="eyebrow mt-12 text-driftwood">Negozio</p>
            <ul className="mt-4 space-y-1">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setMenu(false)}
                    className="font-display text-3xl leading-tight transition-colors hover:text-driftwood md:text-4xl"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-10 text-driftwood">La maison</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {["La nostra storia", "Consulenza privata", "Domande frequenti", "Contatti"].map((l) => (
                <li key={l}>
                  <a href="#footer" onClick={() => setMenu(false)} className="hover:text-driftwood">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#firma" onClick={() => setMenu(false)} className="mt-auto flex items-center justify-between border-t border-ink/15 pt-4 text-sm">
              Trova la tua fragranza <ArrowRight className="size-4" strokeWidth={1.25} />
            </a>
          </div>
          <div className="hidden grid-cols-2 gap-2 overflow-y-auto bg-cream p-2 md:grid">
            {products.slice(0, 6).map((p) => (
              <a key={p.id} href="#negozio" onClick={() => setMenu(false)} className="group">
                <Scene scene={p.scene} className="aspect-[4/5]">
                  <Bottle shape={p.shape} script={p.script} reflection={false} className="absolute inset-x-[22%] bottom-[16%] transition-transform duration-700 group-hover:-translate-y-1" />
                </Scene>
                <span className="mt-1.5 block px-1 pb-2 text-xs">{p.name}</span>
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* borsa */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-ink/40 transition-opacity duration-500",
          bag.open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => bag.setOpen(false)}
        aria-hidden={!bag.open}
      >
        <aside
          aria-label="Borsa"
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)]",
            bag.open ? "translate-x-0" : "translate-x-full",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
            <p className="eyebrow">Borsa ({bag.count})</p>
            <button type="button" onClick={() => bag.setOpen(false)} aria-label="Chiudi borsa" className="grid size-8 place-items-center">
              <X className="size-4" strokeWidth={1.25} />
            </button>
          </div>
          {bag.lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <p className="font-display text-4xl">La borsa è vuota</p>
              <p className="mt-3 text-sm text-graphite">Inizia da un campione: tre fragranze, una firma.</p>
              <a
                href="#negozio"
                onClick={() => bag.setOpen(false)}
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-ink/25 py-1.5 pl-5 pr-1.5 text-xs uppercase tracking-[0.14em]"
              >
                Scopri le fragranze
                <span className="grid size-7 place-items-center rounded-full bg-ink text-paper">
                  <ArrowRight className="size-3.5" strokeWidth={1.5} />
                </span>
              </a>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
                {bag.lines.map(({ product, qty }) => (
                  <li key={product.id} className="flex gap-4 py-5">
                    <Scene scene={product.scene} className="h-24 w-20 shrink-0">
                      <Bottle shape={product.shape} script={product.script} reflection={false} className="absolute inset-x-[14%] bottom-[10%]" />
                    </Scene>
                    <div className="flex flex-1 flex-col">
                      <p className="font-display text-xl">{product.name}</p>
                      <p className="text-xs text-graphite">Eau de parfum · 100 ml · ×{qty}</p>
                      <button type="button" onClick={() => bag.remove(product.id)} className="eyebrow mt-auto self-start text-driftwood hover:text-ink">
                        Rimuovi
                      </button>
                    </div>
                    <p className="text-sm">{formatPrice(product.price * qty)}</p>
                  </li>
                ))}
              </ul>
              <div className="border-t border-ink/10 p-6">
                <div className="flex justify-between text-sm">
                  <span>Subtotale</span>
                  <span>{formatPrice(bag.total)}</span>
                </div>
                <button type="button" className="mt-4 w-full rounded-full bg-ink py-3.5 text-xs uppercase tracking-[0.16em] text-paper">
                  Procedi all&apos;acquisto
                </button>
                <p className="mt-3 text-center text-[11px] text-graphite">Checkout non attivo: studio di layout.</p>
              </div>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
