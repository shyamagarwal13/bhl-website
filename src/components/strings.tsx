"use client";

import { useEffect, useRef } from "react";

/*
 * String art for the orange panel. On the left, many threads start from scattered points and
 * wander in; all of them pass through one narrow waist (the control layer); on the right they
 * leave in even, ordered fans. The threads breathe slowly.
 *
 * The waist follows the pointer (or a finger) across the panel and eases back to centre when
 * it leaves; moving quickly sets the threads shaking, and they settle again. Reduced motion
 * gets a still frame with no interaction.
 */

const N = 64;

type Thread = { y0: number; y1: number; c: number; ph: number; sp: number };

export function Strings({ className = "", interactive = true }: { className?: string; interactive?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-t]"));
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const threads: Thread[] = paths.map((_, i) => ({
      y0: 20 + rnd() * 360,
      y1: (i / (N - 1)) * 560 + 20,
      c: 0.25 + rnd() * 0.5,
      ph: rnd() * Math.PI * 2,
      sp: 0.4 + rnd() * 0.6,
    }));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now();

    // waist position (eased), its target, and how agitated the threads are
    let cx = 600, cy = 300, tx = 600, ty = 300, energy = 0;
    let last: { x: number; y: number; t: number } | null = null;

    const toLocal = (e: PointerEvent) => {
      const m = svg.getScreenCTM();
      if (!m) return null;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
      return { x: p.x, y: p.y };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      if (!p) return;
      tx = Math.min(940, Math.max(260, p.x));
      ty = Math.min(500, Math.max(100, p.y));
      const now = performance.now();
      if (last) {
        const v = Math.hypot(p.x - last.x, p.y - last.y) / Math.max(8, now - last.t);
        energy = Math.min(1.6, energy + v * 0.25);
      }
      last = { x: p.x, y: p.y, t: now };
    };
    const onLeave = () => {
      tx = 600;
      ty = 300;
      last = null;
    };
    if (!reduce && interactive) {
      svg.addEventListener("pointermove", onMove);
      svg.addEventListener("pointerdown", onMove);
      svg.addEventListener("pointerleave", onLeave);
    }

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      energy *= 0.96;
      threads.forEach((th, i) => {
        const wob =
          Math.sin(t * 0.35 * th.sp + th.ph) * (1 + energy) +
          Math.sin(t * 6 * th.sp + th.ph * 3) * energy * 0.6;
        const y0 = th.y0 + wob * 18;
        const waist = cy + (th.y1 - 300) * 0.035 + wob * energy * 6;
        const k = th.c * 520;
        // left: from scattered edge point into the waist; right: from the waist out to an even lane
        const d =
          `M -10 ${y0.toFixed(1)} ` +
          `C ${k.toFixed(1)} ${(y0 + wob * 30).toFixed(1)}, ${(cx - 160).toFixed(1)} ${waist.toFixed(1)}, ${cx} ${waist.toFixed(1)} ` +
          `C ${(cx + 200).toFixed(1)} ${waist.toFixed(1)}, ${(cx + 260 + wob * 10).toFixed(1)} ${th.y1.toFixed(1)}, 1210 ${th.y1.toFixed(1)}`;
        paths[i]!.setAttribute("d", d);
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerdown", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, [interactive]);

  return (
    <svg ref={ref} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g fill="none" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {Array.from({ length: N }, (_, i) => (
          <path key={i} data-t={i} strokeOpacity={i % 7 === 0 ? 0.95 : 0.55} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
