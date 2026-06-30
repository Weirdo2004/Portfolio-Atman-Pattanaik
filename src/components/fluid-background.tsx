"use client";

import { useEffect, useRef } from "react";
import type WebGLFluidEnhanced from "webgl-fluid-enhanced";

// Interactive WebGL fluid that "waves" as you move the mouse (like the
// reference). Transparent so the plain page background shows through.
export function FluidBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let sim: WebGLFluidEnhanced | undefined;
    let cancelled = false;

    (async () => {
      try {
        const mod = await import("webgl-fluid-enhanced");
        if (cancelled || !containerRef.current) return;
        sim = new mod.default(containerRef.current);
        sim.setConfig({
          simResolution: 128,
          dyeResolution: 1024,
          densityDissipation: 0.92,
          velocityDissipation: 0.3,
          pressure: 0.8,
          curl: 30,
          splatRadius: 0.25,
          splatForce: 6500,
          shading: true,
          colorful: true,
          colorUpdateSpeed: 8,
          hover: true, // react to plain mouse movement (no click)
          transparent: true, // let the white/dark page show through
          brightness: 0.55,
          bloom: false,
          sunrays: false,
        });
        sim.start();
        // Seed a soft resting shape so it isn't blank before the first move.
        sim.multipleSplats(8);
      } catch {
        // WebGL unavailable — silently fall back to the plain background.
      }
    })();

    return () => {
      cancelled = true;
      try {
        sim?.stop();
      } catch {
        /* noop */
      }
    };
  }, []);

  return (
    // z-0 (NOT negative) so the canvas is hit-testable and receives mouse
    // movement. Page content sits at z-10 and is pointer-events-none over
    // empty areas, letting the mouse "fall through" to the fluid.
    <div className="fixed inset-0 z-0">
      <div ref={containerRef} className="h-full w-full" />
      {/* subtle neutral tech grid + edge fade (no color gradients) */}
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(var(--background)/0.55))]" />
    </div>
  );
}
