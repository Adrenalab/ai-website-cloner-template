// Pittogrammi delle note olfattive: tratto sottile, coerente con le icone di interfaccia.
const paths = {
  drop: "M12 3c3 4 6 7.2 6 10.5A6 6 0 0 1 6 13.5C6 10.2 9 7 12 3z",
  flower:
    "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M12 10c-1-3 0-6 0-6s1 3 0 6M14 12c3-1 6 0 6 0s-3 1-6 0M12 14c1 3 0 6 0 6s-1-3 0-6M10 12c-3 1-6 0-6 0s3-1 6 0",
  wood: "M5 19c4-4 8-10 14-14M9 15c-1-2-1-4 0-6M13 11c2 0 4 0 5 1",
  gem: "M6 9l3-4h6l3 4-6 10zM6 9h12M9 5l3 4 3-4",
  pod: "M7 20c0-7 4-13 10-16-1 7-4 13-10 16zM9 17c2-3 4-6 7-10",
} as const;

export function NoteIcon({ name, className }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
