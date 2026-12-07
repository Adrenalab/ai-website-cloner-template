"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes the element's scroll progress (0 → 1) to the CSS variable `--p`.
 * "pin": 0 when the element's top hits the viewport top, 1 when its bottom hits the viewport bottom
 *        (use for tall sticky sections).
 * "pass": 0 when the element enters from below, 1 when it leaves at the top.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: "pin" | "pass" = "pin",
  onProgress?: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "pin") {
        const total = r.height - vh;
        p = total > 0 ? -r.top / total : r.top < 0 ? 1 : 0;
      } else {
        p = (vh - r.top) / (vh + r.height);
      }
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", p.toFixed(4));
      onProgress?.(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, mode, onProgress]);
}

/** Adds `is-in` to every `[data-reveal]` element once it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Parallax driven by scroll and pointer, written to the independent `translate` property so it
 * composes with reveal/hover transforms.
 * - `data-parallax="k"`: vertical offset = distance of the element's centre from the viewport centre × k
 *   (k < 0 lags behind the scroll, k > 0 moves ahead of it).
 * - `data-parallax-x="k"`: same on the horizontal axis (for the horizontal track).
 * - `data-mouse="px"`: follows the pointer by up to ±px.
 * - `data-fade`: fades out as the element moves above the viewport centre.
 */
export function startParallax(): () => void {
  if (prefersReducedMotion()) return () => {};
  type Item = { el: HTMLElement; ky: number; kx: number; km: number; fade: boolean; y: number; x: number };
  const items: Item[] = Array.from(
    document.querySelectorAll<HTMLElement>("[data-parallax],[data-parallax-x],[data-mouse]"),
  ).map((el) => ({
    el,
    ky: parseFloat(el.dataset.parallax ?? "0"),
    kx: parseFloat(el.dataset.parallaxX ?? "0"),
    km: parseFloat(el.dataset.mouse ?? "0"),
    fade: el.hasAttribute("data-fade"),
    y: 0,
    x: 0,
  }));
  let mx = 0;
  let my = 0;
  let sx = 0;
  let sy = 0;
  let raf = 0;
  const frame = () => {
    raf = 0;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const damp = vw < 700 ? 0.5 : 1;
    sx += (mx - sx) * 0.16;
    sy += (my - sy) * 0.16;
    // 1) read every rect first (one style/layout flush per frame)…
    const rects = items.map((it) => it.el.getBoundingClientRect());
    // 2) …then write every offset
    items.forEach((it, i) => {
      const r = rects[i];
      if (r.bottom < -vh || r.top > vh * 2) return;
      // layout position without our own offset
      const cy = r.top + r.height / 2 - it.y;
      const cx = r.left + r.width / 2 - it.x;
      // elements that start inside the first screen move from zero (no offset at load)
      const above = cy + scrollY < vh;
      let y = it.ky ? (above ? -scrollY : cy - vh / 2) * it.ky * damp : 0;
      let x = it.kx ? (cx - vw / 2) * it.kx * damp : 0;
      if (it.km) {
        x += sx * it.km;
        y += sy * it.km;
      }
      if (Math.abs(x - it.x) < 0.05 && Math.abs(y - it.y) < 0.05) return;
      it.y = y;
      it.x = x;
      it.el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      if (it.fade) {
        const o = Math.min(1, Math.max(0, 1 + (cy - vh / 2) / (vh * 0.9)));
        it.el.style.opacity = o.toFixed(3);
      }
    });
    // keep running only while the pointer easing is still settling
    if (Math.abs(mx - sx) > 0.002 || Math.abs(my - sy) > 0.002) kick();
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const onMove = (e: PointerEvent) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
    kick();
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick);
  kick();
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", kick);
    window.removeEventListener("resize", kick);
  };
}

export function useParallax() {
  useEffect(() => startParallax(), []);
}
