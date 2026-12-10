"use client";

import { useEffect, useRef } from "react";

/*
 * The background: AI spend as a field of particles.
 *
 * To the left of a thin vertical rule every particle wanders, as spend does with nothing
 * steering it. At the rule it is either cut (it fades out), passed through on a straight
 * lane, or, for a small share, passed through lit in the accent colour. The rule is the
 * "control layer" from the headline, drawn rather than explained.
 *
 * Canvas 2D with motion trails from a translucent clear each frame. Particle count scales
 * with the viewport, the device pixel ratio is capped at 2, the loop stops when the tab is
 * hidden (requestAnimationFrame does that), and prefers-reduced-motion gets one settled
 * still frame.
 */

const BG = "7, 8, 10";
const ACCENT = "232, 137, 58";

type P = {
  x: number;
  y0: number;
  lane: number;
  speed: number;
  amp: number;
  freq: number;
  phase: number;
  fate: 0 | 1 | 2; // 0 cut, 1 pass, 2 pass lit
  size: number;
};

export function Field() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let rule = 0;
    let parts: P[] = [];
    let raf = 0;
    let t = 0;

    const lanes = 11;
    const laneY = (i: number) => h * 0.5 + (i - (lanes - 1) / 2) * Math.min(26, h / 26);

    const spawn = (anywhere: boolean): P => {
      const r = Math.random();
      return {
        x: anywhere ? Math.random() * w : -20 - Math.random() * w * 0.3,
        y0: h * (0.12 + Math.random() * 0.76),
        lane: Math.floor(Math.random() * lanes),
        speed: 0.35 + Math.random() * 0.9,
        amp: 18 + Math.random() * 70,
        freq: 0.002 + Math.random() * 0.006,
        phase: Math.random() * Math.PI * 2,
        fate: r < 0.38 ? 0 : r < 0.9 ? 1 : 2,
        size: Math.random() < 0.85 ? 1 : 1.6,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rule = w < 768 ? w * 0.93 : w * 0.66;
      const n = Math.round(Math.min(1100, Math.max(260, (w * h) / 1500)));
      parts = Array.from({ length: n }, () => spawn(true));
      ctx.fillStyle = `rgb(${BG})`;
      ctx.fillRect(0, 0, w, h);
    };

    const yAt = (p: P) => {
      const wander =
        p.y0 +
        Math.sin(p.x * p.freq + p.phase + t * 0.0016) * p.amp +
        Math.sin(p.x * p.freq * 2.7 + p.phase * 1.3) * p.amp * 0.35;
      if (p.x < rule - 140) return wander;
      // ease from the wandering path onto the particle's lane over the 140px before the rule
      const k = Math.min(1, (p.x - (rule - 140)) / 140);
      const e = k * k * (3 - 2 * k);
      return wander * (1 - e) + laneY(p.lane) * e;
    };

    const drawRule = () => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.5, "rgba(255,255,255,0.22)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(rule, 0, 1, h);
      // instrument ticks
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      for (let y = h * 0.2; y < h * 0.8; y += 12) ctx.fillRect(rule - (Math.round(y) % 60 < 12 ? 6 : 3), y, Math.round(y) % 60 < 12 ? 6 : 3, 1);
    };

    const step = () => {
      t += 1;
      ctx.fillStyle = `rgba(${BG}, 0.2)`;
      ctx.fillRect(0, 0, w, h);

      for (const p of parts) {
        p.x += p.speed * (p.x > rule ? 1.6 : 1);
        if (p.x > w + 20) Object.assign(p, spawn(false));
        const y = yAt(p);
        let a: number;
        let color = "255,255,255";
        if (p.x <= rule) {
          a = 0.22 + 0.33 * Math.min(1, p.x / rule);
        } else if (p.fate === 0) {
          a = Math.max(0, 0.5 - (p.x - rule) / 90);
          if (a === 0) continue;
        } else if (p.fate === 1) {
          a = 0.42;
        } else {
          a = 0.95;
          color = ACCENT;
        }
        ctx.fillStyle = `rgba(${color}, ${a})`;
        ctx.fillRect(p.x, y, p.size * (p.x > rule ? 2.2 : 1), p.size);
      }
      drawRule();
    };

    const loop = () => {
      step();
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) {
      for (let i = 0; i < 240; i++) step();
    } else {
      loop();
    }

    let pending = 0;
    const onResize = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        resize();
        if (reduce) for (let i = 0; i < 240; i++) step();
      });
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
