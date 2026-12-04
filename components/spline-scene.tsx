"use client";

import { useEffect, useRef, useState } from "react";

/* ==========================================================================
   The Spline scene from docs/design/reactive_background.spline, loaded
   through @splinetool/runtime.

   Two things make a `.spline` file work here, both of which the runtime is
   quiet about:

   1. The runtime logs "only accepts .splinecode files" for a `.spline` URL.
      That is a console.warn, not a rejection — it loads the editor document
      and migrates its schema (115 -> 136) on the way in.
   2. Left alone it fetches its wasm helpers from Spline's CDN. `wasmPath`
      points it at our own copy in /public/spline instead, so the hero has no
      third-party runtime dependency.

   The scene is ~1200 objects of WebGL, so it is loaded only on the client,
   only when the hero is on screen, and never under reduced motion — the
   poster frame underneath carries those cases.
   ========================================================================== */

export function SplineScene({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let app: import("@splinetool/runtime").Application | undefined;
    let cancelled = false;
    let io: IntersectionObserver | undefined;
    let cleanupExtras: (() => void) | undefined;

    (async () => {
      const { Application } = await import("@splinetool/runtime");
      if (cancelled) return;

      app = new Application(canvas, { wasmPath: "/spline" });
      await app.load("/spline/reactive_background.spline");
      if (cancelled) {
        app.dispose();
        return;
      }
      setReady(true);

      /* Stop rendering when the hero scrolls away or the tab is hidden —
         otherwise a WebGL scene keeps burning frames off screen. */
      const onVisibility = () => {
        if (document.hidden) app?.stop();
        else app?.play();
      };
      document.addEventListener("visibilitychange", onVisibility);

      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !document.hidden) app?.play();
          else app?.stop();
        },
        { threshold: 0 },
      );
      io.observe(canvas);

      cleanupExtras = () => {
        document.removeEventListener("visibilitychange", onVisibility);
      };
    })().catch((err) => {
      /* Leave the poster in place; the hero still reads correctly. */
      console.error("Spline scene failed to load", err);
    });

    return () => {
      cancelled = true;
      io?.disconnect();
      cleanupExtras?.();
      app?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${className} transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
