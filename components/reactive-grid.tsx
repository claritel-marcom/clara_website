"use client";

import { useEffect, useRef } from "react";

/* ==========================================================================
   Reactive grid background.

   A native reproduction of the Spline scene in
   `reactive_background.spline`, whose parameters were read out of the file:

     · grid cloner, count [40, 15, 1], square cells, centre-aligned
     · an Empty ("Target") with a Follow event bound to plane "cursor"
     · per-rectangle Conditional on a Distance test of 500 scene units,
       firing a Transition into a rotate + brighten state
     · 300ms in on cubic-bezier(0.687, -0.278, 0.58, 1) — an overshoot —
       and a slower ~500ms release
     · perlin `randomness` drift and a 10s pingpong ambient loop

   It is drawn on a canvas rather than loaded through @splinetool/runtime
   because the runtime only accepts `.splinecode` exports, and because the
   runtime plus scene would cost ~1.3MB on a landing page that needs to be
   fast. See README for how to swap the real scene back in.
   ========================================================================== */

/* Scene units → screen. The original tests distance 500 against 200-unit
   cells, i.e. a radius of 2.5 cells. */
const RADIUS_IN_CELLS = 2.5;
const TARGET_CELL = 38;
const MIN_COLS = 14;
const MAX_TILES = 1400;

/* Time constants, in ms, taken from the scene's two transitions. */
const RISE_MS = 300;
const FALL_MS = 500;
const AMBIENT_PERIOD_MS = 10_000;

type Palette = {
  base: [number, number, number];
  active: [number, number, number];
  baseAlpha: number;
  activeAlpha: number;
};

/* Colours sampled from the scene, mapped onto the Clara ramps. */
const PALETTES: Record<"light" | "dark", Palette> = {
  // #8a8bb6 idle → #3b3686 active, the scene's own indigo.
  light: { base: [138, 139, 182], active: [59, 54, 134], baseAlpha: 0.26, activeAlpha: 0.92 },
  // Lifted for a dark surface: #a0a3c0 idle → brand-35 #a1a1ec active.
  dark: { base: [160, 163, 192], active: [161, 161, 236], baseAlpha: 0.16, activeAlpha: 0.95 },
};

/* Cheap deterministic value noise — stands in for the scene's perlin
   `randomness`, which only needs to look organic, not match exactly. */
function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/* easeOutBack. Reproduces the overshoot of the scene's transition curve. */
function easeOutBack(t: number) {
  const c = 1.70158;
  const p = t - 1;
  return 1 + (c + 1) * p * p * p + c * p * p;
}

type Tile = { cx: number; cy: number; seed: number; a: number };

export function ReactiveGrid({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let tiles: Tile[] = [];
    let cell = TARGET_CELL;
    let width = 0;
    let height = 0;
    let dpr = 1;

    /* Pointer in CSS pixels. `has` stays false until the cursor actually
       enters, so a touch device never shows a phantom hotspot. */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, has: false };

    let palette = PALETTES.light;
    function readTheme() {
      palette = document.documentElement.classList.contains("dark")
        ? PALETTES.dark
        : PALETTES.light;
    }

    function layout() {
      const rect = canvas!.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);

      /* Hold the scene's 40-column density where there is room, but never
         let cells get so small that the field turns to mush on a phone. */
      let cols = Math.max(MIN_COLS, Math.round(width / TARGET_CELL));
      cell = width / cols;
      let rows = Math.ceil(height / cell) + 1;

      while (cols * rows > MAX_TILES) {
        cols = Math.max(MIN_COLS, Math.floor(cols * 0.9));
        cell = width / cols;
        rows = Math.ceil(height / cell) + 1;
      }

      tiles = [];
      const offY = (height - rows * cell) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          tiles.push({
            cx: (c + 0.5) * cell,
            cy: offY + (r + 0.5) * cell,
            seed: hash(c, r),
            a: 0,
          });
        }
      }
    }

    let last = performance.now();

    function draw(now: number) {
      const dt = Math.min(now - last, 50);
      last = now;

      /* Ambient 10s pingpong, matching the scene's looping transition. */
      const phase = (now % AMBIENT_PERIOD_MS) / AMBIENT_PERIOD_MS;
      const ambient = Math.sin(phase * Math.PI * 2);

      /* Ease the pointer so fast flicks trail rather than snap — the
         scene's Follow event damps the same way. */
      if (!reduced) {
        const k = 1 - Math.exp(-dt / 70);
        pointer.x += (pointer.tx - pointer.x) * k;
        pointer.y += (pointer.ty - pointer.y) * k;
      }

      const radius = cell * RADIUS_IN_CELLS;
      const riseK = 1 - Math.exp(-dt / (RISE_MS / 3));
      const fallK = 1 - Math.exp(-dt / (FALL_MS / 3));

      const c2 = ctx!;
      c2.setTransform(1, 0, 0, 1, 0, 0);
      c2.clearRect(0, 0, canvas!.width, canvas!.height);

      const [br, bg, bb] = palette.base;
      const [ar, ag, ab] = palette.active;

      for (const t of tiles) {
        let target = 0;
        if (pointer.has && !reduced) {
          const dx = pointer.x - t.cx;
          const dy = pointer.y - t.cy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < radius) {
            const n = 1 - d / radius;
            target = n * n * (3 - 2 * n); // smoothstep falloff
          }
        }
        t.a += (target - t.a) * (target > t.a ? riseK : fallK);

        const e = t.a > 0.001 ? easeOutBack(t.a) : 0;

        /* Idle drift. Each tile breathes on its own offset so the field
           never pulses in lockstep. */
        const drift = reduced ? 0 : Math.sin(phase * Math.PI * 2 + t.seed * Math.PI * 2);
        const size = cell * (0.34 + 0.036 * drift + 0.26 * e);
        const rot = (t.seed - 0.5) * 0.5 + ambient * 0.06 * (0.4 + t.seed) + e * 0.85;

        const mix = t.a;
        const r = br + (ar - br) * mix;
        const g = bg + (ag - bg) * mix;
        const b = bb + (ab - bb) * mix;
        const alpha =
          palette.baseAlpha +
          (palette.activeAlpha - palette.baseAlpha) * mix +
          (reduced ? 0 : drift * 0.03);

        const cos = Math.cos(rot) * dpr;
        const sin = Math.sin(rot) * dpr;
        c2.setTransform(cos, sin, -sin, cos, t.cx * dpr, t.cy * dpr);

        c2.fillStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${Math.max(0, alpha).toFixed(3)})`;
        c2.beginPath();
        c2.roundRect(-size / 2, -size / 2, size, size, size * 0.28);
        c2.fill();
      }
    }

    let raf = 0;
    let running = false;

    function loop(now: number) {
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    readTheme();
    layout();

    if (reduced) {
      /* One static frame. No listeners, no loop. */
      draw(performance.now());
    } else {
      start();
    }

    /* ---- Listeners ---------------------------------------------------- */

    /* Tracked on `window`, not on the canvas: the canvas sits behind the
       hero copy, so element-level pointer events would be swallowed by the
       content above it. A mouse only — a touch drag should not light up a
       field the finger is covering. */
    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const rect = canvas!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const margin = cell * RADIUS_IN_CELLS;
      const inside =
        x >= -margin && x <= rect.width + margin && y >= -margin && y <= rect.height + margin;

      if (!inside) {
        pointer.has = false;
        return;
      }
      pointer.tx = x;
      pointer.ty = y;
      if (!pointer.has) {
        pointer.x = x;
        pointer.y = y;
        pointer.has = true;
      }
    }

    /* The scene resets when the cursor leaves the stage; so does this. */
    function onPointerLeave() {
      pointer.has = false;
    }

    if (!reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave, { passive: true });
      window.addEventListener("blur", onPointerLeave);
    }

    const ro = new ResizeObserver(() => {
      layout();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    /* Stop painting when the hero is scrolled away or the tab is hidden. */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    function onVisibility() {
      if (reduced) return;
      if (document.hidden) stop();
      else start();
    }
    document.addEventListener("visibilitychange", onVisibility);

    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (reduced) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      stop();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
