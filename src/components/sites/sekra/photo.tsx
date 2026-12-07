import type { RibbonVariant } from "./art";

/**
 * Generated key visuals (ChatGPT / Gemini), stored in public/sites/sekra/.
 * `mist` is the Watch product, which uses the bird head; the long-line fog is `fog`.
 */
export const SEKRA_IMG: Record<RibbonVariant | "hero" | "eye" | "head" | "fog", string> = {
  hero: "/sites/sekra/hero.jpg",
  eye: "/sites/sekra/eye.jpg",
  head: "/sites/sekra/head.jpg",
  sense: "/sites/sekra/sense.jpg",
  decide: "/sites/sekra/decide.jpg",
  strike: "/sites/sekra/strike.jpg",
  mist: "/sites/sekra/head.jpg",
  fog: "/sites/sekra/fog.jpg",
};

type PhotoProps = { src: string; className?: string; priority?: boolean };

/** Plain <img>: keeps the markup portable for the standalone HTML build, which inlines these files. */
export function Photo({ src, className, priority }: PhotoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
