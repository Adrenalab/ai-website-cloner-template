import { cn } from "@/lib/utils";
import type { Product } from "./content";

const backgrounds: Record<Product["scene"], string> = {
  amber:
    "radial-gradient(60% 55% at 50% 38%, rgba(214,150,78,0.55), transparent 70%), linear-gradient(180deg, #2b1d12 0%, #1a120c 100%)",
  dune:
    "radial-gradient(70% 50% at 50% 30%, rgba(238,196,140,0.6), transparent 70%), linear-gradient(180deg, #8a6440 0%, #4a3220 100%)",
  night:
    "radial-gradient(55% 45% at 50% 35%, rgba(150,120,90,0.35), transparent 70%), linear-gradient(180deg, #16120f 0%, #0b0908 100%)",
  stone:
    "radial-gradient(65% 55% at 50% 35%, rgba(236,222,200,0.9), transparent 75%), linear-gradient(180deg, #cbbda1 0%, #9d8c6c 100%)",
};

/** Set fotografico illustrato: luce, piano d'appoggio in pietra, ombra. */
export function Scene({
  scene,
  className,
  children,
  plinth = true,
}: {
  scene: Product["scene"];
  plinth?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={{ background: backgrounds[scene] }}>
      {/* fascio di luce */}
      <div
        aria-hidden
        className="absolute -top-1/4 left-[18%] h-[140%] w-[22%] -rotate-[18deg] bg-gradient-to-b from-white/14 to-transparent blur-2xl"
      />
      {/* plinto */}
      {plinth && <div
        aria-hidden
        className="absolute bottom-[12%] left-1/2 h-[9%] w-[64%] -translate-x-1/2 rounded-[50%]"
        style={{
          background:
            scene === "stone"
              ? "radial-gradient(closest-side, #e9e1d2, #b9a988)"
              : "radial-gradient(closest-side, #5a4636, #2a1f17)",
          boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
        }}
      />}
      {/* grana */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
      {children}
    </div>
  );
}
