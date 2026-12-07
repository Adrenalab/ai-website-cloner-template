"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { HeroStreaks, type RibbonVariant } from "./art";
import { Photo, SEKRA_IMG } from "./photo";
import { useScrollProgress } from "./hooks";
import { ParticleBird } from "./interactive";
import { SekraLogo, SekraMark } from "./logo";

type VarStyle = CSSProperties & Record<`--${string}`, string | number>;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="sk-eyebrow">
      <span className="sk-dot" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */

const NAV = [
  ["Products", "#products"],
  ["Instinct", "#instinct"],
  ["Platform", "#platform"],
  ["Origin", "#origin"],
  ["Journal", "#journal"],
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sk-nav">
      <a href="#top" aria-label="Sekra home" onClick={() => setOpen(false)}>
        <SekraLogo />
      </a>
      <nav className={`sk-nav-pill ${open ? "is-open" : ""}`} aria-label="Primary">
        {NAV.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="sk-nav-right">
        <a className="sk-nav-cta" href="#access">
          <span className="sk-dot" /> Get early access
        </a>
        <button
          className="sk-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section className="sk-hero" id="top">
      <div className="sk-hero-photo" data-parallax="-0.45" aria-hidden>
        <Photo src={SEKRA_IMG.hero} className="sk-fill sk-cover" priority />
      </div>
      <HeroStreaks />
      <div className="sk-hero-fade" />
      <div className="sk-hero-content">
        <h1 className="sk-display sk-hero-title" data-parallax="0.28" data-fade>
          <span className="sk-line" style={{ "--d": 0 } as VarStyle}>
            <span>Strike</span>
          </span>
          <span className="sk-line" style={{ "--d": 1 } as VarStyle}>
            <span>before the</span>
          </span>
          <span className="sk-line sk-lime" style={{ "--d": 2 } as VarStyle}>
            <span>moment.</span>
          </span>
        </h1>
        <div className="sk-hero-foot" data-parallax="0.12">
          <p className="sk-body sk-hero-lead">
            Sekra builds precision systems for people who move first. Calm until it counts. Exact when
            it does.
          </p>
          <ul className="sk-hero-meta">
            <li>
              <span className="sk-dot" /> Early access open
            </li>
            <li>Est. 2026</li>
            <li>Scroll to explore</li>
          </ul>
        </div>
      </div>
      <RotatingBadge />
    </section>
  );
}

function RotatingBadge() {
  const text = "MOVE FIRST · SEKRA · STRIKE ONCE · SEKRA · ";
  return (
    <svg className="sk-badge" viewBox="0 0 120 120" data-parallax="0.6" aria-hidden>
      <defs>
        <path id="sk-badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
      </defs>
      <text>
        <textPath href="#sk-badge-circle">{text}</textPath>
      </text>
      <circle cx="60" cy="60" r="3" fill="var(--sk-lime)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

const MANIFESTO: Array<[string, boolean]> = [
  ["The most precise hunter on earth doesn’t chase. It waits, reads the ground, and", false],
  ["strikes once.", true],
  ["Sekra is built on that", false],
  ["instinct.", true],
  ["Quiet, exact and impossibly fast when it matters.", false],
];

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pass");
  const words = MANIFESTO.flatMap(([chunk, lime]) => chunk.split(" ").map((w) => ({ w, lime })));
  return (
    <section ref={ref} className="sk-section sk-manifesto" style={{ "--n": words.length } as VarStyle}>
      <Eyebrow>Manifesto</Eyebrow>
      <p className="sk-display sk-manifesto-text" data-parallax="0.12">
        {words.map(({ w, lime }, i) => (
          <span key={i} className={lime ? "sk-lime" : undefined} style={{ "--i": i } as VarStyle}>
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function EyeReveal() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin");
  return (
    <section ref={ref} className="sk-eye" aria-label="Sees everything. Misses nothing.">
      <div className="sk-sticky">
        <div className="sk-eye-frame">
          <div className="sk-eye-mouse" data-mouse="18">
            <Photo src={SEKRA_IMG.eye} className="sk-eye-art sk-cover" />
          </div>
        </div>
        <h2 className="sk-display sk-eye-a">
          Sees
          <br />
          <span className="sk-lime">everything.</span>
        </h2>
        <h2 className="sk-display sk-eye-b">
          Misses
          <br />
          <span className="sk-lime">nothing.</span>
        </h2>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const PRODUCTS: Array<{ name: string; text: string; art: RibbonVariant }> = [
  { name: "Sense", text: "The perception layer. Reads every signal before you need to look.", art: "sense" },
  { name: "Line", text: "The decision engine. Turns a field of options into a single line.", art: "decide" },
  { name: "Strike", text: "Execution in milliseconds. Commits fully, without wasted motion.", art: "strike" },
  { name: "Watch", text: "Always on. Keeps the whole field in view so nothing slips past.", art: "mist" },
];

export function Products() {
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const onMove = (e: React.PointerEvent) => {
    const list = listRef.current;
    const prev = previewRef.current;
    if (!list || !prev) return;
    const r = list.getBoundingClientRect();
    prev.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%) rotate(-4deg)`;
  };

  return (
    <section className="sk-section sk-products" id="products">
      <div className="sk-head-row">
        <div>
          <Eyebrow>Products</Eyebrow>
          <h2 className="sk-display sk-h2" data-reveal>
            Four tools.
            <br />
            One edge.
          </h2>
        </div>
        <p className="sk-body sk-side-note" data-reveal>
          Each tool does one thing, exactly. Together they cover the whole arc of a decision, from the
          first signal to the final move.
        </p>
      </div>
      <div
        ref={listRef}
        className="sk-plist"
        onPointerMove={onMove}
        onPointerLeave={() => setActive(null)}
      >
        {PRODUCTS.map((p, i) => (
          <a
            key={p.name}
            href="#access"
            className={`sk-prow ${active === i ? "is-active" : ""}`}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            data-reveal
          >
            <span className="sk-prow-name">Sekra {p.name}</span>
            <span className="sk-prow-text">{p.text}</span>
            <span className="sk-prow-num">0{i + 1}</span>
          </a>
        ))}
        <div ref={previewRef} className={`sk-preview ${active !== null ? "is-on" : ""}`} aria-hidden>
          {PRODUCTS.map((p, i) => (
            <div key={p.name} className={`sk-preview-img ${active === i ? "is-on" : ""}`}>
              <Photo src={SEKRA_IMG[p.art]} className="sk-fill sk-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const MOVES: Array<{ name: string; text: string; art: RibbonVariant }> = [
  { name: "Sense", text: "Signal from noise. Every detail read before a single move is made.", art: "sense" },
  { name: "Decide", text: "One clear line through complexity. Patterns become a path.", art: "decide" },
  { name: "Strike", text: "Commit fully. No hesitation, no second attempt needed.", art: "strike" },
];

export function Instinct() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const onProgress = useCallback((p: number) => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - window.innerWidth;
    t.style.transform = `translate3d(${-Math.max(0, max) * p}px,0,0)`;
  }, []);
  useScrollProgress(ref, "pin", onProgress);

  return (
    <section ref={ref} className="sk-instinct" id="instinct">
      <div className="sk-sticky">
        <div ref={track} className="sk-track">
          <div className="sk-instinct-intro" data-parallax-x="0.12">
            <Eyebrow>Instinct</Eyebrow>
            <h2 className="sk-display sk-h2">
              Three moves.
              <br />
              One instinct.
            </h2>
            <p className="sk-body">
              Everything Sekra does follows the sequence the secretary bird has perfected over millions
              of years. Sense the ground, choose the line, strike once.
            </p>
          </div>
          {MOVES.map((m, i) => (
            <article key={m.name} className="sk-card" data-hover>
              <span className="sk-card-num">0{i + 1}</span>
              <div className="sk-card-art-wrap" data-parallax-x="-0.18">
                <Photo src={SEKRA_IMG[m.art]} className="sk-card-art sk-cover" />
              </div>
              <div className="sk-card-foot">
                <h3 className="sk-display sk-card-title">{m.name}</h3>
                <p className="sk-body">{m.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function useTicker(ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return tick;
}

function seededSeries(n: number, seed: number) {
  let s = seed;
  const out: number[] = [];
  let v = 0.5;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    v = Math.min(0.95, Math.max(0.15, v + (s / 233280 - 0.5) * 0.35));
    out.push(v);
  }
  return out;
}

export function Platform() {
  const tick = useTicker(160);
  const line = seededSeries(120, 11 + tick).slice(0, 90);
  const bars = seededSeries(18, 97 + Math.floor(tick / 4));
  const ms = 15 + (tick % 7 > 4 ? 2 : tick % 3);
  const pts = line.map((v, i) => `${(i / 89) * 600},${120 - v * 100}`).join(" ");

  return (
    <section className="sk-section sk-platform" id="platform">
      <div className="sk-head-row">
        <div>
          <Eyebrow>Platform</Eyebrow>
          <h2 className="sk-display sk-h2" data-reveal>
            Everything in
            <br />
            one calm view.
          </h2>
        </div>
        <p className="sk-body sk-side-note" data-reveal>
          A preview of the Sekra console. Quiet by default. Loud only when something needs you.
        </p>
      </div>

      <div className="sk-dash" data-reveal>
        <div className="sk-panel sk-panel-wide" data-parallax="0.02">
          <div className="sk-panel-head">
            <span>Response time</span>
            <span className="sk-live">
              <span className="sk-dot" /> Live
            </span>
          </div>
          <div className="sk-metric">
            <span className="sk-display sk-metric-num">{ms}</span>
            <span className="sk-metric-unit">ms</span>
            <span className="sk-body sk-metric-note">From first signal to committed action, measured continuously.</span>
          </div>
          <svg className="sk-chart" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="sk-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#D6F23A" stopOpacity=".35" />
                <stop offset="1" stopColor="#D6F23A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={`0,120 ${pts} 600,120`} fill="url(#sk-area)" />
            <polyline points={pts} fill="none" stroke="#D6F23A" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="sk-panel" data-parallax="0.04">
          <div className="sk-panel-head">
            <span>Field view</span>
          </div>
          <div className="sk-radar">
            <span className="sk-radar-sweep" />
            <span className="sk-radar-ping" style={{ left: "62%", top: "38%" }} />
            <span className="sk-radar-ping" style={{ left: "34%", top: "60%", animationDelay: "1.2s" }} />
          </div>
          <p className="sk-panel-foot">Three signals in range</p>
        </div>

        <div className="sk-panel" data-parallax="0.06">
          <div className="sk-panel-head">
            <span>Signal</span>
          </div>
          <div className="sk-bars">
            {bars.map((b, i) => (
              <span key={i} style={{ height: `${b * 100}%` }} />
            ))}
          </div>
          <p className="sk-panel-foot">Noise filtered in real time</p>
        </div>

        <div className="sk-panel" data-parallax="0.08">
          <div className="sk-panel-head">
            <span>Events</span>
          </div>
          <ul className="sk-events">
            {[
              ["Action committed", "0.015s"],
              ["Pattern matched", "0.4s"],
              ["Signal detected", "1.2s"],
            ].map(([a, b], i) => (
              <li key={a} style={{ "--d": i } as VarStyle}>
                <span>{a}</span>
                <span className="sk-tag">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sk-panel" data-parallax="0.10">
          <div className="sk-panel-head">
            <span>Readiness</span>
          </div>
          <svg className="sk-gauge" viewBox="0 0 120 120" aria-hidden>
            <circle cx="60" cy="60" r="44" className="sk-gauge-bg" />
            <circle cx="60" cy="60" r="44" className="sk-gauge-fg" />
          </svg>
          <p className="sk-panel-foot">Calm. Ready to move.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Mark() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin");
  return (
    <section ref={ref} className="sk-mark" aria-label="The mark">
      <div className="sk-sticky sk-mark-inner">
        <h2 className="sk-display sk-mark-title">
          Every line is a
          <br />
          quill. Every quill
          <br />a direction.
        </h2>
        <SekraMark className="sk-mark-svg" eye="var(--sk-mark-eye)" title="Sekra mark" />
        <p className="sk-mark-cap sk-mark-cap-l">
          The crest of the secretary bird, cut into three lines of speed.
        </p>
        <p className="sk-mark-cap sk-mark-cap-r">Drawn to hold at 16 pixels.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setV(to * (1 - Math.pow(1 - k, 4)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref}>{v.toFixed(decimals)}</span>;
}

export function Origin() {
  const stats = [
    { n: 15, d: 0, u: "ms", t: "Contact time of a single strike. Faster than the blink of an eye." },
    { n: 5, d: 0, u: "×", t: "Its own body weight, delivered as force in one kick." },
    { n: 1.3, d: 1, u: "m", t: "Standing height. Long legs, total reach, complete overview." },
  ];
  return (
    <section className="sk-section sk-origin" id="origin">
      <div className="sk-head-row">
        <div>
          <Eyebrow>Origin</Eyebrow>
          <h2 className="sk-display sk-h2" data-reveal>
            Named after a
            <br />
            precise animal.
          </h2>
        </div>
        <p className="sk-body sk-side-note" data-reveal>
          The secretary bird hunts on foot, striking prey with a kick so fast it is barely visible. These
          figures come from studies of the bird, not from us.
        </p>
      </div>
      <div className="sk-stats">
        {stats.map((s) => (
          <div key={s.u} className="sk-stat" data-reveal data-parallax={String(0.04 + stats.indexOf(s) * 0.06)}>
            <p className="sk-display sk-stat-num">
              <CountUp to={s.n} decimals={s.d} />
              <span className="sk-lime sk-stat-unit">{s.u}</span>
            </p>
            <p className="sk-body">{s.t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const row = Array.from({ length: 4 }, (_, i) => (
    <span key={i}>
      move first <em>sekra</em>{" "}
    </span>
  ));
  return (
    <div className="sk-marquee" aria-hidden>
      <div className="sk-marquee-row">
        <div>{row}</div>
        <div>{row}</div>
      </div>
      <div className="sk-marquee-row sk-marquee-outline">
        <div>{row}</div>
        <div>{row}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function LongLine() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pass");
  return (
    <section ref={ref} className="sk-longline">
      <svg className="sk-longline-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden>
        <line x1="-20" y1="560" x2="1020" y2="80" pathLength={1} />
      </svg>
      <div className="sk-mist" data-parallax="-0.25" aria-hidden>
        <Photo src={SEKRA_IMG.fog} className="sk-fill sk-cover" />
      </div>
      <div className="sk-longline-copy" data-parallax="0.2">
        <h2 className="sk-display sk-h2" data-reveal>
          Built for
          <br />
          the long line.
        </h2>
        <p className="sk-body" data-reveal>
          Designed to outlast the trend cycle.
          <br />
          Fewer things, made exactly right.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const POSTS: Array<{ tag: string; date: string; title: string; art: RibbonVariant | "eye" }> = [
  { tag: "Design", date: "Nov 2026", title: "Why we drew a bird that hunts on foot", art: "eye" },
  { tag: "Product", date: "Oct 2026", title: "Quiet interfaces: designing for the moment that matters", art: "decide" },
  { tag: "Studio", date: "Sep 2026", title: "One accent colour and the discipline it takes", art: "mist" },
];

export function Journal() {
  return (
    <section className="sk-section sk-journal" id="journal">
      <div className="sk-head-row">
        <div>
          <Eyebrow>Journal</Eyebrow>
          <h2 className="sk-display sk-h2" data-reveal>
            Notes from
            <br />
            the field.
          </h2>
        </div>
        <a className="sk-link" href="#journal">
          <span className="sk-dot" /> Archive
        </a>
      </div>
      <div className="sk-posts">
        {POSTS.map((p) => (
          <a key={p.title} href="#journal" className="sk-post" data-reveal data-parallax={String(POSTS.indexOf(p) * 0.07)}>
            <div className="sk-post-img">
              <div className="sk-post-img-inner" data-parallax="-0.12">
              <Photo src={SEKRA_IMG[p.art === "eye" ? "head" : p.art === "mist" ? "fog" : p.art]} className="sk-fill sk-cover" />
              </div>
            </div>
            <div className="sk-post-meta">
              <span>{p.tag}</span>
              <span>{p.date}</span>
            </div>
            <h3 className="sk-display sk-post-title">{p.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Access() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const valid = /.+@.+\..+/.test(email);
  return (
    <section className="sk-access" id="access">
      <ParticleBird />
      <div className="sk-access-copy">
        <h2 className="sk-display sk-access-title" data-parallax="0.1">
          Move <span className="sk-lime">first.</span>
        </h2>
        <p className="sk-body">
          Sekra opens to a small group first. Leave your email and we’ll tell you when it’s your turn.
        </p>
        {sent ? (
          <p className="sk-form-done" role="status">
            <span className="sk-dot" /> You’re on the list. We’ll be in touch.
          </p>
        ) : (
          <form
            className="sk-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (valid) setSent(true);
            }}
          >
            <label className="sk-sr" htmlFor="sk-email">
              Email
            </label>
            <input
              id="sk-email"
              type="email"
              required
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">
              <span className="sk-dot sk-dot-dark" /> Request access
            </button>
          </form>
        )}
        <p className="sk-hint">Move your cursor through the bird.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="sk-footer">
      <SekraLogo />
      <p>© 2026 Sekra. Move first.</p>
      <p className="sk-footer-note">Internal study — rebuilt from video for reference only.</p>
    </footer>
  );
}
