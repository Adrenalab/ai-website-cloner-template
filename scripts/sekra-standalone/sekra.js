(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- scroll-driven sections: write --p on each ---------- */
  const tracked = [];
  function track(el, mode, cb) {
    if (el) tracked.push({ el, mode, cb });
  }
  function updateScroll() {
    const vh = innerHeight;
    for (const t of tracked) {
      const r = t.el.getBoundingClientRect();
      let p;
      if (t.mode === "pin") {
        const total = r.height - vh;
        p = total > 0 ? -r.top / total : r.top < 0 ? 1 : 0;
      } else {
        p = (vh - r.top) / (vh + r.height);
      }
      p = clamp(p, 0, 1);
      t.el.style.setProperty("--p", p.toFixed(4));
      if (t.cb) t.cb(p);
    }
    const max = document.documentElement.scrollHeight - vh;
    const bar = $(".sk-progress");
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }
  let scrollRaf = 0;
  const onScroll = () => {
    if (!scrollRaf)
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateScroll();
      });
  };

  track($(".sk-manifesto"), "pass");
  track($(".sk-eye"), "pin");
  track($(".sk-mark"), "pin");
  track($(".sk-longline"), "pass");
  const trackEl = $(".sk-track");
  track($(".sk-instinct"), "pin", (p) => {
    if (!trackEl) return;
    const max = trackEl.scrollWidth - innerWidth;
    trackEl.style.transform = `translate3d(${-Math.max(0, max) * p}px,0,0)`;
  });
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  updateScroll();

  /* ---------- reveal on enter ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
  );
  $$("[data-reveal]").forEach((el) => io.observe(el));

  /* ---------- nav menu ---------- */
  const burger = $(".sk-burger");
  const pill = $(".sk-nav-pill");
  function setMenu(open) {
    if (!burger || !pill) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    pill.classList.toggle("is-open", open);
  }
  burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", pill || document.createElement("div")).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- custom cursor ---------- */
  if (matchMedia("(pointer: fine)").matches) {
    document.documentElement.classList.add("sk-has-cursor");
    const ring = $(".sk-cursor-ring");
    const dot = $(".sk-cursor-dot");
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y;
    addEventListener("pointermove", (e) => {
      x = e.clientX;
      y = e.clientY;
      ring?.classList.toggle("is-hover", !!e.target.closest?.("a,button,input,[data-hover]"));
    });
    (function loop() {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring) ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (dot) dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- hero light streaks ---------- */
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  (function heroStreaks() {
    const canvas = $(".sk-hero-canvas");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rand = rng(7);
    let w = 0,
      h = 0,
      streaks = [],
      mx = 0,
      my = 0;
    function build() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      streaks = Array.from({ length: 26 }, (_, i) => ({
        y: h * (0.22 + rand() * 0.5),
        x: rand() * w,
        len: w * (0.35 + rand() * 0.7),
        w: 2 + rand() * 16,
        speed: 0.15 + rand() * 0.6,
        lime: i === 3 || i === 11,
        a: 0.15 + rand() * 0.55,
      }));
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const s of streaks) {
        const drift = reduced ? 0 : Math.sin(t * 0.0004 * s.speed + s.y) * 40;
        const x = ((s.x + (reduced ? 0 : t * 0.02 * s.speed)) % (w + s.len)) - s.len * 0.5 + drift;
        const y = s.y + my * 14 * s.speed;
        const g = ctx.createLinearGradient(x, 0, x + s.len, 0);
        const c = s.lime ? "214,242,58" : "235,235,230";
        g.addColorStop(0, `rgba(${c},0)`);
        g.addColorStop(0.55, `rgba(${c},${s.lime ? 0.95 : s.a})`);
        g.addColorStop(0.8, `rgba(${c},${s.lime ? 0.6 : s.a * 0.5})`);
        g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g;
        ctx.shadowColor = `rgba(${c},0.9)`;
        ctx.shadowBlur = s.lime ? 30 : 12;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + s.len * 0.6, y - s.w + mx * 6, x + s.len, y);
        ctx.quadraticCurveTo(x + s.len * 0.6, y + s.w * 0.35, x, y);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.shadowBlur = 0;
      if (!reduced) requestAnimationFrame(draw);
    }
    addEventListener("pointermove", (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    });
    addEventListener("resize", build);
    build();
    requestAnimationFrame(draw);
  })();

  /* ---------- products: hover fill + cursor-following preview ---------- */
  (function products() {
    const list = $(".sk-plist");
    const preview = $(".sk-preview");
    if (!list || !preview) return;
    const rows = $$(".sk-prow", list);
    const imgs = $$(".sk-preview-img", preview);
    function setActive(i) {
      rows.forEach((r, k) => r.classList.toggle("is-active", k === i));
      imgs.forEach((m, k) => m.classList.toggle("is-on", k === i));
      preview.classList.toggle("is-on", i !== null);
    }
    rows.forEach((r, i) => {
      r.addEventListener("pointerenter", () => setActive(i));
      r.addEventListener("focus", () => setActive(i));
      r.addEventListener("blur", () => setActive(null));
    });
    list.addEventListener("pointerleave", () => setActive(null));
    list.addEventListener("pointermove", (e) => {
      const r = list.getBoundingClientRect();
      preview.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%) rotate(-4deg)`;
    });
  })();

  /* ---------- platform: live dashboard ---------- */
  (function platform() {
    const num = $(".sk-metric-num");
    const poly = $(".sk-chart polyline");
    const area = $(".sk-chart polygon");
    const bars = $$(".sk-bars span");
    if (!num || !poly || reduced) return;
    function series(n, seed) {
      let s = seed,
        v = 0.5;
      const out = [];
      for (let i = 0; i < n; i++) {
        s = (s * 9301 + 49297) % 233280;
        v = clamp(v + (s / 233280 - 0.5) * 0.35, 0.15, 0.95);
        out.push(v);
      }
      return out;
    }
    let tick = 0;
    setInterval(() => {
      tick++;
      const line = series(120, 11 + tick).slice(0, 90);
      const pts = line.map((v, i) => `${(i / 89) * 600},${120 - v * 100}`).join(" ");
      poly.setAttribute("points", pts);
      area?.setAttribute("points", `0,120 ${pts} 600,120`);
      num.textContent = String(15 + (tick % 7 > 4 ? 2 : tick % 3));
      const b = series(18, 97 + Math.floor(tick / 4));
      bars.forEach((el, i) => (el.style.height = `${b[i] * 100}%`));
    }, 160);
  })();

  /* ---------- origin: count-up ---------- */
  $$(".sk-stat-num").forEach((el) => {
    const span = el.firstElementChild;
    if (!span) return;
    const to = parseFloat(span.dataset.to ?? span.textContent ?? "0");
    const decimals = (span.dataset.to ?? "").includes(".") ? 1 : 0;
    span.dataset.to = String(to);
    span.textContent = (0).toFixed(decimals);
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min(1, (t - t0) / 1400);
        span.textContent = (to * (1 - Math.pow(1 - k, 4))).toFixed(decimals);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
    o.observe(el);
  });

  /* ---------- access: particle bird ---------- */
  (function particles() {
    const canvas = $(".sk-particles");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const PATHS = $$(".sk-mark-svg path").map((p) => p.getAttribute("d"));
    let dots = [],
      w = 0,
      h = 0,
      raf = 0,
      visible = false;
    const mouse = { x: -9999, y: -9999 };
    function build() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const size = Math.min(w * (w < 700 ? 0.95 : 0.62), h * 0.95);
      const scale = size / 110;
      const ox = (w - 100 * scale) / 2;
      const oy = (h - 110 * scale) / 2;
      const paths = PATHS.map((d) => new Path2D(d));
      const step = Math.max(4, Math.round(size / 95));
      const probe = document.createElement("canvas").getContext("2d");
      dots = [];
      for (let py = 0; py < h; py += step)
        for (let px = 0; px < w; px += step) {
          const lx = (px - ox) / scale,
            ly = (py - oy) / scale;
          if (lx < 0 || ly < 0 || lx > 100 || ly > 110) continue;
          if (paths.some((p) => probe.isPointInPath(p, lx, ly)))
            dots.push({ hx: px, hy: py, x: px, y: py, vx: 0, vy: 0, r: step * 0.22 });
        }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - mouse.x,
          dy = d.y - mouse.y,
          dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 0) {
          const f = (1 - dist / 120) * 6;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.05) * 0.82;
        d.vy = (d.vy + (d.hy - d.y) * 0.05) * 0.82;
        d.x += d.vx;
        d.y += d.vy;
        const near = Math.max(0, 1 - Math.hypot(d.x - mouse.x, d.y - mouse.y) / 220);
        ctx.fillStyle = near > 0.05 ? `rgba(214,242,58,${0.35 + near * 0.65})` : "rgba(200,200,192,0.35)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    }
    const section = canvas.parentElement;
    section.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    section.addEventListener("pointerleave", () => {
      mouse.x = mouse.y = -9999;
    });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    }).observe(canvas);
    addEventListener("resize", build);
    build();
    draw();
  })();

  /* ---------- parallax (scroll + pointer), on the independent `translate` property ---------- */
  (function parallax() {
    if (reduced) return;
    const items = $$("[data-parallax],[data-parallax-x],[data-mouse]").map((el) => ({
      el,
      ky: parseFloat(el.dataset.parallax || "0"),
      kx: parseFloat(el.dataset.parallaxX || "0"),
      km: parseFloat(el.dataset.mouse || "0"),
      fade: el.hasAttribute("data-fade"),
      y: 0,
      x: 0,
    }));
    let mx = 0,
      my = 0,
      sx = 0,
      sy = 0;
    addEventListener("pointermove", (e) => {
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
    });
    (function loop() {
      const vw = innerWidth,
        vh = innerHeight,
        damp = vw < 700 ? 0.5 : 1;
      sx += (mx - sx) * 0.08;
      sy += (my - sy) * 0.08;
      for (const it of items) {
        const r = it.el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const cy = r.top + r.height / 2 - it.y;
        const cx = r.left + r.width / 2 - it.x;
        const above = cy + scrollY < vh;
        let y = it.ky ? (above ? -scrollY : cy - vh / 2) * it.ky * damp : 0;
        let x = it.kx ? (cx - vw / 2) * it.kx * damp : 0;
        if (it.km) {
          x += sx * it.km;
          y += sy * it.km;
        }
        it.y = y;
        it.x = x;
        it.el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
        if (it.fade) it.el.style.opacity = clamp(1 + (cy - vh / 2) / (vh * 0.9), 0, 1).toFixed(3);
      }
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------- access form ---------- */
  const form = $(".sk-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#sk-email")?.value ?? "";
    if (!/.+@.+\..+/.test(email)) return;
    const done = document.createElement("p");
    done.className = "sk-form-done";
    done.setAttribute("role", "status");
    done.innerHTML = '<span class="sk-dot"></span> You’re on the list. We’ll be in touch.';
    form.replaceWith(done);
  });
})();
