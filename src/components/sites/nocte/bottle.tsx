import { useId } from "react";
import type { BottleShape } from "./content";

type BottleProps = {
  shape?: BottleShape;
  label?: string;
  script?: string;
  className?: string;
  reflection?: boolean;
};

/**
 * Flacone illustrato in SVG: segnaposto per la fotografia di prodotto.
 * Tre forme ricorrenti nel concept di riferimento: quadrato ambra, tondo, fumé.
 */
export function Bottle({
  shape = "square",
  label = "NOCTE",
  script = "ambra",
  className,
  reflection = true,
}: BottleProps) {
  const uid = useId().replace(/:/g, "");
  const id = (k: string) => `${k}-${uid}`;
  const smoked = shape === "smoked";

  const body =
    shape === "round" ? (
      <circle cx="100" cy="205" r="78" />
    ) : shape === "smoked" ? (
      <path d="M48 112 h104 l14 22 v134 a12 12 0 0 1 -12 12 h-108 a12 12 0 0 1 -12 -12 v-134 z" />
    ) : (
      <rect x="34" y="108" width="132" height="174" rx="16" />
    );

  const art = (
    <g>
      {/* corpo in vetro */}
      <g fill={`url(#${id("glass")})`} stroke="rgba(255,240,215,0.55)" strokeWidth="1.2">
        {body}
      </g>
      {/* liquido */}
      <g clipPath={`url(#${id("clip")})`}>
        <rect x="0" y={smoked ? 150 : 130} width="200" height="170" fill={`url(#${id("liquid")})`} />
        <rect x="0" y="0" width="200" height="300" fill={`url(#${id("shine")})`} />
      </g>
      {/* collare + atomizzatore */}
      <rect x="84" y="86" width="32" height="24" rx="3" fill={`url(#${id("gold")})`} />
      <rect x="80" y="104" width="40" height="8" rx="2" fill={`url(#${id("gold")})`} />
      {/* tappo */}
      {smoked || shape === "round" ? (
        <path
          d="M72 30 h56 l8 14 v38 l-8 8 h-56 l-8 -8 v-38 z"
          fill={`url(#${id("gold")})`}
          stroke="rgba(80,50,15,0.35)"
        />
      ) : (
        <rect x="64" y="34" width="72" height="54" rx="5" fill={`url(#${id("cap")})`} stroke="rgba(255,255,255,0.6)" />
      )}
      {/* etichetta */}
      {smoked ? (
        <g>
          <rect x="66" y="176" width="68" height="44" fill="none" stroke={`url(#${id("gold")})`} strokeWidth="1.4" />
          <text x="100" y="202" textAnchor="middle" fontFamily="var(--font-italiana)" fontSize="15" fill="#d9b886" letterSpacing="2.4">
            {label}
          </text>
        </g>
      ) : (
        <g>
          <rect
            x={shape === "round" ? 70 : 60}
            y={shape === "round" ? 180 : 168}
            width={shape === "round" ? 60 : 80}
            height={shape === "round" ? 44 : 62}
            rx="2"
            fill="rgba(246,228,182,0.92)"
            stroke="rgba(120,80,30,0.45)"
          />
          <text x="100" y={shape === "round" ? 201 : 196} textAnchor="middle" fontFamily="var(--font-italiana)" fontSize={shape === "round" ? 12 : 16} fill="#3b2a18" letterSpacing="1.6">
            {label}
          </text>
          <text x="100" y={shape === "round" ? 216 : 216} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={shape === "round" ? 9 : 12} fill="#5a3f22">
            {script}
          </text>
        </g>
      )}
    </g>
  );

  return (
    <svg viewBox={reflection ? "0 0 200 380" : "0 0 200 300"} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id("glass")} x1="0" x2="1">
          <stop offset="0" stopColor={smoked ? "#1d1a18" : "#f4d9a6"} stopOpacity={smoked ? 0.95 : 0.35} />
          <stop offset="0.5" stopColor={smoked ? "#3a342e" : "#fff4dc"} stopOpacity={smoked ? 0.9 : 0.2} />
          <stop offset="1" stopColor={smoked ? "#121010" : "#e8bd7a"} stopOpacity={smoked ? 0.95 : 0.4} />
        </linearGradient>
        <linearGradient id={id("liquid")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={smoked ? "#4a3420" : "#f6c66e"} />
          <stop offset="0.55" stopColor={smoked ? "#2a1c10" : "#e39a3b"} />
          <stop offset="1" stopColor={smoked ? "#120c07" : "#b5651f"} />
        </linearGradient>
        <linearGradient id={id("shine")} x1="0" x2="1">
          <stop offset="0.12" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.2" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.27" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.82" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.88" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="0.92" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" x2="1">
          <stop offset="0" stopColor="#8a5f22" />
          <stop offset="0.35" stopColor="#f3d38f" />
          <stop offset="0.6" stopColor="#b8873e" />
          <stop offset="1" stopColor="#6e4a1a" />
        </linearGradient>
        <linearGradient id={id("cap")} x1="0" x2="1">
          <stop offset="0" stopColor="#d8dde0" stopOpacity="0.55" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="0.7" stopColor="#c9d0d4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8e989e" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={id("fade")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("mask")}>
          <rect x="0" y="282" width="200" height="98" fill={`url(#${id("fade")})`} />
        </mask>
        <clipPath id={id("clip")}>{body}</clipPath>
      </defs>
      {art}
      {reflection && (
        <g mask={`url(#${id("mask")})`}>
          <g transform="translate(0 564) scale(1 -1)">{art}</g>
        </g>
      )}
    </svg>
  );
}
