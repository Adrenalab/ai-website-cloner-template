"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { brand, footerLinks } from "./content";

export function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer id="footer" className="overflow-hidden bg-ink text-paper">
      <div className="mx-auto grid max-w-[1440px] gap-12 border-t border-paper/10 px-4 pt-16 md:grid-cols-[1fr_1.4fr_1fr] md:px-8">
        <div className="space-y-1 text-xs text-paper/60">
          <p className="eyebrow text-paper">{brand.name} — {brand.tagline}</p>
          <p className="pt-3">Via dei Profumieri 7, {brand.city}</p>
          <p>Lun–Sab, 10:00–19:00</p>
        </div>

        <form
          className="border border-paper/15 p-6 text-center"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="font-display text-2xl tracking-[0.12em] md:text-3xl">ISCRIVITI ALLA MAISON</p>
          <p className="mt-2 text-xs text-paper/60">Nuove edizioni, campioni in anteprima, nessuno spam.</p>
          {sent ? (
            <p className="eyebrow mt-6 text-sand" role="status">
              Grazie, a presto.
            </p>
          ) : (
            <div className="mt-6 flex items-center border-b border-paper/30">
              <label htmlFor="nl-email" className="sr-only">
                Email
              </label>
              <input
                id="nl-email"
                type="email"
                required
                placeholder="La tua email"
                className="flex-1 bg-transparent py-2 text-sm placeholder:text-paper/40 focus:outline-none"
              />
              <button type="submit" className="eyebrow flex items-center gap-2 py-2 text-[10px]">
                Iscriviti <ArrowRight className="size-3.5" strokeWidth={1.25} />
              </button>
            </div>
          )}
        </form>

        <div className="grid grid-cols-2 gap-6 text-xs md:justify-self-end">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="eyebrow text-paper/50">{title}</p>
              <ul className="mt-3 space-y-2">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#footer" className="text-paper/80 hover:text-paper">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p
        aria-hidden
        className="select-none text-center font-display leading-[0.78] tracking-[0.04em] text-paper"
        style={{ fontSize: "clamp(6rem, 27vw, 26rem)", marginTop: "4vw" }}
      >
        {brand.name}
      </p>
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-1 border-t border-paper/10 px-4 py-4 sm:flex-row sm:justify-between font-mono text-[10px] tracking-[0.12em] text-paper/45 md:px-8">
        <span>© 2026 {brand.name}</span>
        <span>Studio di layout · contenuti segnaposto</span>
      </div>
    </footer>
  );
}
