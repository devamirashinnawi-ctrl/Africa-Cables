"use client";

import { useEffect, useRef } from "react";
import type { CableSceneControls } from "./cableScene";

type Props = {
  rtl: boolean;
  className?: string;
};

/**
 * Mounts the interactive 3D exploded-layer composition. three.js is lazy-loaded after first paint.
 * Desktop: cursor position turns/tilts it, spreads the layers and lights the metals.
 * Touch: a horizontal drag turns it (vertical scroll still works).
 */
export default function CableCanvas({ rtl, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const mount = () =>
      import("./cableScene").then(({ createCableScene }) => {
        if (cancelled) return;
        let scene: CableSceneControls;
        try {
          scene = createCableScene(canvas, {
            rtl,
            reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          });
        } catch {
          return; // No WebGL: the photo-only hero still works
        }
        canvas.dataset.ready = "true";

        let inView = true;
        let dragX: number | null = null;

        // Desktop: cursor position over the hero drives rotation, parallax and highlights
        const onMouseMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || !inView) return;
          const r = canvas.getBoundingClientRect();
          scene.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
        };
        const onMouseLeave = () => scene.setPointer(null);
        // Touch: horizontal drag on the composition
        const onDown = (e: PointerEvent) => {
          if (e.pointerType === "mouse") return;
          dragX = e.clientX;
        };
        const onMove = (e: PointerEvent) => {
          if (dragX === null || e.pointerType === "mouse") return;
          scene.nudge(e.clientX - dragX, 0);
          dragX = e.clientX;
        };
        const onUp = () => (dragX = null);

        // Visibility: decided synchronously on every scroll (IntersectionObserver
        // callbacks can arrive late during fast scrolling, which left a stale or
        // blank frame on screen), with a margin so rendering resumes just before
        // the hero comes back into view.
        const MARGIN = 200;
        const update = () => {
          const r = canvas.getBoundingClientRect();
          inView = r.bottom > -MARGIN && r.top < window.innerHeight + MARGIN;
          scene.setRunning(inView && !document.hidden);
        };
        const onScroll = () => {
          update();
          if (inView) scene.setScroll(Math.min(1, window.scrollY / window.innerHeight));
        };
        const io = new IntersectionObserver(update, { rootMargin: `${MARGIN}px 0px` });
        const onVisibility = () => update();

        window.addEventListener("pointermove", onMouseMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onMouseLeave);
        canvas.addEventListener("pointerdown", onDown, { passive: true });
        canvas.addEventListener("pointermove", onMove, { passive: true });
        canvas.addEventListener("pointerup", onUp);
        canvas.addEventListener("pointercancel", onUp);
        window.addEventListener("scroll", onScroll, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);
        io.observe(canvas);

        cleanup = () => {
          window.removeEventListener("pointermove", onMouseMove);
          document.documentElement.removeEventListener("mouseleave", onMouseLeave);
          canvas.removeEventListener("pointerdown", onDown);
          canvas.removeEventListener("pointermove", onMove);
          canvas.removeEventListener("pointerup", onUp);
          canvas.removeEventListener("pointercancel", onUp);
          window.removeEventListener("scroll", onScroll);
          document.removeEventListener("visibilitychange", onVisibility);
          io.disconnect();
          scene.dispose();
        };
      });

    // Let the headline and photo paint first, then bring in the 3D
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(mount, { timeout: 600 }) : window.setTimeout(mount, 200);

    canvas.style.pointerEvents = coarse ? "auto" : "none";
    canvas.style.touchAction = "pan-y"; // horizontal drag rotates, vertical drag scrolls

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      cleanup?.();
    };
  }, [rtl]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100 ${className}`}
    />
  );
}
