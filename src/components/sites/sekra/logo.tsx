type MarkProps = {
  className?: string;
  /** Colour of the cut-out eye. Defaults to the page background. */
  eye?: string;
  title?: string;
};

/**
 * Approximation of the Sekra secretary-bird mark, redrawn from video frames:
 * three crest quills, hooked head with a cut-out eye, crescent body and one leg.
 */
export const SEKRA_MARK_PATHS = [
  // crest quills
  "M24 6h30l7 8H31z",
  "M14 19h36l7 8H21z",
  "M22 32h28l6 7H28z",
  // head, neck and body crescent
  "M52 18h17c9 0 16 6 19 14l5 13-11-5c1 15-6 29-19 37L22 100H8l40-37c9-8 12-17 9-26h-8z",
  // leg and foot
  "M50 72h9v22h15v9H50z",
];

export function SekraMark({ className, eye = "var(--sk-bg)", title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 100 110"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {SEKRA_MARK_PATHS.map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
      <circle cx="73" cy="28" r="4.2" fill={eye} />
    </svg>
  );
}

export function SekraLogo() {
  return (
    <span className="sk-logo">
      <SekraMark className="sk-logo-mark" />
      <span className="sk-logo-word">
        sekra<sup>™</sup>
      </span>
    </span>
  );
}
