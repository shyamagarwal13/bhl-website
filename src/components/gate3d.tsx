"use client";

import { useEffect, useRef } from "react";

/*
 * A control layer in 3D. Spend arrives from the left as scattered streaks from many agents, meets
 * one glass plane, and leaves on the right sorted into a few ordered lanes, now in orange. About a
 * fifth of the streaks stop at the plane and flare out: spend the layer declined. The pointer
 * orbits the camera; when it leaves, the view drifts back. Drawn on a 2D canvas with a small
 * perspective projection, so there is no 3D library to load. Reduced motion gets one still frame.
 */

const N = 1100;
const X0 = -2.3; // where streaks enter
const X1 = 2.6; // where they leave
const HALF = 0.78; // plane half-size
const LANES: [number, number][] = [
  [-0.42, -0.22], [0, -0.22], [0.42, -0.22],
  [-0.42, 0.22], [0, 0.22], [0.42, 0.22],
];

type P = {
  x: number; sy: number; sz: number; cy: number; cz: number;
  lane: number; blocked: boolean; sp: number; ph: number; flare: number;
};

export function Gate3D({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const spawn = (p: P, anywhere: boolean) => {
      p.x = anywhere ? X0 + rnd() * (X1 - X0) : X0 - rnd() * 0.3;
      p.sy = (rnd() * 2 - 1) * 1.25;
      p.sz = (rnd() * 2 - 1) * 1.1;
      p.cy = (rnd() * 2 - 1) * HALF * 0.85;
      p.cz = (rnd() * 2 - 1) * HALF * 0.85;
      p.lane = Math.floor(rnd() * LANES.length);
      p.blocked = rnd() < 0.16;
      p.sp = 0.006 + rnd() * 0.004;
      p.ph = rnd() * Math.PI * 2;
      p.flare = 0;
      if (anywhere && p.blocked && p.x > 0) p.x = -rnd() * 1.5;
    };
    const ps: P[] = Array.from({ length: N }, () => {
      const p = {} as P;
      spawn(p, true);
      return p;
    });

    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    // camera
    let yaw = -0.5, pitch = 0.26, tyaw = yaw, tpitch = pitch;
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const u = (e.clientX - r.left) / r.width - 0.5;
      const v = (e.clientY - r.top) / r.height - 0.5;
      tyaw = -0.5 + u * 1.0;
      tpitch = 0.26 + v * 0.5;
    };
    const onLeave = () => {
      tyaw = -0.5;
      tpitch = 0.26;
    };
    if (!reduce) {
      cv.addEventListener("pointermove", onMove);
      cv.addEventListener("pointerleave", onLeave);
    }

    const proj = (x: number, y: number, z: number): [number, number, number] => {
      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      const x1 = x * cyw + z * syw;
      const z1 = -x * syw + z * cyw;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const y1 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const d = 4.2 + z2;
      const f = Math.min(w * 0.95, h * 1.9);
      return [w / 2 + (x1 * f) / d, h / 2 - (y1 * f) / d, f / d];
    };

    const pos = (p: P, x: number, t: number): [number, number] => {
      if (x <= 0) {
        const k = (x - X0) / -X0; // 0 at entry, 1 at plane
        const e = k * k * (3 - 2 * k);
        const wob = (1 - e) * 0.025;
        return [
          p.sy + (p.cy - p.sy) * e + Math.sin(t * 1.3 + p.ph) * wob,
          p.sz + (p.cz - p.sz) * e + Math.cos(t * 1.1 + p.ph) * wob,
        ];
      }
      const k = Math.min(1, x / 1.5);
      const e = k * k * (3 - 2 * k);
      const [ly, lz] = LANES[p.lane]!;
      return [p.cy + (ly - p.cy) * e, p.cz + (lz - p.cz) * e];
    };

    const plane = () => {
      const c = [
        proj(0, -HALF, -HALF), proj(0, HALF, -HALF), proj(0, HALF, HALF), proj(0, -HALF, HALF),
      ];
      ctx.beginPath();
      c.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.035)";
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      for (let i = 1; i < 8; i++) {
        const s = -HALF + (i * 2 * HALF) / 8;
        const a = proj(0, s, -HALF), b = proj(0, s, HALF);
        const c2 = proj(0, -HALF, s), d2 = proj(0, HALF, s);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        ctx.moveTo(c2[0], c2[1]); ctx.lineTo(d2[0], d2[1]);
        ctx.stroke();
      }
      ctx.beginPath();
      c.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.stroke();
    };

    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      yaw += (tyaw - yaw) * 0.05;
      pitch += (tpitch - pitch) * 0.05;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      plane();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const p of ps) {
        if (p.flare > 0) {
          p.flare -= 0.025;
          const [y, z] = pos(p, 0, t);
          const [sx, sy, s] = proj(0, y, z);
          ctx.beginPath();
          ctx.arc(sx, sy, (1 - p.flare) * s * 0.025 + 0.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,255,255,${(p.flare * 0.5).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          if (p.flare <= 0) spawn(p, false);
          continue;
        }
        p.x += p.sp;
        if (p.blocked && p.x >= 0) {
          p.flare = 1;
          continue;
        }
        if (p.x > X1) {
          spawn(p, false);
          continue;
        }
        const tail = p.x > 0 ? Math.min(0.3, p.x) : 0.12;
        const [y, z] = pos(p, p.x, t);
        const [y2, z2] = pos(p, p.x - tail, t);
        const [ax, ay, s] = proj(p.x, y, z);
        const [bx, by] = proj(p.x - tail, y2, z2);
        const edge = Math.max(0, Math.min(1, (p.x - X0) / 0.6, (X1 - p.x) / 0.9));
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(ax, ay);
        ctx.lineWidth = Math.max(0.5, s * 0.0028);
        ctx.strokeStyle =
          p.x > 0
            ? `rgba(255,88,10,${(0.7 * edge).toFixed(3)})`
            : `rgba(255,255,255,${(0.32 * edge).toFixed(3)})`;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
